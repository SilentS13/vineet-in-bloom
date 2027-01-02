// The jacket travels as a unit. Only the front board pivots on the spine.
const albumCover=dialog.querySelector('#cover');
const paper=document.createElement('div');
paper.className='album-paper';
dialog.prepend(paper);
paper.setAttribute('aria-hidden','true');
// Angle, light position, drift, period and a single line echoing the sleeve.
const atmospheres={
 ctf:[145,18,62,'translate(5%, -4%) rotate(5deg)',16,'M0 84H78V16H19V67H62V33H35V51H49'],
 compliance:[36,76,22,'rotate(-9deg) scale(1.06)',21,'M0 50C0 0 83 0 83 50S17 100 17 50S100 0 100 50S0 100 0 50'],
 autopsy:[165,24,10,'translateY(7%) scale(1.04)',18,'M8 89C40 43 1 9 52 9S100 78 74 96M20 95C48 57 18 21 52 21S88 67 61 96M36 93C59 57 35 34 52 34S71 67 49 96'],
 diffuse:[112,68,72,'translateX(-9%) skewY(4deg)',14,'M-10 40Q16 4 50 40T110 40M-10 55Q16 19 50 55T110 55M-10 70Q16 34 50 70T110 70'],
 smish:[208,45,35,'scaleX(.89) rotate(3deg)',12,'M50 53C-12 -21 -9 77 50 53C109 77 112 -21 50 53C-2 102 45 97 50 53C55 97 102 102 50 53'],
 metro:[55,18,80,'rotate(10deg) translateY(-3%)',20,'M50 50L8 39 20 8 50 50 61 8 92 20 50 50 92 61 80 92 50 50 39 92 8 80Z'],
 shield:[172,76,8,'translateY(-5%) scale(.94)',17,'M50 94Q8 70 8 18L50 5 92 18Q92 70 50 94M50 78Q23 60 23 29L50 20 77 29Q77 60 50 78'],
 news:[25,30,27,'rotate(-8deg) translateX(4%)',19,'M50 90Q26 62 3 67L6 12Q42 14 50 90Q58 14 94 12L97 67Q74 62 50 90L30 6Q54 22 50 90'],
 tank:[128,80,61,'scaleY(.86) rotate(-7deg)',15,'M0 50C0 1 100 1 100 50S0 99 0 50Q50 72 100 50L0 50'],
 medic:[328,22,52,'scale(1.1)',6,'M-5 50H17L25 38 34 67 43 24 51 50C47 18 92 26 82 52Q78 64 51 81L34 67M51 50H108']
};
function setAtmosphere(id,blend){
 const [angle,x,y,drift,seconds,line]=atmospheres[id];
 const layer=document.createElement('div');
 layer.className='atmosphere';
 layer.dataset.album=id;
 const [a,b,c]=editions[id].slice(2,5);
 for(const [name,value] of Object.entries({a,b,c,angle:angle+'deg',x:x+'%',y:y+'%',drift,period:seconds+'s'})){
  layer.style.setProperty('--'+name,value)
 }
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 100 100');path.setAttribute('d',line);
 svg.append(path);layer.append(svg);
 const previous=paper.lastElementChild;
 if(previous&&blend&&!motion.matches&&layer.animate){
  paper.replaceChildren(previous,layer);
  layer.animate([{opacity:0},{opacity:1}],{duration:520,easing:'ease-in-out'}).finished.then(()=>previous.remove(),()=>previous.remove())
 }else paper.replaceChildren(layer)
}

