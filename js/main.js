(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const app=$('#app'),G=window.gsap;
const cats={
 identity:['Brand Identity','Logo systems, typography, colour and guidelines — from first mark to packaging and stationery.',['Logo systems','Typography systems','Colour palettes','Brand guidelines','Stationery','Packaging'],'We tested the mark at 16px and 16 metres, built the type and colour system around it, then mocked it onto real stationery and packaging before writing the guidelines.',['Logo suite & lockups','Brand guidelines (48pp)','Stationery set','Packaging system','Brand presentation']],
 graphic:['Graphic Design','Posters, campaigns, editorial layouts and experimental typography with a point of view.',['Advertising campaigns','Promotional posters','Editorial layouts','Digital graphics','Experimental type','Creative compositions'],'Thumbnail sketches became tight grids, then the grid was broken on purpose. Scale, crop and contrast were pushed until one image carried the whole idea.',['Poster series (A1)','Campaign key visuals','Editorial spreads','Digital banners','Print-ready files']],
 social:['Social & Campaign','Systems built for the feed: carousels, ads and multi-format campaigns that stay recognisable at thumbnail size.',['Instagram campaigns','LinkedIn creatives','Carousels','Digital advertisements','Multi-format systems'],'We designed one flexible template grid, stress-tested it across 1:1, 4:5, 9:16 and 1.91:1, then wrote motion rules so the system scaled without losing its voice.',['Carousel templates','Story & reel frames','LinkedIn ad set','Display ad sizes','Social style guide']],
 type:['Typography & Art Direction','Type explorations, font pairings, layout experiments and art direction concepts.',['Typography explorations','Font pairings','Layout experiments','Visual storytelling','Art direction concepts'],'Dozens of pairings were set at poster scale and body scale. The survivors were pushed through layout experiments until the voice felt inevitable.',['Specimen sheets','Pairing study','Layout experiments','Art direction deck','Mood & story boards']]};
const P=[
 {id:'halden',t:'Halden Coffee',cat:'identity',y:2026,k:'logo',c:['#efece6','#0c0c0c','#ff4b1f'],f:0,b:'A roastery moving from market stall to 12 cafés needed an identity that felt hand-made at scale.',i:'Hand-stamped burlap sacks, enamel mugs and the glow of a roasting drum.',d:'One bold sun-disc mark, heavy grotesk wordmark, matte stocks and a single blazing orange.'},
 {id:'noor',t:'Noor Atelier',cat:'identity',y:2026,k:'rings',c:['#0c0c0c','#efece6','#d7ff3a'],f:1,b:'A lighting studio wanted a brand that behaves like light: concentric, quiet, then suddenly electric.',i:'Lens flares, eclipse photography and 1970s Swiss lighting catalogues.',d:'Radiating ring system, acid-lime highlights on deep black, italic serif for warmth.'},
 {id:'kiln',t:'Kiln & Co.',cat:'identity',y:2025,k:'grid',c:['#e8e2d6','#1a1a1a','#2f4bff'],f:0,b:'A ceramics collective needed a modular identity that flexes across glaze lines and packaging.',i:'Test tiles, kiln shelves and cobalt glaze chemistry.',d:'Dot-matrix pattern that morphs per collection; cobalt on bone paper.'},
 {id:'loud',t:'Loud Matter',cat:'graphic',y:2026,k:'poster',w:'LOUD',c:['#ff4b1f','#0c0c0c','#efece6'],f:0,b:'A poster series for an underground sound festival: loud enough to be heard on paper.',i:'Protest posters, Polish cinema bills and speaker cones.',d:'Rotated mega-type, flat colour blocks and hard crops. No imagery but typography.'},
 {id:'field',t:'Field Notes Fest',cat:'graphic',y:2025,k:'stripes',c:['#efece6','#0c0c0c','#2f4bff'],f:1,b:'Campaign visuals for a travel-writing festival, bridging print, outdoor and digital.',i:'Survey maps, rail timetables and topographic contour lines.',d:'Angled stripe system that reads as both horizon and page rule.'},
 {id:'after',t:'After Hours',cat:'graphic',y:2024,k:'poster',w:'AFTER',c:['#0c0c0c','#d7ff3a','#ff4b1f'],f:0,b:'Promotional posters for a late-night design talk series.',i:'Neon signage, night-bus windows and risograph overprints.',d:'High-contrast black and lime with overprinted orange panels.'},
 {id:'pulse',t:'Pulse Weekly',cat:'social',y:2026,k:'social',w:'PULSE',c:['#0c0c0c','#efece6','#ff4b1f'],f:0,b:'A weekly newsletter needed a carousel system that people actually swipe to the end of.',i:'Film strips, ticker tape and comic panels.',d:'Three-tile continuous canvas where each slide hands off to the next.'},
 {id:'northbound',t:'Northbound',cat:'social',y:2025,k:'grid',c:['#2f4bff','#efece6','#d7ff3a'],f:1,b:'A multi-format launch for a rail-travel app across Instagram, LinkedIn and display.',i:'Departure boards, route diagrams and sunrise gradients.',d:'Dot-matrix motif animated across formats, with one consistent colour hierarchy.'},
 {id:'serif',t:'Serif Studies',cat:'type',y:2026,k:'type',c:['#efece6','#0c0c0c','#ff4b1f'],f:1,b:'A self-initiated exploration of how much personality a single italic can carry.',i:'Specimen books, signwriters’ lettering and Renaissance chancery hands.',d:'Oversized italic Aa, outlined and filled, in a deliberately offset overprint.'},
 {id:'signal',t:'Signal/Noise',cat:'type',y:2024,k:'rings',c:['#d7ff3a','#0c0c0c','#2f4bff'],f:0,b:'An art direction concept about attention: what stays clear when everything is shouting.',i:'Oscilloscope traces, radio static and sonar sweeps.',d:'Concentric signal rings with one clear voice amid noise.'}];
const byId=id=>P.find(p=>p.id===id);
function art(p,v=0){
 const[a,b,c]=v%2?[p.c[1],p.c[0],p.c[2]]:p.c;let s='',I=p.t[0];
 switch(p.k){
 case'logo':s=`<circle cx="200" cy="${205+v*8}" r="${95+v*12}" fill="${c}"/><text x="200" y="${275-v*4}" font-size="${210-v*20}" text-anchor="middle" font-weight="700" fill="${b}" letter-spacing="-10">${I}</text><text x="200" y="445" font-size="14" letter-spacing="9" text-anchor="middle" fill="${b}">${p.t.toUpperCase()}</text>`;break;
 case'poster':{const fs=Math.min(170,420/(p.w.length*.62));s=`<rect x="${30+v*30}" y="30" width="110" height="440" fill="${c}"/><circle cx="${300-v*30}" cy="${110+v*50}" r="44" fill="${b}"/><text transform="translate(${330-v*20} 470) rotate(-90)" font-size="${fs}" font-weight="700" fill="${b}" letter-spacing="-8">${p.w}</text>`;break}
 case'rings':for(let i=0;i<8;i++)s+=`<circle cx="${200+v*20}" cy="250" r="${18+i*29}" fill="${i%3==0?c:'none'}" stroke="${b}" stroke-width="${2+v*2}"/>`;break;
 case'stripes':for(let i=0;i<12;i++)s+=`<rect x="${-120+i*48}" y="-100" width="${i%4?18:30}" height="700" fill="${i%4?b:c}" transform="rotate(${25+v*12} 200 250)"/>`;break;
 case'grid':for(let x=0;x<10;x++)for(let y=0;y<12;y++)s+=`<circle cx="${40+x*35}" cy="${70+y*34}" r="${2+(Math.sin(x*.7+y*.5+v*1.3)*.5+.5)*14}" fill="${(x+y+v)%5==0?c:b}"/>`;break;
 case'type':s=`<text x="200" y="340" font-size="330" text-anchor="middle" fill="${c}" style="font-family:'Instrument Serif',serif;font-style:italic" transform="translate(${8+v*6} ${8})">Aa</text><text x="200" y="340" font-size="330" text-anchor="middle" fill="none" stroke="${b}" stroke-width="2" style="font-family:'Instrument Serif',serif;font-style:italic">Aa</text>`;break;
 case'social':[c,b,a===p.c[0]?p.c[1]:p.c[0]].forEach((f,i)=>{s+=`<rect x="${14+i*128}" y="${130+v*14}" width="120" height="120" fill="${f}" stroke="${b}"/><text x="${74+i*128}" y="${215+v*14}" font-size="70" font-weight="700" text-anchor="middle" fill="${i==1?a:b}">${p.w[i]}</text>`});s+=`<rect x="14" y="290" width="372" height="4" fill="${c}"/><text x="14" y="340" font-size="46" font-weight="700" fill="${b}" letter-spacing="-2">Swipe →</text>`;break}
 return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.t}: ${p.k} artwork"><rect width="400" height="500" fill="${a}"/>${s}<text x="22" y="36" font-size="10" letter-spacing="3" fill="${b}">${p.t.toUpperCase()} — ${p.y}</text></svg>`}
const card=p=>`<a class="card" href="#/case/${p.id}" data-h data-r data-cat="${p.cat}"><figure>${art(p)}</figure><div class="cap"><b>${p.t}</b><span>${cats[p.cat][0]} — ${p.y}</span></div></a>`;
const foot=`<footer><span>© 2026 Verso Studio</span><span><a href="mailto:hello@verso.studio">hello@verso.studio</a> · <a href="#/about">Contact</a></span></footer>`;
const mq=Array(8).fill('<span>Brand</span><span>✺</span><span>Graphic</span><span>✺</span><span>Campaign</span><span>✺</span><span>Type</span><span>✺</span>').join('');
const views={
 home:()=>`<section class="hero"><p class="eyebrow" data-r>Independent design studio — Brand · Graphic · Campaign · Type</p><h1 class="split">Form follows feeling.</h1><p class="lede serif" data-r>Identities, posters and campaigns that are hard to scroll past.</p></section>
 <section class="vis" data-h><div class="vis-in">${art(P[1])}</div><div class="mq"><div>${mq}</div></div></section>
 <section class="wrap" id="work"><div class="row"><h2 data-r>Selected<br><i class="serif">works</i></h2><div class="filters" data-r>${[['all','All'],...Object.entries(cats).map(([k,v])=>[k,v[0]])].map(([k,l],i)=>`<button data-f="${k}" class="${i?'':'on'}">${l}</button>`).join('')}</div></div><div class="grid" id="g">${P.map(card).join('')}</div></section>
 <section class="phil inv"><p class="serif" data-r>“Good design isn’t decoration. It’s the shortest distance between an idea and a feeling.”</p><span>— Creative philosophy</span></section>
 <section class="cta"><a href="#/about" class="big" data-h>Start a project <em>→</em></a></section>${foot}`,
 cat:k=>{const c=cats[k];return`<section class="head"><p class="eyebrow">Discipline</p><h1 class="split" style="font-size:clamp(46px,11vw,190px)">${c[0]}</h1><p data-r>${c[1]}</p><div style="margin-top:28px" data-r>${c[2].map(x=>`<span class="chip">${x}</span>`).join('')}</div></section>
 <section class="wrap"><div class="grid">${P.filter(p=>p.cat===k).map(card).join('')}</div></section><a class="nxt" href="#/about" data-h><span>Have a brief?</span><b>Let’s talk →</b></a>${foot}`},
 case:id=>{const p=byId(id)||P[0],c=cats[p.cat],n=P[(P.indexOf(p)+1)%P.length],hd=['Space Grotesk','Instrument Serif'],ff=['font-family:\'Space Grotesk\';font-weight:700','font-family:\'Instrument Serif\';font-style:italic'];
 const sec=(h,x)=>`<section class="sec" data-r><h3>${h}</h3><div>${x}</div></section>`;
 return`<section class="head"><p class="eyebrow">Case study — ${c[0]} — ${p.y}</p><h1 class="split" style="font-size:clamp(46px,11vw,190px)">${p.t}</h1></section>
 <div class="gal" style="padding-top:40px">${[0,1].map(v=>`<figure tabindex="0" data-h data-r>${art(p,v)}</figure>`).join('')}</div>
 ${sec('01 Creative brief',`<p class="big-p">${p.b}</p>`)}${sec('02 Design inspiration',`<p class="big-p">${p.i}</p>`)}${sec('03 Visual direction',`<p class="big-p">${p.d}</p>`)}
 ${sec('04 Typography',`<div class="fonts"><div><b style="${ff[p.f]}">Aa</b>${hd[p.f]}<br><small>Display / headlines</small></div><div><b style="${ff[1-p.f]}">Rg</b>${hd[1-p.f]}<br><small>Text / supporting</small></div></div>`)}
 ${sec('05 Colour system',`<div class="sw">${p.c.map((x,i)=>`<div style="background:${x};color:${i==1?p.c[0]:p.c[1]}">${['Ground','Ink','Accent'][i]}<br>${x}</div>`).join('')}</div>`)}
 ${sec('06 Design development',`<p class="big-p" style="font-size:clamp(18px,2vw,26px)">${c[3]}</p><div class="steps">${[1,2,3].map(v=>`<figure>${art(p,v+1)}</figure>`).join('')}</div>`)}
 ${sec('07 Final deliverables',`<ul class="list">${c[4].map(x=>`<li>${x}</li>`).join('')}</ul>`)}
 <div class="gal">${[2,3,0,1,2].map(v=>`<figure tabindex="0" data-h data-r>${art(p,v)}</figure>`).join('')}</div>
 <a class="nxt" href="#/case/${n.id}" data-h><span>Next project</span><b>${n.t} →</b></a>${foot}`},
 about:()=>`<section class="head"><p class="eyebrow">About &amp; contact</p><h1 class="split" style="font-size:clamp(46px,11vw,190px)">Hello, I’m Verso.</h1><p data-r>An independent designer and art director working with founders, cultural institutions and ambitious brands. I design identities, campaigns and typographic systems with a clear point of view.</p></section>
 <section class="sec" data-r style="margin-top:60px"><h3>Philosophy</h3><div><p class="big-p serif">Make it simple, then make it unmistakable.</p></div></section>
 <section class="sec" data-r><h3>Capabilities</h3><div>${Object.values(cats).map(c=>c[2]).flat().map(x=>`<span class="chip">${x}</span>`).join('')}</div></section>
 <section class="sec" data-r><h3>Software</h3><div>${['Figma','Illustrator','Photoshop','InDesign','After Effects','Blender','Procreate'].map(x=>`<span class="chip">${x}</span>`).join('')}</div></section>
 <section class="sec" data-r><h3>Resume &amp; links</h3><div class="links"><a href="resume.pdf" data-h>Download résumé</a><a href="https://www.behance.net" target="_blank" rel="noopener">Behance</a><a href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a></div></section>
 <section class="sec" data-r id="contact"><h3>Contact</h3><div><form id="cf" novalidate><label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label><label>Project type<select name="type"><option>Brand identity</option><option>Graphic design</option><option>Social &amp; campaign</option><option>Typography &amp; art direction</option></select></label><label>Message<textarea name="msg" required></textarea></label><button class="btn" data-h>Send message</button><p id="st" role="status"></p></form></div></section>${foot}`};
const titles={identity:'Brand Identity',graphic:'Graphic Design',social:'Social & Campaign',type:'Typography & Art Direction',about:'About & Contact'};
function render(){
 const[v,a]=(location.hash.slice(2)||'').split('/');let h,t='Independent Design Studio';
 if(cats[v]){h=views.cat(v);t=titles[v]}else if(v==='case'){h=views.case(a);t=(byId(a)||P[0]).t}else if(v==='about'){h=views.about();t=titles.about}else h=views.home();
 app.innerHTML=h;document.title=`Verso — ${t}`;window.scrollTo(0,0);
 $$('nav a').forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#/'+(v==='case'?(byId(a)||P[0]).cat:v)||(!v&&l.getAttribute('href')==='#/')));
 $$('.split').forEach(el=>{el.innerHTML=el.textContent.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="ch">${c}</span>`).join('')}</span>`).join(' ')});
 if(G)G.from('.ch',{yPercent:115,stagger:.025,duration:1.1,ease:'expo.out',delay:.1});
 $$('[data-r]').forEach(e=>io.observe(e));
 document.body.classList.remove('open');$('#burger').setAttribute('aria-expanded','false')}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
