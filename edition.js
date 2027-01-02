const pick=id=>document.getElementById(id),grid=document.querySelector('.project-grid');
function setPause(value){
 paused=value;root.classList.toggle('still',value);pick('pause').textContent=value?'▷':'Ⅱ';
 pick('pause').setAttribute('aria-pressed',value);pick('pause').setAttribute('aria-label',value?'Resume motion':'Pause motion');
 window.dispatchEvent(new Event('motionchange'))
}
pick('pause').onclick=()=>setPause(!paused);
preference.onchange=()=>setPause(preference.matches);
setPause(paused);
slot.onclick=()=>{
 const target=(Math.floor(elapsed/6000)+1)*6000;
 fastBloom=!paused;
 elapsed=paused?target:Math.max(elapsed,target-2880);bloom(elapsed/1000);sync()
};
const tracks=document.createElement('button');
tracks.id='tracks';tracks.textContent='Tracklist';
tracks.setAttribute('aria-pressed','false');
pick('shelf').after(tracks);
const modes=tracks.parentElement;
modes.setAttribute('role','group');
modes.setAttribute('aria-label','Project view');
const catalogue=Object.keys(editions);
for(const button of grid.querySelectorAll('.project-open')){
 const id=button.dataset.project;
 button.dataset.track=String(catalogue.indexOf(id)+1).padStart(2,'0');
 const kind=document.createElement('span');
 kind.className='track-kind';kind.textContent=editions[id][1];
 button.append(kind)
}
// Read the current on-screen positions before cancelling an interrupted move.
const moves=new Set();
function stopMoves(){
 for(const animation of moves)animation.cancel();
 moves.clear()
}
function glide(element,frames,duration,delay=0){
 const animation=element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.22,.72,.18,1)'});
 moves.add(animation);
 animation.onfinish=()=>moves.delete(animation)
}
function changeMode(mode){
 if(pick(mode).getAttribute('aria-pressed')==='true')return;
 const animate=!paused&&!!grid.animate;
 const covers=animate?[...grid.querySelectorAll('.project:not([hidden]) .jacket')]:[];
 const measure=()=>{
  const clip=grid.getBoundingClientRect();
  return covers.map(el=>{
   const r=el.getBoundingClientRect();
   return r.width&&r.top<innerHeight&&r.bottom>0&&r.left<clip.right&&r.right>clip.left?r:null
  })
 };
 const before=measure();
 stopMoves();
 grid.classList.toggle('shelf',mode==='shelf');
 grid.classList.toggle('tracks',mode==='tracks');
 for(const id of ['left','right'])pick(id).hidden=mode!=='shelf';
 for(const id of ['grid','shelf','tracks'])pick(id).setAttribute('aria-pressed',String(id===mode));
 grid.scrollLeft=0;scheduleArt();
 if(!animate)return;
 const after=measure();
 const compact=matchMedia('(max-width:720px)').matches;
 const duration=compact?390:480;
 let order=0;
 covers.forEach((el,i)=>{
  const to=after[i],from=before[i];
  if(!to)return;
  const delay=Math.min(order++,4)*18;
  if(from){
   const dx=from.left-to.left,dy=from.top-to.top;
   const start='translate('+dx+'px,'+dy+'px) scale('+(from.width/to.width)+')';
   glide(el,[{transform:start},{transform:'none'}],duration,delay)
  }else{
   glide(el,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],300,delay+90)
  }
  const button=el.parentElement;
  for(const text of button.querySelectorAll(mode==='tracks'?'h3,.track-kind':'h3,p')){
   glide(text,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],240,delay+duration*.36)
  }
 })
}
window.addEventListener('motionchange',stopMoves);
window.addEventListener('layoutwidthchange',stopMoves);
grid.addEventListener('click',stopMoves,true);
for(const filter of filters)filter.addEventListener('click',stopMoves,true);
for(const id of ['grid','shelf','tracks'])pick(id).onclick=()=>changeMode(id);
for(const [key,dir] of [['left',-1],['right',1]])pick(key).onclick=()=>{
 const width=grid.querySelector('.project:not([hidden])').offsetWidth;
 grid.scrollBy({left:dir*(width+32),behavior:paused?'instant':'smooth'})
};
filters.forEach(b=>b.addEventListener('click',()=>{grid.scrollLeft=0;scheduleArt()}));
for(const jacket of document.querySelectorAll('.jacket')){
 jacket.onpointermove=e=>{
  if(paused||e.pointerType!=='mouse')return;
  const r=jacket.getBoundingClientRect();
  jacket.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');
  jacket.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*10+'deg')
 };
 jacket.onpointerleave=()=>jacket.removeAttribute('style')
}
function copyText(button,text){
 const initial=button.textContent;
 navigator.clipboard.writeText(text).then(()=>{button.textContent='Copied ✓';setTimeout(()=>button.textContent=initial,1600)}).catch(()=>prompt('Copy this text',text))
}
pick('email').onclick=e=>copyText(e.currentTarget,'silentshark12@gmail.com');
pick('share').onclick=e=>copyText(e.currentTarget,location.href);
const entries16 = [...document.querySelectorAll('.credential')];
const expand16 = pick('expandEntries');
function listCredentials(expanded) {
 const issuer = pick('issuer').value;
 let count = 0;
 for (const row of entries16) {
  const match = issuer === 'All' || row.querySelector('.credential-issuer').textContent === issuer;
  if (match) count++;
  row.hidden = !match || (!expanded && count > 6);
 }
 pick('tally').textContent = (expanded ? count : Math.min(6,count)) + ' of ' + count;
 expand16.hidden = count <= 6;
 expand16.setAttribute('aria-expanded', String(expanded));
 expand16.textContent = expanded ? 'Show fewer' : 'Show all ' + count;
 scheduleArt();
}
pick('issuer').onchange = () => listCredentials(false);
expand16.onclick = () => {
 const opening = expand16.getAttribute('aria-expanded') !== 'true';
 listCredentials(opening);
 if (!opening) {
  pick('issuer').focus({preventScroll:true});
  pick('archive16').scrollIntoView({behavior:paused?'instant':'smooth'});
 }
};
listCredentials(false);
pick('print').onclick=()=>window.print();
window.addEventListener('beforeprint',()=>document.querySelectorAll('.project[hidden],.credential[hidden]').forEach(el=>{el.dataset.restore='';el.hidden=false}));
window.addEventListener('afterprint',()=>document.querySelectorAll('[data-restore]').forEach(el=>{el.hidden=true;delete el.dataset.restore}));
const originalTitle='Vineet Shinde — A work in becoming';
let navigating=false;
// Reuse the original study nodes so deep links and the reader controls stay intact.
const notes=dialog.querySelector('.reading');
const sectionHeads=notes.querySelectorAll('h3');
const imprint=document.createElement('div');
imprint.className='imprint';
imprint.innerHTML='<span></span><svg aria-hidden="true" viewBox="0 0 500 480"><path fill="none" stroke="currentColor" stroke-width="5"/></svg>';
const contents=document.createElement('div');
contents.className='contents';
contents.setAttribute('role','group');
contents.setAttribute('aria-label','Booklet sections');
const leaves=[
 ['Story',pick('question'),pick('story'),sectionHeads[1],pick('detail-list')],
 ['Decisions',sectionHeads[2],pick('tradeoff'),pick('gallery')],
 ['Credits',sectionHeads[3],pick('detail-tags'),pick('detail-links'),pick('share'),notes.querySelector('.close-bottom')]
];
const colophon=document.createElement('div');
colophon.className='colophon';
notes.prepend(imprint);
notes.insertBefore(contents,pick('question'));
for(const [index,[name,...nodes]] of leaves.entries()){
 const page=document.createElement('section'),heading=document.createElement('h3');
 page.className='leaf';heading.tabIndex=-1;
 heading.id='leaf-'+index;
 page.setAttribute('aria-labelledby',heading.id);
 heading.textContent='0'+(index+1)+'  /  '+name;
 for(const node of nodes){
  if(node.tagName==='H3')node.setAttribute('aria-level','4')
 }
 page.append(heading,...nodes);notes.append(page);
 const jump=document.createElement('button');
 jump.textContent=name;
 jump.setAttribute('aria-controls',heading.id);
 jump.onclick=()=>{
  heading.focus({preventScroll:true});
  dialog.scrollTo({top:dialog.scrollTop+heading.getBoundingClientRect().top-80,behavior:motion.matches?'instant':'smooth'})
 };
 contents.append(jump)
}
notes.append(colophon);
function printEdition(id){
 const index=catalogue.indexOf(id),number=String(index+1).padStart(2,'0');
 imprint.firstElementChild.textContent='VS  /  '+number+'     ·     Liner notes';
 const points=strokes[index%strokes.length];
 imprint.querySelector('path').setAttribute('d','M'+points.slice(0,2).join(' ')+' C'+points.slice(2).join(' '));
 colophon.textContent='Vineet Shinde   ·   '+number+' / '+catalogue.length;
}
function booklet(project){
 printEdition(project.id);
 sync();
 document.title=project.title+' · Vineet Shinde';
 const route=new URL(project.id+'.html',location.href).pathname;
 if(!navigating&&location.pathname!==route){
  if(history.state?.reader)history.replaceState(history.state,'',route);
  else history.pushState({reader:true,from:true},'',route)
 }
 pick('tradeoff').textContent={
 ctf:'A fixed sequence gives beginners a clear next step. It also makes the first few levels a bottleneck for someone who already knows the basics.',
 compliance:'One audit can inform several frameworks, but a shared control name does not guarantee matching evidence. A reviewer still needs to check each mapping and policy draft.',
 autopsy:'Opening an image is only the first check. Comparing the imported file tree and metadata against a known sample helps distinguish missing evidence from an empty directory.',
 diffuse:'Blur softens the background behind desktop text. Fluted glass preserves more movement and detail. Compare the two treatments below.',
 smish:'A short message can look suspicious without being malicious. Explaining which parts of the text influenced a warning gives the reader a way to judge it.',
 metro:'A tile grid makes many sections visible at once. Long project names and summaries compete for the same small space, especially on a phone.',
 shield:'Local checks keep browsing data on the device. They also limit the extension to information the browser can access.',
 news:'A short summary saves time, but it can lose context. Adjustable detail lets readers decide which stories deserve a closer look.',
 tank:'One input and one copy action make the tool quick to use. The result still depends on how much of the article is available at the supplied URL.',
 medic:'Comparing three operating systems makes shared risks easier to see. The recommendations still need to account for different device policies on each platform.'
 }[project.id];
 const gallery=pick('gallery');gallery.replaceChildren();
 if(project.id==='diffuse'){
  for(const [key,label] of [['blur','Diffuse blur'],['glass','Fluted glass']]){
   const link=document.createElement('a');link.href='covers/'+key+'.png';link.target='_blank';link.rel='noopener';
   const picture=new Image();picture.src=link.href;picture.alt='WinDiffuse desktop · '+label;
   link.append(picture,label+' ↗');gallery.append(link)
  }
 }
 pick('readbar').style.transform='scaleX(0)';
 pick('cover').querySelector('img').loading='eager';
}
dialog.addEventListener('scroll',()=>pick('readbar').style.transform='scaleX('+dialog.scrollTop/Math.max(1,dialog.scrollHeight-dialog.clientHeight)+')');
dialog.addEventListener('close',()=>{
 if(dialog.open)return;
 document.title=originalTitle;sync();
 if(history.state?.reader){
  if(history.state.from)history.back();
  else{history.replaceState(null,'','./#work');pick('work').scrollIntoView({behavior:'instant'})}
 }
});
function visitAlbum(id){
 const el=document.querySelector('[data-project="'+id+'"]');
 if(!el)return;
 navigating=true;el.click();navigating=false
}
window.addEventListener('popstate',()=>{
 if(history.state?.reader)visitAlbum(location.pathname.split('/').pop().slice(0,-5));
 else if(dialog.open)closeAlbum()
});
if(document.body.dataset.album){
 history.replaceState({reader:true},'',location.href);
 visitAlbum(document.body.dataset.album)
}
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 let pending,px,py;
 document.addEventListener('pointermove',e=>{
  px=e.clientX;py=e.clientY;
  if(paused||dialog.open||document.body.classList.contains("drawing")||pending)return;
  pending=studio.request(()=>{
   document.body.style.setProperty('--px',px+'px');
   document.body.style.setProperty('--py',py+'px');pending=0
  })
 },{passive:true});
 for(const b of document.querySelectorAll('.hero .button,.contact .button')){
  b.onpointermove=e=>{
   if(paused)return;
   const r=b.getBoundingClientRect();
   b.style.translate=(e.clientX-r.left-r.width/2)*.055+'px '+(e.clientY-r.top-r.height/2)*.12+'px'
  };
  b.onpointerleave=()=>b.style.translate=''
 }
}

