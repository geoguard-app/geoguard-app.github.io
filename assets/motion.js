/* GeoGuard / scroll compositor.
 * No canvas, filter, WebGL, per-frame SVG rebuild, or recurring idle timer.
 * ES5-compatible. A scroll/pointer/resize event requests AT MOST ONE frame.
 * Reads are batched before style writes; only intersecting/art-ready sections move.
 */
(function(){
 'use strict';
 var doc=document, root=doc.documentElement, win=window;
 var mq=win.matchMedia?win.matchMedia('(prefers-reduced-motion: reduce)'):null;
 var test=root.style;
 var supports3D=('perspective' in test)||('webkitPerspective' in test);
 var touch=win.matchMedia?win.matchMedia('(pointer:coarse)'):null;
 var low=(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)||(navigator.connection&&navigator.connection.saveData);
 var flat2D=false;
 var mob=false, raf=0, resizeNeeded=true, scenes=[], arr=doc.querySelectorAll('.art'), i;
 var request=win.requestAnimationFrame||win.webkitRequestAnimationFrame||function(fn){return setTimeout(fn,16)};
 var cancel=win.cancelAnimationFrame||win.webkitCancelAnimationFrame||clearTimeout;
 var clamp=function(a){return a<0?0:(a>1?1:a)};
 var smooth=function(a){a=clamp(a);return a*a*(3-2*a)};
 var mix=function(a,b,p){return a+(b-a)*p};
 function num(n){return Math.round(n*1000)/1000}
 function px(n){return num(n)+'px'}
 function dg(n){return num(n)+'deg'}
 function transform(node,t){if(!node||node.ggTransform===t)return;node.ggTransform=t;node.style.transform=t;node.style.webkitTransform=t}
 function opacity(node,x){if(!node)return;var v=num(x);if(node.ggOpacity===v)return;node.ggOpacity=v;node.style.opacity=v}
 function trans(x,y,z){return (supports3D&&!flat2D)?'translate3d('+px(x)+','+px(y)+','+px(z)+')':'translate('+px(x)+','+px(y)+')'}
 function rot(x,y,z){return (supports3D&&!flat2D)?' rotateX('+dg(x)+') rotateY('+dg(y)+') rotateZ('+dg(z)+')':' rotate('+dg(z)+')'}
 function scale(x,y){return ' scale('+num(x)+','+num(y===undefined?x:y)+')'}
 function ask(){if(!raf&&!(mq&&mq.matches)&&!doc.hidden)raf=request.call(win,frame)}
 function measure(){resizeNeeded=true;ask()}
 function on(el,evt,fn,passive){
   if(el.addEventListener){try{el.addEventListener(evt,fn,passive?{passive:true}:false)}catch(e){el.addEventListener(evt,fn,false)}}
   else if(el.attachEvent)el.attachEvent('on'+evt,fn);
 }
 function section(a){var s=a.parentNode;while(s&&s.nodeName!=='SECTION')s=s.parentNode;return s||a.parentNode}
 function has(el,str){return el&&(' '+el.className+' ').indexOf(' '+str+' ')!==-1}
 for(i=0;i<arr.length;i++){
   var a=arr[i],s=section(a),q=function(n){return a.querySelector(n)},list=['.gg-terrain-far','.gg-terrain-near','.gg-before','.gg-after','.gg-road','.gg-stack-core','.gg-map','.gg-way','.gg-cap','.gg-route-light','.gg-wave-a','.gg-wave-b','.gg-lens','.gg-beam','.gg-orbital','.gg-orb','.gg-ring-front','.gg-ring-back'];
   var o={a:a,s:s,n:i+1,track:s.parentNode,parts:[],cx:0,cy:0,top:0,h:0,w:0,th:0,gap:0,lastP:-5,valid:false,active:false,path:null};
   for(var j=0;j<list.length;j++)o.parts[j]=q(list[j]);
   o.map=q('.gg-stack');o.route=q('#gg-flow');o.lens=q('.gg-lens');o.orbit=q('.gg-orbital');o.pair=q('.gg-pair');
   // Sample the path only ONCE. Moving light then uses linear interpolation on numbers.
   if(o.route&&o.route.getTotalLength){try{
     var len=o.route.getTotalLength(),samples=[];
     for(j=0;j<=48;j++){var p=o.route.getPointAtLength(len*j/48);samples.push([p.x/400,p.y/400])}
     o.path=samples;
   }catch(e){}}
   scenes.push(o);
 }
 var pair=doc.querySelector('.gg-pair');
 if(pair){
   var btns=pair.getElementsByTagName('button'),label=pair.querySelector('.gg-phone-label');
   var activate=function(b){pair.setAttribute('data-active',b.getAttribute('data-focus'));for(var k=0;k<btns.length;k++)btns[k].setAttribute('aria-pressed',btns[k]===b?'true':'false');if(label)label.textContent=b.getAttribute('aria-label')};
   for(i=0;i<btns.length;i++)(function(b){on(b,'click',function(){activate(b)});on(b,'focus',function(){activate(b)});on(b,'mouseenter',function(){if(!mob)activate(b)})})(btns[i]);
   activate(btns[1]);
 }
 function scrollY(){return win.pageYOffset||root.scrollTop||doc.body.scrollTop||0}
 function read(y){mob=(win.innerWidth||root.clientWidth)<=800;flat2D=(win.innerWidth||root.clientWidth)<=768||low;
   for(var k=0;k<scenes.length;k++){
     var O=scenes[k],b=O.s.getBoundingClientRect(),isTrack=has(O.track,'motion-track')||has(O.track,'proof-pin-track'),tb=isTrack?O.track.getBoundingClientRect():b;
     O.top=(isTrack?tb.top:b.top)+y;O.h=b.height||b.bottom-b.top;O.w=b.width||b.right-b.left;O.th=tb.height||tb.bottom-tb.top;O.gap=Math.max(0,O.th-O.h);O.mapSize=O.map?O.map.clientWidth:0;O.pairSize=O.pair?O.pair.clientWidth:0;O.pairH=O.pair?O.pair.clientHeight:0;O.orbitSize=O.orbit?O.orbit.clientWidth:0;O.valid=O.h>0;O.lastP=-5;
     if(O.pair&&O.pairSize>0&&O.pairH>0){
       var pw=Math.floor(Math.min(O.pairSize*.48,O.pairH*.8*(520/897),300));
       var phs=O.pair.getElementsByTagName('button');
       for(var m=0;m<phs.length;m++){phs[m].style.width=pw+'px';phs[m].style.height='auto'}
     }
   }resizeNeeded=false;
 }
 function clean(){
  if(raf){cancel.call(win,raf);raf=0}
  for(var j=0;j<scenes.length;j++){var S=scenes[j];S.lastP=-5;for(var k=0;k<S.parts.length;k++){var el=S.parts[k];if(el){el.style.transform='';el.style.webkitTransform='';el.style.opacity='';el.ggTransform='';el.ggOpacity=-1;el.style.willChange=''}}}
 }
 function frame(){
   raf=0;if(doc.hidden||mq&&mq.matches)return;
   var y=scrollY(),vh=win.innerHeight||root.clientHeight;
   if(resizeNeeded)read(y); // Read phase before any compositor writes
   var visible=[];
   for(var j=0;j<scenes.length;j++){
     var S=scenes[j];
     var intersects=S.valid&&y+vh>=S.top-48&&y<=S.top+S.th+48;
     if(!intersects){
       if(S.active){S.active=false;for(var q=0;q<S.parts.length;q++)if(S.parts[q])S.parts[q].style.willChange=''}
       continue;
     }
     // Pin scroll: meaningful movement happens while the section stays onscreen.
     var p=S.gap>16?clamp((y-S.top)/S.gap):clamp((y+vh-S.top)/(S.h+vh));
     if(S.n===1)p=clamp(y/Math.max(1,S.h*.65));
     // Old engines without sticky pin still expose useful motion during traversal.
     if(S.gap<=16&&S.n>1&&S.n<6)p=clamp((p-.12)/.76);
     visible.push({s:S,p:p});
   }
   // Write phase.
   for(j=0;j<visible.length;j++){
     S=visible[j].s;p=visible[j].p;
     if(!S.active){S.active=true;
       // Limit promoted surfaces to the handful actually moving. No full-screen hints in lite tier.
       if(!low){for(q=0;q<S.parts.length;q++)if(S.parts[q]&&q!==0&&q!==1)S.parts[q].style.willChange='transform'}
     }
     if(Math.abs(p-S.lastP)<.001&&!(S.pointerDirty))continue;
     S.lastP=p;S.pointerDirty=false;
     pose(S,p);
   }
 }
 function pose(S,p){
   var n=S.n,E=smooth(p),a=smooth(p/.88),end=smooth((p-.44)/.56),parts=S.parts,w=S.w,h=S.h,mx=S.cx,my=S.cy;
   // Terrain is two already-rendered vector contour layers, not a live pixel canvas.
   transform(parts[0],trans(mx*-3,12*(1-E),0)+scale(low?1.07:1.035+E*.035));
   transform(parts[1],trans(mx*5,-(mob?28:19)*E,my*2)+scale(low?1.24:1.02+E*(mob?.22:.09)));
   if(n===2){
     var g=S.pairSize||w*.4,spread=mob?g*.13:g*.15,shift=mob?24:40;
     // Clean staggered 2D fan: exact 520:897 frames, zero Z-plane intersection.
     transform(parts[2],trans(spread*(1-a)+mx*-6,shift*(1-a),0)+' rotate('+dg(mix(-13,-6,a))+')'+scale(mix(.9,1,a)));
     transform(parts[3],trans(-spread*(1-a)+mx*7,-shift*.65*(1-a),0)+' rotate('+dg(mix(13,5,a))+')'+scale(mix(.92,1,a)));
     opacity(parts[4],.26+.74*a);transform(parts[4],trans(-w*.065*(1-a),16*(1-a),0)+scale(.88+.12*a,1));
   }
   if(n===3){
     var size=S.mapSize||w*.60,z=size*mix(.075,mob?.43:.34,a);
     // Full transform hierarchy: the stacked planes yaw, pitch, lift, then separate/fan.
     transform(parts[5],(supports3D&&!flat2D)?rot(mix(34,61.5,a)+my*3,mix(-29,0,a)+mx*3,mix(-16,-45,a)):('rotate('+dg(mix(-10,-16,a))+') scale(1,'+num(mix(.92,.82,a))+')'));
     if(supports3D&&!flat2D){
       transform(parts[6],trans(-size*.06*end,size*.035*end,-z)+' rotateZ('+dg(-9*end)+')');
       transform(parts[7],trans(size*.035*end,0,0)+' rotateZ('+dg(3*end)+')');
       transform(parts[8],trans(size*.08*end,-size*.05*end,z)+' rotateZ('+dg(13*end)+')');
     }else{
       transform(parts[6],trans(-size*.10*end,size*.14*end,0)+' rotate('+dg(-6*end)+')');
       transform(parts[7],trans(0,0,0)+' rotate('+dg(1*end)+')');
       transform(parts[8],trans(size*.10*end,-size*.14*end,0)+' rotate('+dg(6*end)+')');
     }
     // Route lamp follows a pre-sampled curve without path computation while scrolling.
     if(S.path){var at=clamp(.05+.88*a)*48,ix=Math.min(47,Math.floor(at)),f=at-ix,pt=S.path[ix],nt=S.path[ix+1];transform(parts[9],trans(size*(mix(pt[0],nt[0],f)-.065),size*(mix(pt[1],nt[1],f)-.065),1))}
     opacity(parts[9],.35+.62*a);
   }
   if(n===4){
     var spreadX=mob?43:w*.04;
     // The incoming noise banks compress toward the actual turning optical element.
     transform(parts[10],trans(-spreadX*(1-a),my*3,0)+scale(mix(1.12,1,a),mix(1.3,.67,a)));
     transform(parts[11],trans(-spreadX*.55*(1-a),-14*(1-a),0)+scale(mix(1.18,1,a),mix(1.54,.87,a)));
     opacity(parts[11],mix(.66,.94,a));
     transform(parts[12],'translate(-50%,-50%)'+rot(mix(-22,0,a),mix(-62,17,a)+mx*6,mix(-12,0,a))+scale(mix(.86,1.03,a)));
     var beam=smooth((p-.22)/.52);
     transform(parts[13],'translateY(-50%)'+scale(.025+.975*beam,1));opacity(parts[13],.04+.94*beam);
   }
   if(n===5){
     var r=S.orbitSize||w*.9;
     transform(parts[14],'translate(-50%,-50%)'+trans(0,17*(1-a),0)+scale(mix(.83,1,a)));
     transform(parts[15],'translate(-50%,-50%)'+scale(mix(.91,1,a)));
     var rr=rot(mix(-62,28,E)+my*4,mix(37,-12,E)+mx*5,mix(66,-11,E)+mx*4);
     transform(parts[16],rr);transform(parts[17],rr);
   }
 }
 function motionChange(){if(mq&&mq.matches)clean();else measure()}
 on(win,'scroll',ask,true);on(win,'resize',measure,true);on(win,'orientationchange',measure,true);
 on(doc,'visibilitychange',function(){if(doc.hidden){if(raf)cancel.call(win,raf);raf=0}else measure()});
 if(mq){if(mq.addListener)mq.addListener(motionChange);else on(mq,'change',motionChange)}
 if(win.matchMedia&&win.matchMedia('(hover:hover) and (pointer:fine)').matches&&!low){
  for(i=0;i<scenes.length;i++)(function(S){on(S.s,'mousemove',function(e){if(mob||!S.active)return;S.cx=clamp(e.clientX/(S.w||1))-.5;S.cy=clamp(e.clientY/(win.innerHeight||1))-.5;S.pointerDirty=true;ask()});on(S.s,'mouseleave',function(){S.cx=S.cy=0;S.pointerDirty=true;ask()})})(scenes[i]);
 }
 if(doc.fonts&&doc.fonts.ready)doc.fonts.ready.then(measure);
 on(win,'load',measure);measure();
})();