let first=true;
function go(){if(first||!G){first=false;render();return}
 G.timeline().fromTo('.curtain',{yPercent:100},{yPercent:0,duration:.55,ease:'power3.inOut'}).add(render).to('.curtain',{yPercent:-100,duration:.55,ease:'power3.inOut'},'+=.05')}
addEventListener('hashchange',go);go();
$('#burger').onclick=()=>{const o=document.body.classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
// filtering
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');
 if(f){$$('[data-f]').forEach(b=>b.classList.toggle('on',b===f));const k=f.dataset.f;
  $$('#g .card').forEach(c=>{c.hidden=k!=='all'&&c.dataset.cat!==k;c.classList.add('in')});
  if(G)G.from('#g .card:not([hidden])',{opacity:0,y:30,stagger:.06,duration:.7,ease:'power3.out'});return}
 const fig=e.target.closest('.gal figure');if(fig)openLb(fig)});
// lightbox
const lb=$('#lb');let gal=[],gi=0,tx=0;
function openLb(fig){gal=$$('.gal figure').map(f=>f.innerHTML);gi=$$('.gal figure').indexOf(fig);showLb()}
function showLb(){gi=(gi+gal.length)%gal.length;lb.innerHTML=`<button class="x" aria-label="Close">×</button><div class="img">${gal[gi]}</div><button class="pv" aria-label="Previous">←</button><button class="nx" aria-label="Next">→</button><span>${gi+1} / ${gal.length}</span>`;lb.classList.add('on');document.body.style.overflow='hidden'}
const closeLb=()=>{lb.classList.remove('on');document.body.style.overflow=''};
lb.addEventListener('click',e=>{if(e.target.closest('.x')||e.target===lb)closeLb();else if(e.target.closest('.pv')){gi--;showLb()}else if(e.target.closest('.nx')){gi++;showLb()}});
lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50){gi+=d<0?1:-1;showLb()}});
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.gal figure'))openLb(e.target);if(!lb.classList.contains('on'))return;
 if(e.key==='Escape')closeLb();if(e.key==='ArrowRight'){gi++;showLb()}if(e.key==='ArrowLeft'){gi--;showLb()}});