let albumMoves=[],returning=false,sourceSleeve;
function clearAlbum(){
 for(const move of albumMoves)move.cancel();
 albumMoves=[];
 albumCover.querySelector('.out')?.remove();
 sourceSleeve?.classList.remove('in-reader');
 sourceSleeve=null;
 returning=false;
 dialog.classList.remove('returning')
}
function animateAlbum(el,frames,duration,delay=0,easing='cubic-bezier(.22,.72,.2,1)'){
 const move=el.animate(frames,{duration,delay,easing,fill:'both'});
 albumMoves.push(move);
 return move
}
function visibleRect(r){
 return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth
}
function offsetAlbum(from,to){
 return 'translate3d('+(from.left-to.left)+'px,'+(from.top-to.top)+'px,0) scale('+(from.width/to.width)+')'
}
function openAlbum(id,rect,old){
 clearAlbum();
 const sleeve=albumCover.querySelector('.sleeve');
 dialog.style.setProperty('--tint',editions[id][4]);
 setAtmosphere(id,!!old);
 if(motion.matches||!sleeve.animate)return;
 const target=albumCover.getBoundingClientRect();
 const compact=innerWidth<=800;
 const time=compact?620:740;
 const reading=dialog.querySelector('.reading');
 if(old){
  const dir=Object.keys(editions).indexOf(id)>=Number(old.dataset.index)?1:-1;
  old.classList.add('out');albumCover.append(old);
  animateAlbum(old,[{opacity:1},{opacity:0,transform:'translateX('+(-dir*(compact?4:15))+'%) rotateY(18deg)'}],320).onfinish=()=>old.remove();
  animateAlbum(sleeve,[{opacity:0,transform:'translateX('+(dir*(compact?4:13))+'%)'},{opacity:1,transform:'none'}],420);
 }else{
  const linked=visibleRect(rect)&&target.width>0;
  if(linked){
   sourceSleeve=opener.querySelector('.sleeve');
   sourceSleeve.classList.add('in-reader')
  }
  animateAlbum(paper,[{opacity:0},{opacity:1}],time*.62);
  animateAlbum(albumCover,[
   {transform:linked?offsetAlbum(rect,target):'translateY(16px) scale(.97)',opacity:linked?1:0},
   {transform:'none',opacity:1}
  ],time*.78);
  animateAlbum(sleeve,[
   {transform:'none'},
   {transform:'perspective(2200px) rotateY(-57deg)',offset:.47},
   {transform:'none'}
  ],time*.75,time*.25,'cubic-bezier(.42,0,.3,1)');
 }
 sleeve.dataset.index=Object.keys(editions).indexOf(id);
 animateAlbum(reading,[{opacity:0,transform:'translate3d(-14px,10px,0)'},{opacity:1,transform:'none'}],old?300:time*.56,old?60:time*.44);
 for(const el of dialog.querySelectorAll('.pager,.close'))if(!old)animateAlbum(el,[{opacity:0},{opacity:1}],230,110)
}
function closeAlbum(){
 if(!dialog.open||returning)return;
 if(motion.matches||!dialog.animate){clearAlbum();dialog.close();return}
 const target=opener.querySelector('.sleeve');
 const dest=target.getBoundingClientRect(),current=albumCover.getBoundingClientRect();
 const opacity=getComputedStyle(paper).opacity;
 const text=dialog.querySelector('.reading'),textOpacity=getComputedStyle(text).opacity;
 const sleeve=albumCover.querySelector('.sleeve:not(.out)');
 const angle=getComputedStyle(sleeve).transform;
 clearAlbum();
 returning=true;dialog.classList.add('returning');
 const base=albumCover.getBoundingClientRect();
 const linked=visibleRect(dest)&&base.width>0;
 const duration=linked?480:300;
 if(linked){sourceSleeve=target;target.classList.add('in-reader')}
 for(const el of dialog.querySelectorAll('.pager,.close'))animateAlbum(el,[{opacity:1},{opacity:0}],140);
 animateAlbum(text,[{opacity:textOpacity},{opacity:0,transform:'translateY(10px)'}],180);
 animateAlbum(paper,[{opacity},{opacity:0}],duration*.8,duration*.2);
 animateAlbum(sleeve,[{transform:angle},{transform:'perspective(2200px) rotateY(-29deg)'},{transform:'none'}],duration*.68);
 const shown=visibleRect(current);
 const finish=animateAlbum(albumCover,[
  {transform:shown?offsetAlbum(current,base):'translateY('+(-base.top+72)+'px) scale(.84)',opacity:shown?1:0},
  {transform:linked?offsetAlbum(dest,base):'scale(.96)',opacity:linked?1:0}
 ],duration,0,'cubic-bezier(.45,0,.22,1)');
 finish.onfinish=()=>{if(returning){clearAlbum();dialog.close()}}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeAlbum()});
dialog.addEventListener('close',()=>{if(!dialog.open)clearAlbum()});
function settleAlbum(){
 if(!dialog.open)return;
 const close=returning;
 clearAlbum();if(close)dialog.close()
}
window.addEventListener('motionchange',settleAlbum);
window.addEventListener('layoutwidthchange',settleAlbum);
