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
   if(slowFrames>=8&&!economy){
    economy=true;window.dispatchEvent(new Event('qualitychange'))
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
const preference=matchMedia('(prefers-reduced-motion: reduce)');
let paused=preference.matches;
window.motionPolicy={get matches(){return paused},addEventListener:(type,fn)=>window.addEventListener('motionchange',fn)};
(()=>{
const intro=document.querySelector('#opening');
const clamp=n=>Math.min(1,Math.max(0,n));
const soften=n=>n*n*n*(10+n*(-15+6*n));
let frame,start,w,h,density,scale,edges,points,arc,landing,destination,turning,tail,previous,dirty,priorPen;
function layout(){
 w=intro.clientWidth;h=intro.clientHeight;density=Math.min(studio.density(w,h),Math.max(1,Math.sqrt(1500000/(w*h))));destination=null;
 scale=Math.min(w*.82,h*.64)/500;
 flower.width=Math.round(w*density);flower.height=Math.round(h*density);
 const x=w/2/scale,y=h/2/scale;
 // Only the two tails differ from the first homepage bloom.
 const openingStroke=pairs[0].a;
 tail=openingStroke.length-2;
 edges={0:246-x,1:254+y,2:250-x*.6,3:250+y*.33,
        [tail-2]:250+x*.61,[tail-1]:250-y*.19,[tail]:254+x,[tail+1]:246-y};
 points=openingStroke.map((v,i)=>edges[i]??v);
 arc=arcTable(points,0,tail);
 priorPen=0;dirty=null
}
function paint(now){
 if(!intro.open)return;
 start??=now;
 if(previous!=null&&!landing)start+=Math.max(0,now-previous-50);
 previous=now;
 if(now-start>=3430&&!landing){
  // The veil and hero text share a compositor timeline from here.
  start=now-3430;
  landing=true;document.body.classList.add('landing');
  document.dispatchEvent(new Event('settle'));
 }
 const ms=now-start;
 const travel=soften(clamp((ms-3430)/1610));
 // Do not read the landing rectangle until it exists. Even a zero blend
 // with an undefined dimension would invalidate the entire canvas transform.
 let size=scale,cx=w/2,cy=h/2,weight=1.55/scale,box;
 if(landing){
  if(!destination){
   destination=slot.getBoundingClientRect();
   turning=turn(destination,document.documentElement.clientWidth)
  }
  box=destination;
  size+=(box.width/500-scale)*travel;
  cx+=(box.left+box.width/2-cx)*travel;
  cy+=(box.top+box.height/2-cy)*travel;
  weight+=((box.width<320?2.15:1.55)-weight)*travel;
 }
 ctx.resetTransform();
 if(landing&&dirty)ctx.clearRect(...dirty);
 // Include the leading and trailing control points in the clearing bounds.
 const low=Math.min(-6,edges[0]*(1-travel)-6);
 const top=Math.min(-6,edges[tail+1]*(1-travel)+260*travel-6);
 const bottom=Math.max(506,edges[1]*(1-travel)+260*travel+6);
 const left=Math.floor(density*(cx+(low-250)*size));
 const y0=Math.floor(density*(cy+(top-250)*size));
 dirty=[left,y0,flower.width-left,Math.ceil(density*(cy+(bottom-250)*size))-y0];
 ctx.setTransform(density*size,0,0,density*size,density*(cx-250*size),density*(cy-250*size));
 ctx.lineJoin=ctx.lineCap='round';
 ctx.lineWidth=weight;
 ctx.strokeStyle=bloomInk();
 // Hold the first flower through landing before the next line is drawn.
 const clock=1;
 if(!landing){
  const u=clamp(ms/3430);
  const progress=u-Math.sin(2*Math.PI*u)*.62/(2*Math.PI);
  const pen=penAt(arc,progress),last=6*Math.floor(pen);
  // Repaint only the moving nib and its fading trail. Clip the whole
  // stroke so intersecting petals inside that area remain intact.
  const from=6*Math.floor(penAt(arc,Math.max(0,progress-1.5*pearlRadius/(size*arc.at(-1)))));
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(let j=priorPen;j<=last+6;j+=2){
   x0=Math.min(x0,points[j]);x1=Math.max(x1,points[j]);
   y0=Math.min(y0,points[j+1]);y1=Math.max(y1,points[j+1])
  }
  priorPen=from;
  const pad=4*density;
  const l=Math.floor(density*(cx+(x0-250)*size)-pad),r=Math.ceil(density*(cx+(x1-250)*size)+pad);
  const topPx=Math.floor(density*(cy+(y0-250)*size)-pad),bottomPx=Math.ceil(density*(cy+(y1-250)*size)+pad);
  ctx.save();ctx.resetTransform();ctx.clearRect(l,topPx,r-l,bottomPx-topPx);
  ctx.beginPath();ctx.rect(l,topPx,r-l,bottomPx-topPx);ctx.clip();
  ctx.setTransform(density*size,0,0,density*size,density*(cx-250*size),density*(cy-250*size));
  ctx.beginPath();ctx.moveTo(points[0],points[1]);
  const segment=j=>ctx.bezierCurveTo(points[j+2],points[j+3],points[j+4],points[j+5],points[j+6],points[j+7]);
  for(let j=0;j<last;j+=6)segment(j);
  const tip=last<tail?partialCurve(i=>points[i],last,pen%1):{x:points[tail],y:points[tail+1]};
  ctx.stroke();
  ctx.save();pearl(tip.x,tip.y,size);
  ctx.beginPath();ctx.moveTo(points[from],points[from+1]);
  for(let j=from;j<last;j+=6)segment(j);
  if(last<tail)partialCurve(i=>points[i],last,pen%1);
  ctx.stroke();ctx.restore();ctx.restore()
 }else{

  const tailPath=new Path2D();
  ctx.setLineDash([]);traceBloom(clock/1000,travel,edges,tailPath);
  let px=500+(edges[tail]-500)*(1-travel),py=260+(edges[tail+1]-260)*(1-travel);
  // Draw past the bloom along exactly the same cubic used by the scroll path.
  const v=clamp((ms-4500)/540),u=v*v*(2-v);
  if(u>0){
   const {dx,drop}=turning;
   // Split the margin curve at the pen, retaining the flower's exit.
   const a=dx/size,b=drop/size,rest=1-u;
   const curve=[px+a*.78*u,py,px+a*(1.56*rest*u+u*u),py+b*.22*u*u,
    px+a*(2.34*rest*rest*u+3*rest*u*u+u*u*u),py+b*(.66*rest*u*u+u*u*u)];
   ctx.beginPath();ctx.moveTo(px,py);ctx.bezierCurveTo(...curve);ctx.stroke();
   tailPath.bezierCurveTo(...curve);px=curve[4];py=curve[5]
  }
  ctx.save();pearl(px,py,size);ctx.stroke(tailPath);ctx.restore()
 }
 if(travel===1)return end(clock);
 frame=studio.request(paint)
}
function end(clock=0){
 studio.cancel(frame);
 if(!landing)document.dispatchEvent(new Event('settle'));

 slot.append(flower);intro.close();document.body.classList.remove('drawing','landing');

 document.dispatchEvent(new CustomEvent('resumeBloom',{detail:clock}))
}
function begin(){
 if(motion.matches||intro.open)return;
 window.scrollTo({top:0,behavior:'instant'});
 document.body.classList.add('drawing');sync();studio.cancel(signatureFrame);
 flower.removeAttribute('style');
 intro.prepend(flower);intro.showModal();start=previous=null;landing=false;layout();
 frame=studio.request(paint)
}
intro.oncancel=e=>{e.preventDefault();end()};intro.querySelector('button').onclick=()=>end();
addEventListener('qualitychange',()=>{
 if(!intro.open)resizeBloom();
 scheduleArt()
});
addEventListener('resize',()=>{if(intro.open&&(w!==intro.clientWidth||h!==intro.clientHeight))layout()});
document.addEventListener('DOMContentLoaded',()=>{
 document.fonts.addEventListener('loadingdone',()=>{destination=null});
 motion.addEventListener('change',()=>{if(intro.open)end()});
 document.querySelector('#replay').onclick=begin;
 let seen=false;try{seen=sessionStorage.bloomSeen;if(!location.hash&&!document.body.dataset.album)sessionStorage.bloomSeen='1'}catch{}
 if(!seen&&!location.hash&&!document.body.dataset.album)begin()
});
if(!location.hash&&'scrollRestoration' in history)history.scrollRestoration='manual';
})();
