const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const link=(u,t,c='btn alt')=>u?`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
let saved;try{saved=localStorage.getItem('theme')}catch{}
const setTheme=t=>document.documentElement.dataset.theme=t;
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));

fetch('data/portfolio.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(render)
.catch(()=>$('#main').innerHTML='<section><h2>Content could not load</h2><p>Run this through a local server or GitHub Pages, and check data/portfolio.json.</p></section>');

function render(d){
 const sec=(id,title,body)=>`<section id="${id}"><h2>${title}</h2>${body}</section>`;
 const resume=c=>`<a class="btn ${c}" href="${esc(d.resume)}" download>Download Résumé</a>`;
 const social=()=>link(d.github,'GitHub')+link(d.linkedin,'LinkedIn')+`<a class="btn alt" href="mailto:${esc(d.email)}">Email</a>`;
 const list=a=>`<div class="time">${a.map(([h,p])=>`<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}</div>`;
 const c=d.capstone;
 const pages=['Home','About','Skills','Projects',...(c?['Capstone']:[]),'Contact'];
 $('#nav').innerHTML=`<div class="bar"><span class="logo">${esc(d.initials)}</span><button id="menu" class="btn alt" aria-expanded="false">Menu</button><nav>${pages.map(p=>`<a href="#${p.toLowerCase()}">${p}</a>`).join('')}</nav><button id="theme" class="btn alt" aria-label="Toggle theme">◐</button>${resume('res')}</div>`;
 $('#main').innerHTML=`<section id="home" class="hero"><img src="${esc(d.photo)}" alt="Portrait of ${esc(d.name)}"><div><h1>${esc(d.name)}</h1><div class="role" aria-label="${esc(d.role)}"></div><p>${esc(d.intro)}</p><div class="row"><a class="btn" href="#projects">View Projects</a>${resume('alt')}${social()}</div></div></section>
 <section class="strip">${d.highlights.map(h=>`<span class="card">✔ ${esc(h)}</span>`).join('')}</section>`
 +sec('projects','Featured projects',`<input id="q" placeholder="Search title, stack or keyword" aria-label="Search projects"><div class="row" id="filters">${['All',...new Set(d.projects.map(p=>p.domain))].map(x=>`<button class="btn alt" data-f="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="row"></div><div class="grid" id="cards"></div>`)
 +sec('about','About me',`<p>${esc(d.about)}</p>`)
 +sec('skills','Technical skills',`<div class="grid">${Object.entries(d.skills).map(([k,v])=>`<div class="card"><h3>${esc(k)}</h3>${v.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`).join('')}</div>`)
 +(c?sec('capstone',esc(c.name),`<div class="card">${['users','problem','architecture','deployment','evaluation','contribution','limitations'].filter(k=>c[k]).map(k=>`<h3>${k[0].toUpperCase()+k.slice(1)}</h3><p>${esc(c[k])}</p>`).join('')}<div class="row">${link(c.live,'Live')+link(c.repo,'GitHub')+link(c.video,'Demo video')}</div></div>`):'')
 +sec('training','Training journey',list(d.training))+sec('education','Education',list(d.education))
 +(d.certifications.length?sec('certifications','Certifications',list(d.certifications)):'')
 +(d.blog.length?sec('blog','Blog',d.blog.map(b=>link(b.url,esc(b.title))).join('')):'')
 +sec('contact','Contact',`<form id="form" class="card"><input name="name" placeholder="Your name" aria-label="Your name" required><input name="email" type="email" placeholder="Your email" aria-label="Your email" required><textarea name="message" rows="5" placeholder="Message" aria-label="Message" required></textarea><button class="btn">Send message</button><p role="status" id="status"></p></form>`)
 +`<section id="repos" hidden><h2>Latest on GitHub</h2><div class="grid"></div></section>`;
 $('#foot').innerHTML=`<div class="row">${social()}</div><p>© ${new Date().getFullYear()} ${esc(d.name)}. Last updated ${esc(d.updated)}.</p>`;

 let f='All';
 const draw=()=>{const q=$('#q').value.toLowerCase();
  $('#cards').innerHTML=d.projects.map((p,i)=>(f==='All'||p.domain===f)&&JSON.stringify(p).toLowerCase().includes(q)?`<article class="card">${p.image?`<img loading="lazy" src="${esc(p.image)}" alt="${esc(p.title)} screenshot">`:''}<span class="tag">${esc(p.domain)}</span><h3>${esc(p.title)}</h3><p>${esc(p.problem)} ${esc(p.solution)}</p>${p.stack.map(s=>`<span class="chip">${esc(s)}</span>`).join('')}<div class="row">${link(p.demo,'Live Demo','btn')+link(p.repo,'GitHub')}<button class="btn alt" data-p="${i}">Case Study</button></div></article>`:'').join('')||'<p>No projects match that search.</p>'};
 draw();$('#q').oninput=draw;
 $('#filters').onclick=e=>{if(e.target.dataset.f){f=e.target.dataset.f;draw()}};
 $('#cards').onclick=e=>{const p=d.projects[e.target.dataset.p];if(!p)return;
  $('#modal').innerHTML=`<h2>${esc(p.title)}</h2>${['problem','solution','evaluation','contribution','limitations'].filter(k=>p[k]).map(k=>`<h3>${k[0].toUpperCase()+k.slice(1)}</h3><p>${esc(p[k])}</p>`).join('')}<h3>Stack</h3><p>${esc(p.stack.join(', '))}</p><form method="dialog"><button class="btn">Close</button></form>`;
  $('#modal').showModal()};
 $('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
 $('nav').onclick=()=>$('nav').classList.remove('open');
 $('#theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch{}};
 $('#top').onclick=()=>scrollTo(0,0);
 $('#form').onsubmit=async e=>{e.preventDefault();const m=Object.fromEntries(new FormData(e.target));
  if(d.formspree){const r=await fetch(d.formspree,{method:'POST',headers:{Accept:'application/json'},body:new FormData(e.target)}).catch(()=>null);$('#status').textContent=r?.ok?'Message sent.':'Could not send. Please email me instead.'}
  else{location.href=`mailto:${d.email}?subject=${encodeURIComponent('Portfolio message from '+m.name)}&body=${encodeURIComponent(m.message+'\n\n'+m.email)}`;$('#status').textContent='Your email app should open with the message ready.'}};
 const el=$('.role');if(calm)el.textContent=d.role;else{let n=0;const t=setInterval(()=>{el.textContent=d.role.slice(0,++n);if(n>=d.role.length)clearInterval(t)},70)}
 const spy=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+x.target.id));}}),{rootMargin:'-40% 0px -55%'});
 const show=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){if(!calm)x.target.animate([{opacity:.3},{opacity:1}],500);show.unobserve(x.target)}}));
 document.querySelectorAll('main section').forEach(s=>{spy.observe(s);show.observe(s)});
 const user=d.github.split('/').pop();
 fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=4`).then(r=>r.ok?r.json():[]).then(a=>{if(!a.length)return;$('#repos').hidden=false;$('#repos .grid').innerHTML=a.map(r=>`<a class="card" href="${esc(r.html_url)}"><h3>${esc(r.name)}</h3>${esc(r.language||'')} ★ ${r.stargazers_count}</a>`).join('')}).catch(()=>{});
}