// contact form: validates, then opens the visitor's mail client (swap for Formspree/Netlify if you want server-side delivery — see README)
document.addEventListener('submit',e=>{if(e.target.id!=='cf')return;e.preventDefault();const f=e.target,st=$('#st'),d=Object.fromEntries(new FormData(f));
 if(!d.name.trim()||!/^\S+@\S+\.\S+$/.test(d.email)||!d.msg.trim()){st.textContent='Please add your name, a valid email and a message.';return}
 st.textContent='Thanks — opening your email app to send this.';
 location.href=`mailto:hello@verso.studio?subject=${encodeURIComponent(d.type+' enquiry from '+d.name)}&body=${encodeURIComponent(d.msg+'\n\n— '+d.name+' ('+d.email+')')}`;f.reset()});
// cursor + parallax
const cur=$('.cur');
if(matchMedia('(hover:hover)').matches){let mx=0,my=0;const qx=G?G.quickTo(cur,'x',{duration:.25}):null,qy=G?G.quickTo(cur,'y',{duration:.25}):null;
 addEventListener('mousemove',e=>{cur.style.opacity=1;if(qx){qx(e.clientX);qy(e.clientY)}else cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;cur.classList.toggle('h',!!e.target.closest('a,button,[data-h],[data-f]'))})}
addEventListener('scroll',()=>{const v=$('.vis-in');if(v)v.style.transform=`translateY(${(scrollY-v.parentElement.offsetTop)*.12}px)`},{passive:true});
})();
