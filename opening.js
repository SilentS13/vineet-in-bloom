// One visible-time clock for the intro, signature, scroll, pointer and flower.
const studio=(()=>{
 const tasks=new Map();
 let token=0,raf=0,timer=0,wake=Infinity,hiddenAt=document.hidden?performance.now():null,offset=0,running=false;
 const now=()=> (hiddenAt??performance.now())-offset;
 function plan(){
  if(running||document.hidden)return;
  let due=Infinity;
  for(const task of tasks.values())due=Math.min(due,task.due);
  if(due<=now()+5){
   clearTimeout(timer);timer=0;wake=Infinity;
   if(!raf)raf=requestAnimationFrame(flush);
  }else{
   if(raf)cancelAnimationFrame(raf);
   raf=0;
   if(wake===due)return;
   clearTimeout(timer);wake=due;
   if(due!==Infinity)timer=setTimeout(()=>{wake=Infinity;plan()},Math.max(1,due-now()-4))
  }
 }
 function flush(stamp){
  raf=0;running=true;
  const time=Math.max(0,stamp-offset),limit=now()+5;
  const delta=time-lastStamp;
  lastStamp=time;
  if(delta>0&&delta<120){
   slowFrames=delta>27?slowFrames+1:Math.max(0,slowFrames-1);
   if(slowFrames>=8&&!document.documentElement.classList.contains('light-render')){
    document.documentElement.classList.add('light-render');
    if(!economy){
     economy=true;window.dispatchEvent(new Event('qualitychange'))
    }
   }
  }
  try{
   for(const [id,task] of [...tasks]){
    if(task.due>limit||!tasks.delete(id))continue;
    try{task.fn(time)}catch(error){reportError(error)}
   }
  }finally{running=false;plan()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   hiddenAt=performance.now();cancelAnimationFrame(raf);clearTimeout(timer);raf=timer=0;wake=Infinity
  }else{
   if(hiddenAt!==null)offset+=performance.now()-hiddenAt;
   hiddenAt=null;plan()
  }
 });
 const limited=navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
 let lastStamp=0,slowFrames=0,economy=limited;
 function density(width,height){
  const cap=economy?1200000:2400000;
  return Math.min(Math.max(1,devicePixelRatio),economy?1.5:2,Math.sqrt(cap/Math.max(1,width*height)))
 }
 return {now,density,
  request(fn,delay=0){const id=++token;tasks.set(id,{fn,due:now()+delay});plan();return id},
  cancel(id){if(tasks.delete(id))plan()}
 }
})();
// Mobile browser controls change the viewport height during ordinary scrolling.
// Only cancel horizontal layout transitions when the available width changes.
let layoutWidth=document.documentElement.clientWidth;
window.addEventListener('resize',()=>{
 const next=document.documentElement.clientWidth;
 if(next===layoutWidth)return;
 layoutWidth=next;
 window.dispatchEvent(new Event('layoutwidthchange'))
});
const preference=matchMedia('(prefers-reduced-motion: reduce)');
let paused=preference.matches;
window.motionPolicy={get matches(){return paused},addEventListener:(type,fn)=>window.addEventListener('motionchange',fn)};
(()=>{
const intro=document.querySelector('#opening');
const drawMs=3430,landMs=1610,exitMs=540;
const ease='cubic-bezier(.65,0,.35,1)';
let animations=[],landing=false,stage,clock,move,resizeJob,placement;
const svgNS='http://www.w3.org/2000/svg';
function element(tag,attrs,parent){
 const el=document.createElementNS(svgNS,tag);
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
 parent.append(el);return el
}
function animate(target,frames,duration,delay=0,easing='linear'){
 const animation=target.animate(frames,{duration,delay,easing,fill:'both'});
 animations.push(animation);
 return animation
}
function clear(){
 for(const a of animations){a.onfinish=null;a.cancel()}
 animations=[];stage?.remove()
}
function place(x,y,size){
 return 'translate3d('+(x-size/2)+'px,'+(y-size/2)+'px,0) scale('+size/500+')'
}
function layout(at=0){
 clear();
 const w=intro.clientWidth,h=intro.clientHeight;
 const size=Math.min(w*.82,h*.64),scale=size/500;
 const box=slot.getBoundingClientRect(),finalScale=box.width/500;
 placement=[w,h,box.left,box.top,box.width];
 const {dx,drop}=turn(box,document.documentElement.clientWidth);
 const a=pairs[0].a,n=a.length;
 const x=w/2/scale,y=h/2/scale;
 const left='M'+[246-x,254+y]+' C'+[250-x*.6,250+y*.33,...a.slice(4,8)];
 const right='M'+a.slice(-8,-6)+' C'+[...a.slice(-6,-4),250+x*.61,250-y*.19,254+x,246-y];
 const homeLeft='M'+a.slice(0,2)+' C'+a.slice(2,8);
 const homeRight='M'+a.slice(-8,-6)+' C'+a.slice(-6);
 const middle='M'+a.slice(6,8)+' C'+a.slice(8,n-6);
 const turnPath='M500 260 c'+[dx*.78/finalScale,0,dx/finalScale,drop*.22/finalScale,dx/finalScale,drop/finalScale];
 stage=document.createElement('div');
 stage.style.cssText='position:absolute;inset:0 auto auto 0;width:500px;height:500px;transform-origin:0 0;pointer-events:none;will-change:transform';
 intro.prepend(stage);
 const night=document.documentElement.classList.contains('night');
 const colors=night?['#edbadc','#ddbbf7','#c3cbfb','#ddb7fc']:['#bc537a','#ae529d','#7255af','#457bc1'];
 // Each SVG has its own paint bounds. Moving the parent does not rebuild the petals.
 const paths=[left,middle,right,turnPath].map((d,i)=>{
  const svg=element('svg',{width:500,height:500,style:'position:absolute;inset:0;overflow:visible'},stage);
  const gradient=element('linearGradient',{id:'bloomInk'+i,gradientUnits:'userSpaceOnUse',x1:night?40:90,y1:night?310:380,x2:night?440:400,y2:night?70:40},element('defs',{},svg));
  colors.forEach((color,k)=>element('stop',{offset:k/3,'stop-color':color},gradient));
  return element('path',{d,fill:'none',stroke:'url(#bloomInk'+i+')','stroke-width':box.width<320?2.15:1.55,'stroke-linecap':'round','stroke-linejoin':'round'},svg)
 });
 const lengths=paths.map(p=>p.getTotalLength()),total=lengths[0]+lengths[1]+lengths[2];
 // One pen crosses the three paths at the same speed, with a soft lead-in.
 const samples=Array.from({length:61},(_,i)=>{
  const u=i/60;
  return total*(u-.62*Math.sin(2*Math.PI*u)/(2*Math.PI))
 });
 let offset=0;
 const trails=[];
 for(let i=0;i<3;i++){
  const path=paths[i],len=lengths[i];
  const frames=samples.map(dist=>{
   const pos=dist-offset;
   return {strokeDashoffset:(len-Math.min(len,Math.max(0,pos)))+'px',opacity:pos<=0?0:1}
  });
  path.style.strokeDasharray=len+'px '+(total+500)+'px';
  animate(path,frames,drawMs);
  // A short pastel trail follows the same distance across every seam.
  for(const [span,color,opacity] of [[64,'#a6ceed',.44],[34,'#e5acda',.55],[12,'#ffd1ac',.75]]){
   const l=span/scale;
   const light=element('path',{d:path.getAttribute('d'),stroke:color,fill:'none','stroke-width':2.1,'stroke-linecap':'round','stroke-dasharray':l+' '+(total*3)},path.parentNode);
   // Keep the inactive paths out of the paint pass before and after the pen.
   trails.push(light);
   animate(light,samples.map(dist=>({
    strokeDashoffset:(l+offset-dist)+'px',
    opacity:dist<offset||dist>offset+len+l||dist>total-1?0:opacity
   })),drawMs)
  }
  offset+=len
 }
 // Only the two edge cubics change geometry. Remove the draw masks before
 // the exit changes length, so they cannot truncate the landing path.
 for(const [index,d] of [[0,homeLeft],[2,homeRight]]){
  const path=paths[index];
  animate(path,[path.getAttribute('d'),d].map(v=>({d:'path("'+v+'")'})),landMs,drawMs,ease)
 }
 const corner=paths[3],len=lengths[3];
 corner.style.strokeDasharray=len+' '+(len+2);
 // Keep the corner attached to the moving tip as it reaches the gutter.
 const endX=254+x-500,endY=246-y-260;
 animate(corner,[{transform:'translate('+endX+'px,'+endY+'px)'},{transform:'translate(0px,0px)'}],landMs,drawMs,ease);
 animate(corner,[{strokeDashoffset:len+'px',opacity:0},{strokeDashoffset:(len*.995)+'px',opacity:1,offset:.05},{strokeDashoffset:'0px',opacity:1}],exitMs,drawMs+landMs-exitMs,'ease-in');
 const light=element('path',{d:turnPath,fill:'none',stroke:'#ffcfaa','stroke-width':2.1,'stroke-linecap':'round','stroke-dasharray':'42 '+(len+100)},corner.parentNode);
 animate(light,[{transform:'translate('+endX+'px,'+endY+'px)'},{transform:'translate(0px,0px)'}],landMs,drawMs,ease);
 animate(light,[{strokeDashoffset:'42px',opacity:0},{strokeDashoffset:42-len+'px',opacity:.72}],exitMs,drawMs+landMs-exitMs,'ease-in');
 move=animate(stage,[place(w/2,h/2,size),place(box.left+box.width/2,box.top+box.height/2,box.width)].map(transform=>({transform})),landMs,drawMs,ease);
 clock=animate(stage,[{opacity:1},{opacity:1}],drawMs);
 clock.onfinish=()=>{
  if(!intro.open)return;
  for(const trail of trails)trail.remove();
  for(const p of paths.slice(0,3))p.style.strokeDasharray='none';
  if(!landing){
   landing=true;document.body.classList.add('landing');
   document.dispatchEvent(new Event('settle'))
  }
 };
 move.onfinish=()=>end(1);
 if(at)for(const animation of animations)animation.currentTime=at
}
function end(clockValue=0){
 if(!intro.open)return;
 studio.cancel(resizeJob);clear();
 if(!landing)document.dispatchEvent(new Event('settle'));
 flower.style.removeProperty('visibility');
 intro.close();document.body.classList.remove('drawing','landing');
 document.dispatchEvent(new CustomEvent('resumeBloom',{detail:clockValue}))
}
function begin(){
 if(motion.matches||intro.open)return;
 window.scrollTo({top:0,behavior:'instant'});
 document.body.classList.add('drawing');sync();studio.cancel(signatureFrame);
 flower.style.visibility='hidden';intro.showModal();landing=false;layout()
}
intro.oncancel=e=>{e.preventDefault();end()};intro.querySelector('button').onclick=()=>end();
addEventListener('qualitychange',()=>{if(!intro.open)resizeBloom();scheduleArt()});
function reflow(){
 if(!intro.open)return;
 studio.cancel(resizeJob);
 resizeJob=studio.request(()=>{
  if(!intro.open)return;
  const box=slot.getBoundingClientRect();
  const current=[intro.clientWidth,intro.clientHeight,box.left,box.top,box.width];
  if(current.some((v,i)=>Math.abs(v-placement[i])>.25))layout(move.currentTime||0)
 })
}
addEventListener('resize',reflow);
document.addEventListener('visibilitychange',()=>{
 if(intro.open)for(const animation of animations){
  if(document.hidden&&animation.playState==="running")animation.pause();
  else if(!document.hidden&&animation.playState==="paused")animation.play()
 }
});
document.addEventListener('DOMContentLoaded',()=>{
 document.fonts.addEventListener('loadingdone',reflow);
 motion.addEventListener('change',()=>{if(intro.open)end()});
 document.querySelector('#replay').onclick=begin;
 let seen=false;try{seen=sessionStorage.bloomSeen;if(!location.hash&&!document.body.dataset.album)sessionStorage.bloomSeen='1'}catch{}
 if(!seen&&!location.hash&&!document.body.dataset.album)begin()
});
if(!location.hash&&'scrollRestoration' in history)history.scrollRestoration='manual';
})();
