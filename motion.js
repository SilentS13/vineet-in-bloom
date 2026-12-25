function openAlbum(id,rect,old){
 const cover=document.querySelector('#cover'),sleeve=cover.querySelector('.sleeve'),target=sleeve.getBoundingClientRect();
 dialog.style.setProperty('--tint',editions[id][4]);
 if(motion.matches)return;
 const options={duration:670,easing:'cubic-bezier(.2,.76,.22,1)'};
 const start=old?editions[id][7]+' translateX(20%)': 'translate('+(rect.left+rect.width/2-target.left-target.width/2)+'px,'+(rect.top+rect.height/2-target.top-target.height/2)+'px) scale('+rect.width/target.width+')';
 if(old){old.classList.add('out');cover.append(old);old.animate([{opacity:1},{transform:'translateX(-20%) rotateY(20deg)',opacity:0}],{...options,fill:'forwards',duration:400}).onfinish=()=>old.remove()}
 sleeve.animate([{transform:start,opacity:old?0:1},{transform:'none',opacity:1}],options);
 if(!old)sleeve.animate([{transform:"none"},{transform:editions[id][7],offset:.27},{transform:"none"}],{duration:670,composite:"add",easing:"ease-in-out"});
 dialog.querySelector('.reading').animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{...options,delay:110,fill:'backwards'})
}
