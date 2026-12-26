const projects={"ctf": {"id": "ctf", "category": "security", "color": "pink", "visual": "terminal", "title": "CyberQuest CTF", "kind": "Team lead \u00b7 Educational project", "label": "CYBERSECURITY", "summary": "A six-level, hands-on web security challenge platform with CI/CD and container-based development.", "topics": ["Six progressive exercises for introductory web security", "Built for authorized, educational practice", "GitHub Actions automation and Docker support", "Led a five-person project team, as documented in the repository"], "stack": ["HTML", "CSS", "JavaScript", "Flask", "Docker", "GitHub Actions"], "repo": "https://github.com/SilentS13/6-level-beginner-CTF-with-CI-CD"}, "compliance": {"id": "compliance", "category": "security ai", "color": "lavender", "visual": "dashboard", "title": "ComplianceIQ AI", "kind": "Team member \u00b7 Hackathon project", "label": "AI / GRC", "summary": "AI-powered governance, risk and compliance software that turns security audits into actionable remediation plans.", "topics": ["Maps an ISO 27001 baseline audit to other compliance frameworks", "Uses Gemini to propose remediation tasks and draft policies", "Tracks evidence and the status of compliance gaps", "Generates executive PDF roadmaps"], "stack": ["React", "Vite", "Tailwind CSS", "Flask", "SQLite", "Gemini API"], "repo": "https://github.com/SilentS13/ComplianceIQ_Hackathon", "demo": "https://compliance-iq-hackathon.vercel.app/"}, "autopsy": {"id": "autopsy", "category": "security", "color": "blue", "visual": "forensic", "title": "Autopsy AD1 Universal Suite", "kind": "Public repository", "label": "DIGITAL FORENSICS", "summary": "A Python plugin extending Autopsy with support for AD1 forensic image files.", "topics": ["Extends the Autopsy digital forensics workflow", "Focuses on support for the AD1 evidence image format", "Published publicly as a Python repository"], "stack": ["Python", "Autopsy", "Digital forensics"], "repo": "https://github.com/SilentS13/Autopsy-AD1-Universal-Suite"}, "diffuse": {"id": "diffuse", "category": "systems design", "color": "peach", "visual": "wallpaper", "title": "WinDiffuse Linux", "kind": "Public repository", "label": "LINUX / DESIGN", "summary": "A Linux live-wallpaper port of Diffuse for Windows, built using Quickshell.", "topics": ["Brings a live-wallpaper concept to Linux", "Uses the Quickshell ecosystem", "QML is the primary language listed on GitHub"], "stack": ["QML", "Quickshell", "Linux"], "repo": "https://github.com/SilentS13/windiffuse-linux"}, "smish": {"id": "smish", "category": "security ai", "color": "lavender", "visual": "neural", "title": "SmishSentinel", "kind": "Research \u00b7 Paper submission", "label": "AI / SECURITY", "summary": "An explainable multi-stage approach to detecting SMS phishing using language models and security context.", "topics": ["Context-aware SMS phishing detection", "Uses natural language processing and RoBERTa", "Combines AI classification with security-aware analysis", "Research paper submitted to GIET 2027."], "stack": ["Python", "NLP", "RoBERTa"], "repo": "https://github.com/POTHAMM/SmishSentinel"}, "metro": {"id": "metro", "category": "design", "color": "pink", "visual": "metro", "title": "Metro Portfolio", "kind": "Personal site \u00b7 Previous design", "label": "WEB DESIGN", "summary": "My earlier Gemini-built portfolio, organized around the Metro design language and tile-based navigation.", "topics": ["A personal portfolio designed around Metro aesthetics", "Organizes projects, case studies, skills, about and contact", "Preserved as a separate version of my portfolio"], "stack": ["Web design", "Metro design language"], "repo": "https://silents13.github.io/", "repoLabel": "Visit Metro portfolio"}, "shield": {"id": "shield", "title": "ShieldScan", "kind": "Repository fork", "summary": "A Chrome extension that checks page and URL signals for signs of phishing.", "topics": ["The fork documents a browser-only version. The earlier hybrid design paired local checks with a FastAPI service for deeper analysis."], "stack": ["JavaScript", "Chrome API", "Manifest V3"], "repo": "https://github.com/SilentS13/ShieldScan-Test"}, "news": {"id": "news", "title": "Personalized News Summarizer", "kind": "Reading tools", "summary": "An AI reader that adapts summaries to a reader\u2019s interests and preferred level of detail.", "topics": ["Readers can adjust length and complexity, review extracted themes and return to saved articles through their reading history."], "stack": ["AI", "JavaScript", "HTML"], "repo": "https://github.com/SilentS13/personalized-news-summarizer"}, "tank": {"id": "tank", "title": "NewsDigest", "kind": "Web application", "summary": "A Next.js app that turns an article link into a short, copyable summary.", "topics": ["A single URL field keeps the workflow short. The result appears alongside a copy action so readers can move it directly into notes."], "stack": ["Next.js", "AI"], "repo": "https://github.com/SilentS13/tank"}, "medic": {"id": "medic", "title": "The Security Medic", "kind": "Research \u00b7 Jan\u2013Mar 2026", "summary": "A cross-platform study of endpoint security and the risks of USB input devices.", "topics": ["The project compared Windows, Linux and macOS. A technical report of over 20 pages documented the risks and recommendations for hardening endpoints."], "stack": ["Endpoint security", "Windows", "Linux", "macOS"], "repo": "https://silents13.github.io/", "repoLabel": "Visit Metro archive"}};
const filters=document.querySelectorAll('.filter');const cards=document.querySelectorAll('.project');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(f=>{f.classList.toggle('active',f===b);f.setAttribute('aria-pressed',String(f===b));});cards.forEach(c=>c.hidden=b.dataset.filter!=='all'&&!c.dataset.category.split(' ').includes(b.dataset.filter));}));
const dialog=document.querySelector('#details');let opener;
document.querySelectorAll('.project-open').forEach(b=>b.addEventListener('click',()=>{opener=b;const p=projects[b.dataset.project];document.querySelector('#detail-kind').textContent=p.kind.toUpperCase();document.querySelector('#detail-title').textContent=p.title;document.querySelector('#detail-summary').textContent=p.summary;document.querySelector('#detail-list').replaceChildren(...p.topics.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));document.querySelector('#detail-tags').replaceChildren(...p.stack.map(t=>{const span=document.createElement('span');span.textContent=t;return span;})); const links=document.querySelector('#detail-links');links.replaceChildren(); const addLink=(url,label)=>{const a=document.createElement('a');a.className='button primary';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;links.append(a);};addLink(p.repo,p.repoLabel||'View GitHub repository');if(p.demo)addLink(p.demo,'Open live demo');const study=document.getElementById('study-'+p.id);
document.querySelector('#question').textContent=study.querySelector('summary').textContent;
document.querySelector('#story').textContent=study.querySelector('p').textContent;
ensureSleeve(b);const sourceArt=b.querySelector('.project-art'),previous=document.querySelector('#cover .sleeve'),origin=sourceArt.getBoundingClientRect();
document.querySelector('#cover').replaceChildren(sourceArt.cloneNode(true));
if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
openAlbum(p.id,origin,previous);booklet(p);
const available=[...cards].filter(c=>!c.hidden);
const pos=available.indexOf(b.closest('.project'));
document.querySelector('#counter').textContent=(pos+1)+' / '+available.length;
for(const step of [-1,1]){
 const control=document.querySelector(step<0?'#previous':'#next');
 control.disabled=available.length<2;
 control.onclick=()=>{const next=available[(pos+step+available.length)%available.length];next.querySelector('button').click();
 }
}}));
document.querySelectorAll('.close,.close-bottom').forEach(b=>b.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{opener?.focus({preventScroll:true});if(opener&&opener.getBoundingClientRect().top>innerHeight)opener.scrollIntoView({block:'center',behavior:'instant'})});
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu';});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu';}));
const flower=document.querySelector('#flower'),ctx=flower.getContext('2d'),motion=window.motionPolicy;
const slot=document.querySelector('#flower-slot');
ctx.scale(1.8,1.8);
const ink=ctx.createLinearGradient(90,380,400,40);
['#bc537a','#ae529d','#7255af','#457bc1'].forEach((c,i)=>ink.addColorStop(i/3,c));
// Both renderers use the same stops and a radius in screen pixels.
let pearlTail=null;
const pearlRadius=76;
const pearlStops=[[0,'#ffcfaa'],[.22,'#ecadd0'],[.55,'#b4b5eb'],[.8,'#91cbe2'],[1,'#91cbe200']];
function pearl(x,y,size){
 const glow=ctx.createRadialGradient(x,y,0,x,y,pearlRadius/size);
 for(const [at,color] of pearlStops)glow.addColorStop(at,color);
 ctx.strokeStyle=glow;ctx.globalAlpha=.72;ctx.lineWidth*=1.38
}
const moon=ctx.createLinearGradient(40,310,440,70);
['#edbadc','#ddbbf7','#c3cbfb','#ddb7fc'].forEach((c,i)=>moon.addColorStop(i/3,c));
function bloomInk(){return document.documentElement.classList.contains('night')?moon:ink}
ctx.strokeStyle=ink;ctx.lineWidth=1.65;ctx.lineCap='round';
// Each specimen is one continuous cubic stroke. Keep the two thread
// tangents independent of the number of curves inside the flower.
const specimens=[
 {name:'Cosmos', groups:[2,2,2,2,2,2,2,2],
 stem:`88 260 120 385 216 335
 299 292 348 313 314 334
 271 361 177 356 204 429
 225 480 282 296 239 188`,
 crown:`214 239 130 264 131 223
 132 184 207 184 230 174
 190 177 79 166 95 122
 108 87 193 123 234 162
 196 120 116 68 163 48
 201 31 232 111 245 154
 235 114 221 32 264 32
 308 32 276 128 257 155
 290 105 348 37 374 75
 394 106 307 156 268 166
 316 146 418 134 407 181
 398 220 301 193 267 180
 315 205 357 249 321 265
 281 277 257 212 251 191
 263 169 258 152 244 161
 217 179 245 201 262 181`,
 out:'303 134 352 260 500 260'},
 {name:'Lily', groups:[2,2,2,2,2,2,3,2],
 stem:`99 260 119 359 228 317
 285 295 344 298 385 257
 344 338 215 327 184 437
 251 380 197 294 241 206`,
 crown:`184 255 175 204 138 251
 179 278 258 229 241 194
 180 223 124 148 64 195
 98 130 156 141 221 180
 174 149 186 89 122 61
 193 63 230 118 236 173
 237 129 255 94 236 32
 292 73 271 153 252 178
 313 117 385 87 431 133
 369 112 360 199 263 195
 317 197 334 258 394 222
 347 295 291 248 246 202
 261 190 305 127 328 102
 343 85 340 117 319 111
 293 104 292 69 300 63
 317 47 303 90 296 97
 272 116 258 180 254 192`,
 out:'280 188 392 260 500 260'},
 {name:'Wildflower',
 stem:`103 260 119 367 245 299
 335 252 367 257 338 291
 300 331 201 272 178 441
 246 358 130 281 171 164`,
 crown:`125 209 55 153 144 143
 86 108 134 54 165 132
 182 47 240 98 185 139
 264 117 233 193 184 154
 222 201 138 220 166 150
 188 218 189 299 216 326
 224 256 329 167 316 104
 287 147 228 68 301 90
 266 37 348 6 318 79
 372 11 390 104 333 94
 390 114 313 161 318 94
 300 193 249 272 237 332
 255 280 338 287 357 206
 307 222 313 161 350 193
 325 143 388 145 365 190
 403 139 433 204 379 201
 435 221 368 260 364 203`,
 out:'376 205 417 260 500 260'},
 {name:'Orchid',
 stem:`98 260 124 341 225 329
 342 315 263 287 218 356
 187 404 123 383 119 450
 203 424 98 142 245 171`,
 crown:`203 156 165 225 123 221
 39 214 34 62 142 84
 199 96 209 155 237 174
 194 128 204 77 251 35
 286 80 302 122 260 168
 288 150 343 43 403 96
 469 154 399 242 348 207
 301 175 296 153 262 180
 308 167 411 326 308 255
 285 239 281 199 265 204
 297 211 300 293 259 287
 242 284 244 268 226 281
 200 300 187 238 230 203
 202 218 153 306 136 263
 125 234 221 158 244 190
 266 221 261 244 238 223
 212 199 258 136 266 178`,
 out:'285 230 398 260 500 260'},
 {name:'Lotus',
 stem:`110 260 123 382 261 344
 353 319 416 349 380 357
 287 378 124 352 132 398
 140 440 272 385 249 285`,
 crown:`165 309 75 259 43 182
 110 191 202 185 248 279
 163 269 105 177 119 104
 204 127 246 186 252 274
 189 205 201 102 250 47
 302 108 312 210 248 274
 258 183 296 123 381 104
 398 173 338 269 252 279
 295 188 388 184 457 182
 419 264 337 304 253 284
 302 265 345 290 406 286
 369 321 293 320 250 283
 217 318 137 324 93 286
 160 289 188 265 247 284`,
 out:'314 302 405 260 500 260'},
 {name:'Tulip',
 stem:`122 260 152 355 246 369
 292 377 301 306 379 277
 308 333 373 400 237 448
 268 384 191 316 238 240`,
 crown:`144 231 205 129 151 72
 186 72 242 121 269 196
 267 115 326 104 359 51
 335 129 362 240 240 241
 297 209 245 123 204 103
 212 80 245 65 256 39
 271 64 277 95 276 131
 294 95 307 80 321 74
 286 147 314 227 239 245
 155 270 225 376 214 408
 157 332 185 279 94 227
 134 303 120 390 235 436
 246 375 213 313 249 249`,
 out:'300 221 377 260 500 260'},
 {name:'Rose',
 stem:`94 260 107 368 220 322
 314 284 301 355 388 309
 319 397 180 342 213 443
 277 383 230 297 244 258`,
 crown:`170 291 91 173 116 123
 166 146 208 93 257 119
 334 162 265 215 187 173
 113 131 190 35 261 60
 320 13 391 92 348 154
 313 210 190 200 177 130
 166 64 306 48 317 118
 327 180 206 183 205 126
 205 90 289 85 285 130
 282 159 229 151 239 127
 253 101 267 149 289 146
 321 141 338 91 397 119
 343 143 403 236 252 259
 186 267 140 205 150 160
 187 218 299 173 327 220
 303 250 266 252 234 245`,
 out:'317 220 378 260 500 260'},
 {name:'Dandelion',
 stem:`103 260 156 378 248 324
 301 294 336 300 326 322
 305 370 116 370 146 452
 211 446 170 244 237 173`,
 crown:seedHead(),out:'333 137 382 260 500 260'}
];
function seedHead(){
 // Each seed leaves and returns to the same small, open centre.
 const head=[];
 for(let i=0;i<18;i++){
  const a=(133+i*17.75)*Math.PI/180, r=114+12*Math.sin(i*5);
  const p=(d,s)=>[Math.round(246+d*Math.cos(a)-s*Math.sin(a)),Math.round(162+d*Math.sin(a)+s*Math.cos(a))];
  head.push(...p(40,-4),...p(95,2),...p(r,0),
   ...p(r+18,-15),...p(r+28,-7),...p(r+18,0),
   ...p(r+32,9),...p(r+13,13),...p(r,0),
   ...p(75,7),...p(41,0),...p(13,2))
 }
 return head.join(' ')
}
// Subdivide the longest Bézier in each drawing without changing its outline.
function specimenPath({stem,crown,out,groups}){
 const parse=s=>s.trim().split(/\s+/).map(Number);
 const base=[0,260,...parse(stem)],petals=parse(crown),segments=[];
 let point=base.slice(-2);
 for(let n=0;n<petals.length;n+=6){
  const curve=[...point,...petals.slice(n,n+6)];
  segments.push(curve);point=curve.slice(-2)
 }
 const mid=(a,b)=>(a+b)/2;
 const halve=c=>c.slice(2).map((v,i)=>mid(v,c[i]));
 const span=c=>Math.hypot(c[2]-c[0],c[3]-c[1])+Math.hypot(c[4]-c[2],c[5]-c[3])+Math.hypot(c[6]-c[4],c[7]-c[5]);
 function subdivide(segments,count){
 while(segments.length<count){
  const sizes=segments.map(span),index=sizes.indexOf(Math.max(...sizes)),c=segments[index];
  const d=halve(c),e=halve(d),f=halve(e);
  segments.splice(index,1,[...c.slice(0,2),...d.slice(0,2),...e.slice(0,2),...f],[...f,...e.slice(-2),...d.slice(-2),...c.slice(-2)])
 }
 return segments
 }
 const aligned=groups?groups.flatMap((size,i)=>subdivide(segments.splice(0,size),[8,10,10,10,10,10,7,7][i])):subdivide(segments,72);
 return [...base,...aligned.flatMap(s=>s.slice(2)),...parse(out)]
}
const strokes=specimens.map(specimenPath);
// Cache arc distances once. Stop on an exact cubic, even when the stem
// bends under the pointer, instead of dashing the full path every frame.
function arcTable(points,first,last){
 const lengths=[0];
 let x=points[first],y=points[first+1],sum=0;
 for(let j=first;j<last;j+=6){
  for(let k=1;k<=16;k++){
   const t=k/16,u=1-t;
   const sample=i=>u*u*u*points[i]+3*u*u*t*points[i+2]+3*u*t*t*points[i+4]+t*t*t*points[i+6];
   const a=sample(j),b=sample(j+1);
   sum+=Math.hypot(a-x,b-y);lengths.push(sum);x=a;y=b
  }
 }
 return lengths
}
function penAt(table,progress){
 const length=table.at(-1)*progress;
 let lo=0,hi=table.length-1;
 while(hi-lo>1){
  const mid=(hi+lo)>>1;
  if(table[mid]<length)lo=mid;else hi=mid
 }
 return (lo+(length-table[lo])/(table[hi]-table[lo]||1))/16
}
function partialCurve(point,j,t,path=ctx){
 const u=1-t;
 const a=i=>u*point(i)+t*point(i+2);
 const b=i=>u*a(i)+t*a(i+2);
 const x=u*b(j)+t*b(j+2),y=u*b(j+1)+t*b(j+3);
 path.bezierCurveTo(a(j),a(j+1),b(j),b(j+1),x,y);
 return {x,y}
}
const pairs=strokes.map((a,i)=>({a,b:strokes[(i+1)%strokes.length],arc:arcTable(a,24,a.length-8)}));
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
// Keep a checkpoint every eight cubics. Finish the moving tip exactly.
const prefixes=strokes.map(points=>{
 const checkpoints=[],path=new Path2D();
 path.moveTo(points[0],points[1]);
 for(let j=2;j<points.length-8;j+=6){
  path.bezierCurveTo(...points.slice(j,j+6));
  if((j-20)%48===0)checkpoints.push(new Path2D(path))
 }
 return checkpoints
});
let thin=false;
flower.style.willChange='transform';
function resizeBloom(width=slot.clientWidth){
 if(document.body.classList.contains("drawing")||width<=0)return;
 thin=width<320;
 const pixels=Math.min(1100,Math.ceil(width*Math.min(1.75,studio.density(width,width))));
 if(flower.width!==pixels||flower.height!==pixels)flower.width=flower.height=pixels;
 bloom(elapsed/1000)
}
new ResizeObserver(([e])=>resizeBloom(e.contentRect.width)).observe(slot);
// The blossom bends around its stem. Use the same clock as the redraw so
// touching a resting flower never restarts the six-second cycle.
const sway=(()=>{
 const axis=()=>({value:0,speed:0,goal:0});
 const x=axis(),y=axis(),press=axis();
 let pointer=null,active=false,sample=null,last=0;
 function wake(){
  if(active||motion.matches||!visible||dialog.open||document.body.classList.contains('drawing'))return;
  active=true;last=studio.now();studio.cancel(frame);frame=studio.request(draw)
 }
 function release(){
  pointer=null;sample=null;
  x.goal=y.goal=press.goal=0;
  if(x.value||y.value||press.value)wake()
 }
 function reset(){
  active=false;pointer=null;sample=null;
  for(const a of [x,y,press])Object.assign(a,axis())
 }
 function follow(e){
  if(!e.isPrimary||motion.matches||!visible||dialog.open||document.body.classList.contains('drawing'))return;
  if(e.type==='pointerdown'){
   if(e.button!==0)return;
   pointer=e.pointerId;press.goal=1;
   // A short tap can finish between frames. Keep its small impulse.
   press.speed=Math.max(press.speed,9)
  }else if(pointer!==e.pointerId&&(e.pointerType!=='mouse'||pointer!==null||e.buttons))return;
  sample=e;wake()
 }
 // Exact damped spring solution in seconds, with a slightly softer release.
 function advance(a,dt){
  const decay=pointer!==null?23:15,freq=11,d=a.value-a.goal;
  const fade=Math.exp(-decay*dt),c=Math.cos(freq*dt),s=Math.sin(freq*dt)/freq;
  a.value=a.goal+fade*(d*c+(a.speed+decay*d)*s);
  a.speed=fade*(a.speed*c-(decay*a.speed+(decay*decay+freq*freq)*d)*s);
  if(Math.abs(a.value-a.goal)<.005&&Math.abs(a.speed)<.07){
   a.value=a.goal;a.speed=0;return false
  }
  return true
 }
 function tick(now){
  if(!active)return false;
  if(sample){
   const r=slot.getBoundingClientRect();
   const unit=v=>Math.max(-1,Math.min(1,v));
   const range=sample.pointerType==='touch'?22:16;
   x.goal=range*unit(2*(sample.clientX-r.left)/r.width-1);
   y.goal=range*.72*unit(2*(sample.clientY-r.top)/r.height-1);
   sample=null
  }
  const dt=Math.max(0,(now-last)/1000);last=now;
  const horizontal=advance(x,dt),vertical=advance(y,dt),depth=advance(press,dt);
  active=horizontal||vertical||depth;
  return true
 }
 for(const name of ['pointerdown','pointermove'])slot.addEventListener(name,follow,{passive:true});
 for(const name of ['pointerleave','pointerup','pointercancel','lostpointercapture']){
  slot.addEventListener(name,e=>{if(e.isPrimary&&(pointer===null||e.pointerId===pointer))release()})
 }
 window.addEventListener('blur',release);
 window.addEventListener('scroll',release,{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});
 document.addEventListener('settle',reset);
 return {x,y,press,tick,reset,get active(){return active}}
})();
function traceBloom(seconds,tailPath){
 const phase=seconds/6;
 const i=Math.floor(phase)%pairs.length,{a,b}=pairs[i];
 const t=Math.max(0,(phase%1-.52)/.48);
 const next=t>=.42,stroke=next?b:a;
 const reveal=next?ease((t-.42)/.58):1-ease(t/.42);
 const mix=ease((t-.18)/.48);
 const jEnd=a.length-8;
 const dx=sway.x.value,dy=sway.y.value,depth=sway.press.value;
 const coord=j=>{
  let v=stroke[j];
  if(j<26||j>=jEnd+2)v=a[j]+(b[j]-a[j])*mix;
  else v+=(a[24+j%2]+(b[24+j%2]-a[24+j%2])*mix-stroke[24+j%2]);
  if(j===jEnd||j===jEnd+1){
   const base=24+j%2;
   v-= (stroke[j]-stroke[base])*(1-ease((reveal-.86)/.14))
  }
  if((dx||dy||depth)&&j>=4&&j<a.length-4){
   // Pin both ends and their tangents. The leaf moves less than the crown.
   const weight=j<24?ease((Math.floor(j/2)-1)/11):j>=a.length-6 ? .55 : 1;
   const shift=j%2?dy+depth*(8+(172-v)*.042):dx+depth*(250-v)*.042;
   return v+weight*shift
  }
  return v
 };
 const index=(i+Number(next))%pairs.length;
 const pen=t>0?penAt(pairs[index].arc,reveal):(jEnd-24)/6;
 const end=24+6*Math.floor(pen);
 // Reuse the original stem only when both endpoints are stationary.
 const fixed=!dx&&!dy&&!depth&&mix===Number(next);
 const block=fixed?Math.floor(pen/8):0;
 const path=fixed?new Path2D(prefixes[index][block]):ctx;
 if(!fixed){ctx.beginPath();ctx.moveTo(coord(0),coord(1))}
 for(let j=fixed?26+block*48:2;j<end;j+=6){
  path.bezierCurveTo(coord(j),coord(j+1),coord(j+2),coord(j+3),coord(j+4),coord(j+5))
 }
 if(end<jEnd)partialCurve(coord,end,pen%1,path);
 if(t>0)path.moveTo(coord(jEnd),coord(jEnd+1));
 const j=jEnd+2;
 path.bezierCurveTo(coord(j),coord(j+1),coord(j+2),coord(j+3),coord(j+4),coord(j+5));
 if(fixed)ctx.stroke(path);else ctx.stroke();
 if(tailPath){
  const j=a.length-8;
  tailPath.moveTo(coord(j),coord(j+1));
  tailPath.bezierCurveTo(coord(j+2),coord(j+3),coord(j+4),coord(j+5),coord(j+6),coord(j+7))
 }
}
function bloom(seconds){
 if(document.body.classList.contains("drawing"))return;
 const ratio=flower.width/500;ctx.setTransform(ratio,0,0,ratio,0,0);
 ctx.lineCap='round';ctx.strokeStyle=bloomInk();
 const label=document.querySelector("#botany"),n=Math.floor(seconds/6+.2784)%8,name=specimens[n].name;if(label.dataset.name!==name){label.dataset.name=name;label.textContent="0"+(n+1)+" / "+name+"　↻"}
 ctx.clearRect(0,0,500,500);ctx.lineWidth=thin?2.15:1.55;ctx.lineJoin='round';
 const tail=pearlTail?new Path2D():null;
 traceBloom(seconds,tail);
 if(tail){
  ctx.save();pearl(pearlTail.x,pearlTail.y,pearlTail.size);ctx.stroke(tail);ctx.restore()
 }
}
let fastBloom=false;
let frame,visible=false,start=0,elapsed=0;
document.addEventListener('settle',()=>{studio.cancel(frame);elapsed=0;fastBloom=false;autograph()});
document.addEventListener('resumeBloom',e=>{elapsed=e.detail;resizeBloom();sync()});
function draw(now){
 if(document.body.classList.contains("drawing")||motion.matches||dialog.open||!visible)return;
 const previous=elapsed;
 // Count the scheduled idle hold, but never skip petals after a stall.
 const hold=Math.max(0,3120-previous%6000);
 const delta=Math.max(0,now-start);
 elapsed+=Math.min(delta,hold+50)*(fastBloom?2:1);start=now;
 if(previous%6000>elapsed%6000)fastBloom=false;
 const phase=elapsed%6000;
 if(sway.tick(now)||phase>=3120||previous%6000>phase)bloom(elapsed/1000);
 // The path is static for the first 3.12 seconds of each cycle.
 frame=studio.request(draw,sway.active?0:Math.max(0,3120-phase))
}
function sync(){
 studio.cancel(frame);
 if(!motion.matches&&!dialog.open&&visible&&!document.body.classList.contains('drawing')){
  start=studio.now();frame=studio.request(draw)
 }else{
  sway.reset();bloom(elapsed/1000)
 }
}
bloom(0);new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(flower);motion.addEventListener('change',sync);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('#nav,#menu'))menu.click()});
const root=document.documentElement,theme=document.querySelector('#theme');
function updateTheme(){
 const night=root.classList.contains('night');
 theme.textContent=night?'☀':'☾';theme.setAttribute('aria-pressed',night);
 ctx.strokeStyle=night?'#ddb7fc':ink;
 bloom(elapsed/1000);
 document.querySelector('meta[name=theme-color]').content=night?'#15141e':'#fbf6fb'
}
theme.onclick=()=>{root.classList.toggle('night');updateTheme();try{localStorage.setItem('vineet-theme',root.classList.contains('night')?'night':'light')}catch{}};
updateTheme();
const sig=document.querySelector('#signature').getContext('2d');
const signInk=sig.createLinearGradient(0,0,148,96);signInk.addColorStop(0,'#cf799a');signInk.addColorStop(1,'#7986d8');sig.strokeStyle=signInk;sig.lineWidth=4;sig.lineCap='round';
const signature=new Path2D('M7 20 C33 -5 19 94 38 80 C61 63 67 6 88 12 C100 16 61 54 66 39 C72 20 134 0 136 23 C137 38 98 42 94 28 C87 8 159 61 117 77 C84 90 44 65 96 57 C116 54 135 63 142 68');
function sign(t){sig.clearRect(0,0,148,96);sig.setLineDash([Math.max(1,t*550),600]);sig.stroke(signature)}
let signatureFrame;function autograph(){studio.cancel(signatureFrame);const start=studio.now();function tick(n){let t=motion.matches?1:Math.max(0,Math.min(1,(n-start)/1650));sign(t);if(t<1)signatureFrame=studio.request(tick)}signatureFrame=studio.request(tick)}
if(!document.querySelector('#opening').open)autograph();
const wash=document.querySelector('#wash');
// A single document-space path runs from the flower's horizontal tangent
// through the margin, then follows the signature from right to left.
const ribbon=document.createElementNS('http://www.w3.org/2000/svg','svg');
ribbon.id='journey-line';ribbon.setAttribute('aria-hidden','true');
ribbon.innerHTML='<defs><linearGradient id="silk" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="390" spreadMethod="reflect"><stop stop-color="#547bc0"/><stop offset=".36" stop-color="#a378bc"/><stop offset=".74" stop-color="#d9829b"/><stop offset="1" stop-color="#79a7cf"/></linearGradient></defs><path fill="none" stroke="url(#silk)" stroke-linecap="round" stroke-linejoin="round"/>';
document.querySelector('#thread').replaceWith(ribbon);
const route=ribbon.querySelector('path');
const svgElement=name=>document.createElementNS(ribbon.namespaceURI,name);
const halo=svgElement('radialGradient');
halo.id='thread-pearl';halo.setAttribute('gradientUnits','userSpaceOnUse');
halo.setAttribute('r',pearlRadius);
for(const [offset,color] of pearlStops){
 const stop=svgElement('stop');stop.setAttribute('offset',offset);
 stop.setAttribute('stop-color',color.slice(0,7));
 if(offset===1)stop.setAttribute('stop-opacity',0);
 halo.append(stop)
}
ribbon.querySelector('defs').append(halo);
const glint=route.cloneNode(false);
glint.setAttribute('stroke','url(#thread-pearl)');
glint.setAttribute('opacity','.72');
ribbon.append(glint);
const signatureBox=document.querySelector('#finale');
let journey,release=-1,flowFrame,previousLength=-1;
function turn(box,width){
 const x=box.right,y=box.top+box.width*.52;
 const space=width-x;
 const margin=Math.max(10,Math.min(width<700?11:width<1020?16:32,space*.5));
 const dx=space-margin;
 return {x,y,dx,drop:Math.min(128,Math.max(42,dx*1.35)),margin}
}
function mapJourney(){
 if(!documentHeight)documentHeight=root.scrollHeight;
 const width=root.clientWidth,box=slot.getBoundingClientRect(),end=signatureBox.getBoundingClientRect();
 const {x,y,dx,drop,margin}=turn(box,width);
 const startY=y+scrollY,base=startY+drop;
 const sy=end.top+scrollY+end.width*42/800;
 const bend=sy-Math.min(120,Math.max(24,width-end.right));
 const edge=x+dx,amp=margin*.68;
 const left=Math.floor(Math.min(x,end.left,edge-amp))-3;
 const top=startY-3;
 const first=x-left,gutter=edge-left;
 const join='M'+first+' 3 c'+dx*.78+' 0 '+dx+' '+drop*.22+' '+dx+' '+drop;
 let path=join;
 // Each repeating cubic has the same length even when mirrored.
 const guide=document.createElementNS('http://www.w3.org/2000/svg','path');
 const measure=d=>{guide.setAttribute('d',d);return guide.getTotalLength()};
 const lengths=[[base,measure(join)]];
 const count=Math.max(1,Math.round((bend-base)/470));
 const span=(bend-base)/count;
 let unit;
 for(let i=0;i<count;i++){
  const a=amp*(i%2?-1:1);
  const loop=' c0 '+span*.25+' '+a*1.55+' '+span*.46+' '+a*.38+' '+span*.39+
    ' c'+(-a*1.65)+' '+(-span*.10)+' '+(-a*.38)+' '+span*.12+' '+(-a*.38)+' '+span*.61;
  unit??=measure('M0 0'+loop);
  path+=loop
 }
 lengths.push([bend,lengths[0][1]+count*unit]);
 const anchor=end.right-left;
 path+=' C'+gutter+' '+(sy-top-12)+' '+(anchor+(gutter-anchor)*.65)+' '+(sy-top)+' '+anchor+' '+(sy-top);
 lengths.push([sy,measure(path)]);
 const sign=[0,90,127,90,289,6,333,42,359,17,345,116,364,102,387,85,393,28,414,34,426,38,387,76,392,61,398,42,460,22,462,45,463,60,424,64,420,50,413,30,485,83,443,99,410,112,370,87,422,79,442,76,461,85,468,90,556,135,690,42,800,42];
 const k=end.width/800;
 for(let j=sign.length-4;j>=0;j-=6){
  path+=' C';
  for(let m=j;m>=j-4;m-=2)path+=(end.left-left+sign[m]*k)+' '+(end.top+scrollY-top+sign[m+1]*k)+' '
 }
 route.setAttribute('d',path);glint.setAttribute('d',path);
 const total=route.getTotalLength(),stroke=(box.width<320?2.15:1.55)*box.width/500;
 route.setAttribute('stroke-width',stroke);glint.setAttribute('stroke-width',stroke*1.38);
 ribbon.style.cssText='left:'+left+'px;top:'+top+'px;width:'+(width-left)+'px;height:'+(end.bottom+scrollY-top+3)+'px';
 journey={lengths,total,base,sy,first,size:box.width/500};previousLength=-1;
 drawJourney()
}
function drawJourney(){
 if(!journey)return;
 const {lengths,total,base,sy}=journey;
 const bottom=Math.max(1,documentHeight-innerHeight);
 const reach=Math.max(innerHeight*.84,base+28);
 const complete=Math.max(1,Math.min(bottom,Math.max(positions.at(-1)[1]-110,sy-innerHeight*.71)));
 const stop=Math.max(.5,complete-Math.min(300,innerHeight*.26));
 const tip=reach+(sy-reach)*Math.min(1,Math.max(scrollY,0)/stop);
 let length=lengths[0][1];
 for(let i=1;i<lengths.length;i++){
  const [y,l]=lengths[i],[prev,p]=lengths[i-1];
  if(tip>=y){length=l;continue}
  length=p+(l-p)*Math.max(0,(tip-prev)/(y-prev));break
 }
 if(scrollY>=stop)length+=(total-length)*ease((scrollY-stop)/(complete-stop));
 if(release>=0&&!motion.matches){
  const u=Math.min(1,Math.max(0,(studio.now()-release)/900));
  length=lengths[0][1]+(length-lengths[0][1])*(1-(1-u)**3);
  if(u===1)release=-1
 }
 if(motion.matches)length=total;
 glint.style.display=motion.matches?'none':'';
 if(Math.abs(previousLength-length)>.05){
  const hadTail=!!pearlTail;
  pearlTail=null;
  if(!motion.matches){
   const tip=route.getPointAtLength(length);
   // On narrow screens the light still reaches back onto the canvas.
   const {first,size}=journey;
   if(size>0&&Math.hypot(tip.x-first,tip.y-3)<pearlRadius){
    pearlTail={x:500+(tip.x-first)/size,y:260+(tip.y-3)/size,size}
   }
   halo.setAttribute('cx',tip.x);halo.setAttribute('cy',tip.y);
   const trail=Math.min(length,pearlRadius*1.5);
   glint.setAttribute('stroke-dasharray',trail+' '+(total+5));
   glint.setAttribute('stroke-dashoffset',trail-length)
  }
  if(hadTail||pearlTail)bloom(elapsed/1000);
  route.setAttribute('stroke-dasharray',length+' '+(total+5));previousLength=length
 }
}
function unfurl(){
 studio.cancel(flowFrame);drawJourney();
 if(release>=0&&!motion.matches)flowFrame=studio.request(unfurl)
}
document.addEventListener('resumeBloom',e=>{
 release=e.detail&&!motion.matches?studio.now():-1;
 mapJourney();unfurl()
});
motion.addEventListener('change',()=>{release=-1;previousLength=-1;drawJourney()});
const chapters=[...nav.querySelectorAll('a')].map(link=>[link,document.querySelector(link.hash)]);
let queued=false,activeChapter=null,positions=[],documentHeight=0;
function measureChapters(){
 positions=chapters.map(([link,section])=>[link,section.getBoundingClientRect().top+scrollY]);
 mapJourney();documentHeight=root.scrollHeight;scheduleArt()
}
const chapterObserver=new ResizeObserver(measureChapters);
for(const section of document.querySelectorAll('main>section,header,footer'))chapterObserver.observe(section);

