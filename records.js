const editions={
ctf:['CyberQuest','Web security · CTF','#241634','#533a6d','#b55975','#fff4e8','Six nested paths trace a maze','rotate(-7deg)'],
compliance:['ComplianceIQ','Governance · AI','#d9f6e6','#9dd8d1','#faf4c8','#18434a','Overlapping loops form a woven seal','rotate(8deg)'],
autopsy:['Autopsy AD1','Digital forensics','#182441','#355478','#82accd','#e7faff','An open fingerprint in silver and ice blue','translateY(8%)'],
diffuse:['WinDiffuse','Linux · Quickshell','#f6cadb','#ccaeee','#90d7ed','#382a54','Iridescent waves ripple across a lilac sky','translateX(-9%)'],
smish:['SmishSentinel','NLP · Research','#19152d','#432869','#9760b1','#f7eaff','A butterfly drawn from intersecting signals','scale(.84)'],
metro:['Metro','Interface design','#ffd9be','#f8a991','#f4bcd3','#572639','Folded square petals in coral and rose','rotate(12deg)'],
shield:['ShieldScan','Browser security · Fork','#122e37','#125760','#59b6ac','#dcfff7','Nested shields in sea glass tones','translateY(-8%)'],
news:['Personalized News','Reading · AI','#fff1d2','#f7c59d','#ffdfde','#643d2c','Pages fanning out from a book spine','rotate(-10deg)'],
tank:['NewsDigest','Web · Next.js','#e0deff','#b7c9ff','#f9dbff','#292b62','An ellipse of paper folds into a single line','scale(1.12)'],
medic:['The Security Medic','Endpoint research','#201c25','#453345','#a8455e','#fff0ed','A rose pulse line loops into a heart','translateX(8%)']
};
function drawSleeve(id,element){
 const [name,kind,a,b,c,ink,desc,turn]=editions[id];
 const img=new Image();img.loading="lazy";img.alt=desc;img.src='covers/'+id+'.webp';
 element.className='project-art sleeve';element.style.setProperty('--type',ink);element.style.setProperty('--turn',turn);
 element.replaceChildren(img);for(const [cls,str] of [['sleeve-name',name],['sleeve-kind',kind],['sleeve-credit','VS　/　'+String(Object.keys(editions).indexOf(id)+1).padStart(2,'0')+'　　VINEET SHINDE']]){const el=document.createElement('span');el.className=cls;el.textContent=str;element.append(el)}
}
function ensureSleeve(item){
 const art=item.querySelector('.project-art');
 if(!art.classList.contains('sleeve'))drawSleeve(item.dataset.project,art)
}
document.querySelectorAll('.project-open').forEach(item=>{
 const art=item.querySelector('.project-art');
 const wrap=document.createElement('div');wrap.className='jacket';art.before(wrap);wrap.append(art);
 ensureSleeve(item)
})