// Scroll the document itself so the thread, native view timelines and focus
// all follow the same position. Keep nested readers and horizontal input native.
(()=>{
 let job=0,goal=0,position=0,last=0,written=0,journey=null;
 const limit=y=>Math.max(0,Math.min(y,root.scrollHeight-innerHeight));
 const blocked=()=>motion.matches||document.hidden||dialog.open||pick('opening').open;
 function stop(){
  studio.cancel(job);job=0;journey=null
 }
 function advance(now){
  job=0;
  if(blocked()||Math.abs(scrollY-written)>2)return stop();
  const dt=Math.max(1,Math.min(55,now-last));last=now;
  if(journey){
   const t=Math.min(1,Math.max(0,(now-journey.start)/journey.duration));
   position=journey.from+(goal-journey.from)*t*t*(3-2*t)
  }else{
   position+=(goal-position)*(1-Math.exp(-dt/108))
  }
  const done=Math.abs(goal-position)<.55||!!journey&&now>=journey.start+journey.duration;
  if(done)position=goal;
  window.scrollTo({top:position,behavior:'instant'});
  written=scrollY;
  if(!done){job=studio.request(advance);return}
  if(journey){
   const target=journey.target;
   journey=null;
   if(!target.hasAttribute('tabindex')){
    target.tabIndex=-1;
    target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})
   }
   target.focus({preventScroll:true})
  }
 }
 window.addEventListener('wheel',e=>{
  if(blocked()||!e.cancelable||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
   Math.abs(e.deltaX)>=Math.abs(e.deltaY)||e.target.closest('dialog,select,input,textarea,[contenteditable]'))return;
  // Pass small, high-resolution trackpad gestures through without extra inertia.
  if(!e.deltaMode&&Math.abs(e.deltaY)<40&&!job)return;
  const delta=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
  if(journey||!job||Math.abs(written-scrollY)>2||delta*(goal-position)<0){
   stop();goal=position=written=scrollY;last=studio.now()-12
  }
  const next=limit(goal+delta*.78);
  if(next===scrollY&&!job)return;
  e.preventDefault();goal=next;
  if(!job)job=studio.request(advance)
 },{passive:false});
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link||blocked()||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const target=pick(link.hash.slice(1));if(!target)return;
  e.preventDefault();stop();
  const padding=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
  goal=target.id==='home'?0:limit(scrollY+target.getBoundingClientRect().top-padding);
  if(location.hash!==link.hash)history.pushState(null,'',link.hash);
  position=written=scrollY;last=studio.now();
  journey={from:position,start:last,duration:Math.min(1450,480+Math.sqrt(Math.abs(goal-position))*10),target};
  job=studio.request(advance)
 });
 for(const type of ['pointerdown','touchstart','keydown','layoutwidthchange','popstate','hashchange','motionchange','pagehide'])
  window.addEventListener(type,stop,{capture:true,passive:true});
 document.addEventListener('visibilitychange',stop)
})();