function scrollArt(){
 queued=false;
 const h=innerHeight;
 let current=null;
 for(const [link,top] of positions)if(top<scrollY+h*.37)current=link;
 if(scrollY+h>=documentHeight-4)current=chapters.at(-1)[0];
 if(activeChapter!==current){
  activeChapter?.classList.remove('here');current?.classList.add('here');activeChapter=current
 }
 const progress=Math.min(1,Math.max(0,scrollY/Math.max(1,documentHeight-h)));
 document.querySelector("#progress").style.transform="scaleX("+progress+")";const colors=['#c6e6ff','#ffd7e3','#d4c7fa','#c7eced','#ffd8e2'];
 const loc=Math.max(0,Math.min(3.999,progress*4)),idx=Math.floor(loc);
 wash.style.backgroundColor='color-mix(in srgb,'+colors[idx]+' '+(100-(loc-idx)*100)+'%,'+colors[idx+1]+')';
 drawJourney()
}
function scheduleArt(){if(!queued){queued=true;studio.request(scrollArt)}}
addEventListener('scroll',scheduleArt,{passive:true});addEventListener('resize',measureChapters);measureChapters();
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();document.querySelector(e.key==='ArrowLeft'?'#previous':'#next').click()}
});
let touchStart;
dialog.addEventListener('touchstart',e=>{touchStart=e.touches.length===1?e.touches[0]:null},{passive:true});
dialog.addEventListener('touchend',e=>{
 if(!touchStart)return;
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY;
 if(Math.abs(dx)>75&&Math.abs(dx)>2*Math.abs(dy)&&!getSelection().toString())document.querySelector(dx<0?'#next':'#previous').click();
 touchStart=null
},{passive:true});

