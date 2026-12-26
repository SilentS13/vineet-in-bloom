// The jacket travels as a unit. Only the front board pivots on the spine.
const albumCover=dialog.querySelector('#cover');
const paper=document.createElement('div');
paper.className='album-paper';
dialog.prepend(paper);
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
 if(motion.matches||!sleeve.animate)return;
 const target=albumCover.getBoundingClientRect();
 const compact=innerWidth<=760;
 const time=compact?620:740;
 const reading=dialog.querySelector('.reading');
 if(old){
  const dir=Object.keys(editions).indexOf(id)>=Number(old.dataset.index)?1:-1;
  old.classList.add('out');albumCover.append(old);
  animateAlbum(old,[{opacity:1},{opacity:0,transform:'translateX('+(-dir*15)+'%) rotateY(18deg)'}],320).onfinish=()=>old.remove();
  animateAlbum(sleeve,[{opacity:0,transform:'translateX('+(dir*13)+'%)'},{opacity:1,transform:'none'}],420);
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
window.addEventListener('resize',settleAlbum);