// Diagnostic only. Measure browser callbacks against a fixed 60 Hz budget.
if(new URLSearchParams(location.search).get('debug')==='1' && document.querySelector('#opening')){
 document.addEventListener('DOMContentLoaded',()=>{
  const opening=document.querySelector('#opening');
  if(!opening.open&&!location.hash&&!motion.matches)document.querySelector('#replay')?.click();
  const panel=document.createElement('div');
  panel.style.cssText='position:fixed;top:max(8px,env(safe-area-inset-top));left:8px;z-index:2147483647;background:#111324eb;color:#fff;padding:9px 12px;border-radius:10px;font:12px/1.5 monospace;white-space:pre;pointer-events:none;contain:layout paint;transform:translateZ(0);text-align:left;letter-spacing:0;text-transform:none';
  const totals={},budget=1000/60;
  let last,phase,stamp,count=0,span=0;
  function fps(n,ms){return ms?Math.round(n*1000/ms):'–'}
  function row(name){
   const s=totals[name];
   return name.padEnd(8)+(s?String(fps(s.n,s.ms)).padStart(3)+' fps  '+s.drops+' missed':'  –');
  }
  function sample(t){
   const host=opening.open?opening:document.body;
   if(panel.parentNode!==host)host.append(panel);
   const next=opening.open?(document.body.classList.contains('landing')?'Landing':'Intro'):
    visible&&!motion.matches&&!dialog.open&&elapsed%6000>=3120?'Flowers':'Page';
   if(last!==undefined&&t>last){
    const dt=t-last;
    for(const key of ['Average',phase]){
     const s=totals[key]??={n:0,ms:0,drops:0};
     s.n++;s.ms+=dt;s.drops+=Math.max(0,Math.round(dt/budget)-1);
    }
    count++;span+=dt;
   }
   if(!stamp||t-stamp>=500){
    panel.textContent=next+' · '+fps(count,span)+' FPS · '+(count?(span/count).toFixed(1):'–')+' ms\n'+
     ['Average','Intro','Landing','Flowers'].map(row).join('\n')+'\nEst. missed frames @ 60 Hz';
    stamp=t;span=count=0;
   }
   last=t;phase=next;requestAnimationFrame(sample);
  }
  document.addEventListener('visibilitychange',()=>{last=stamp=undefined;count=span=0});
  requestAnimationFrame(sample);
 });
}
