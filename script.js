'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

$('#year').textContent = new Date().getFullYear();
const menu = $('#main-nav');
const toggle = $('#menu-toggle');
toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
});
$$('.main-nav a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

const filters = $$('.filter');
const cards = $$('.project-card, .small-project');
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(button => {
    const isActive = button === filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  const category = filter.dataset.filter;
  cards.forEach(card => card.classList.toggle('hide-by-filter', category !== 'all' && card.dataset.category !== category));
  $('.more-projects').classList.toggle('hide-by-filter', !$$('.small-project').some(card => !card.classList.contains('hide-by-filter')));
}));

const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) {entry.target.classList.add('revealed'); observer.unobserve(entry.target);} });
}, {threshold:.08, rootMargin:'0px 0px -20px 0px'}) : null;
$$('[data-reveal]').forEach(el => observer ? observer.observe(el) : el.classList.add('revealed'));

const galleryNames = [
  'Street-level route', 'Elevated vehicle route', 'Low-clearance obstacle', 'Ramp approach',
  'Rooftop traversal', 'Slide and collectibles', 'Obstacle jump', 'Three-lane city run'
];
const projectData = {
  skate: {
    type: 'UNITY GAME DEVELOPMENT / CASE STUDY',
    title: 'Skate Run',
    lead: 'A 3D mobile endless runner exploring skateboard controls, three-lane traffic challenges and reward-driven city routes. The gameplay images show a work-in-progress prototype, not a published mobile release.',
    sections: [
      { title: 'Development status', body: 'In development. Rebuilding core movement, reconnecting gameplay systems, and validating mobile controls are the current goals. Android and iOS are targets; a validated release build or performance benchmark is not claimed.' },
      { title: 'Gameplay systems', items: [
        'Three-lane movement — lane positions exist; responsive transitions and swipe behavior need new-motor validation.',
        'Jump and slide mechanics — movement state, clearance, ground contact and collider behavior are part of the planned rebuild.',
        'Traffic and obstacles — traffic manager, obstacle manager and challenge patterns exist; integration checks remain.',
        'Rewards and progression — coin trails, collectibles, challenges and progression systems are present, with pacing still to validate.',
        'Elevated routes — ramps, rooftops and rideable surface structures exist; reliable transitions remain an integration goal.'
      ]},
      {title:'Technical direction',body:'Unity 6, C#, URP, Unity Input System, ScriptableObjects and physics queries. The movement redesign proposes an input reader, motor and state machine with clear ownership of movement and state transitions.'},
      {title:'Engineering challenges',items:['Precise lane changes without overshoot or jitter','Slide and jump collision geometry with overhead clearance checks','Predictable collisions with moving traffic','Fair obstacle spacing and consistent coin paths','Robust pause, resume and restart behavior']}
    ],
    gallery:true
  },
  campaign: {
    type:'FULL-STACK SAAS / INTERNSHIP PROJECT',
    title:'CampaignPilot AI',
    lead:'An AI-powered campaign management platform developed during a Web Development internship at Eight Minds Teknoloji ve Medya Ltd.',
    sections:[
      {title:'Problem & solution',body:'Campaign ideas become scattered across disconnected documents and tools. CampaignPilot combines brand profiles, guided campaign setup, reusable templates, generated content, campaign history and analytics into one workspace.'},
      {title:'Key features',items:['AI-generated captions, hashtags, CTAs, marketing angles, ideas and visual suggestions','Multi-step setup for target audiences, interests, objectives and content platforms','Campaign history, templates, preferences, authentication, analytics and responsive light/dark UI']},
      {title:'Technical architecture',body:'Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM, Auth.js / NextAuth, Zod, React Hook Form, Recharts, AI API integration, Git/GitHub and Vercel.'},
      {title:'What I learned',body:'Full-stack SaaS planning, typed form validation, database modeling, AI workflows, authentication, analytics, responsive interfaces and deployment.'}
    ],
    links:[['View live demo','https://ai-powered-social-media-campaign-as.vercel.app/'],['GitHub repository','https://github.com/ahmethaithem/AI-Powered-Social-Media-Campaign-Assistant']]
  },
  privacy: {
    type:'ANDROID / PRIVACY ENGINEERING',
    title:'PrivacyGuard',
    lead:'A native Android application developed during software development work or internship at Folsec. It analyzes installed apps and sensitive permissions, assigns risk levels and presents results through dashboards.',
    sections:[
      {title:'Problem & solution',body:'Android users may not know how sensitive granted permissions are or when an app changes its permission behavior. PrivacyGuard scans installed apps, categorizes permissions, scores risk and tracks permission-related changes.'},
      {title:'Key features',items:['Installed app analysis, search, sorting, and risk filters','Low / Medium / High / Critical privacy risk levels with app details','Logs, alarms, installation and update history, permission-change tracking, trusted app logic, report export logic']},
      {title:'Technical architecture',body:'Kotlin, Jetpack Compose, MVVM, Navigation Compose, Room, DataStore, WorkManager, Android PackageManager, Git and GitHub.'},
      {title:'What I learned',body:'Android architecture, Compose UI, permission analysis, privacy-focused product thinking, local persistence and background processing.'}
    ]
  },
  pet: {
    type:'UNITY / WORK IN PROGRESS',
    title:'Pet Rescue: Homebound',
    lead:'An in-development Unity mobile puzzle prototype combining Match-3 gameplay goals with a planned physics-based rescue sequence. Added to the new portfolio based on the current development work; it was not part of the original seven-project site.',
    sections:[
      {title:'Current prototype',items:['7×7 Match-3 board with swaps and match resolution','Objectives, move limit and retry flow implemented during the initial milestones','EditMode regression tests reported for the Match-3 and objective systems']},
      {title:'Planned direction',body:'Progress toward rescue interactions with clamps, falling rocks and a gate. The complete physics rescue sequence is not presented as a verified finished feature.'},
      {title:'Tech stack',body:'Unity 6.3 LTS, C#, Universal Render Pipeline, EditMode tests. Android and iOS are intended future targets.'},
      {title:'Visual disclaimer',body:'The colorful tiles on the project card are an abstract placeholder design, not an actual screenshot of the game.'}
    ]
  }
};

function safeText(text){return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}
const projectDialog = $('#project-dialog');
const imageDialog = $('#image-dialog');
let previousFocus = null;
function openProject(key){
  const p = projectData[key]; if(!p) return;
  previousFocus = document.activeElement;
  $('#dialog-type').textContent = p.type;
  let html = `<h2 id="dialog-title" class="dialog-title">${safeText(p.title)}</h2><p class="dialog-lead">${safeText(p.lead)}</p>`;
  for (const section of p.sections){
    html += `<section class="dialog-section"><h3>${safeText(section.title)}</h3>`;
    if(section.body) html += `<p>${safeText(section.body)}</p>`;
    if(section.items) html += '<ul>' + section.items.map(item=>`<li>${safeText(item)}</li>`).join('') + '</ul>';
    html+='</section>';
  }
  if(p.gallery){
    html += '<section class="dialog-section"><h3>Gameplay gallery · 8 development captures</h3><p>Click a screenshot to view it larger.</p><div class="dialog-gallery">';
    for(let i=0;i<8;i++) html += `<button class="gallery-thumb" data-image="${i}" aria-label="View ${safeText(galleryNames[i])}"><img loading="lazy" src="assets/skate-run/gameplay-${i+1}.jpg" alt="${safeText(galleryNames[i])}"><span>${safeText(galleryNames[i])}</span></button>`;
    html+='</div></section>';
  }
  if(p.links){html += '<div class="dialog-external">' + p.links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${safeText(label)} ↗</a>`).join('')+'</div>';}
  $('#dialog-content').innerHTML = html;
  projectDialog.showModal();
}
$$('[data-open]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.open)));
$('#dialog-close').addEventListener('click',()=>projectDialog.close());
projectDialog.addEventListener('click',(e)=>{if(e.target===projectDialog)projectDialog.close();});
projectDialog.addEventListener('close',()=>previousFocus?.focus());
$('#dialog-content').addEventListener('click',(e)=>{
  const button=e.target.closest('[data-image]'); if(!button)return;
  const index=Number(button.dataset.image);
  $('#image-view').src=`assets/skate-run/gameplay-${index+1}.jpg`;
  $('#image-view').alt=galleryNames[index];
  $('#image-caption').textContent=galleryNames[index];
  imageDialog.showModal();
});
$('#image-close').addEventListener('click',()=>imageDialog.close());
imageDialog.addEventListener('click',(e)=>{if(e.target===imageDialog)imageDialog.close();});
$('#copy-email').addEventListener('click',async()=>{
  const button=$('#copy-email');
  try {await navigator.clipboard.writeText('ahmethaithem@gmail.com');button.textContent='Copied! ✓';setTimeout(()=>{button.textContent='Copy email ⧉'},2000)}
  catch {window.location.href='mailto:ahmethaithem@gmail.com';}
});

// A lightweight, softly animated particle network — no libraries, supports reduced-motion.
(() => {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas=$('#stars');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const particles=[];let rafId=0;let w=0,h=0,dpr=1;let running=true;
  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(75,Math.max(25,Math.floor(w*h/21000)));
    particles.length=0;for(let i=0;i<count;i++) particles.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.35+.55});
  }
  function draw(){
    if(!running)return;ctx.clearRect(0,0,w,h);
    particles.forEach((a,i)=>{
      a.x+=a.vx;a.y+=a.vy;if(a.x<0)a.x=w;if(a.x>w)a.x=0;if(a.y<0)a.y=h;if(a.y>h)a.y=0;
      ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fillStyle='rgba(142,232,241,.40)';ctx.fill();
      for(let j=i+1;j<particles.length;j++){
        const b=particles[j];const dx=a.x-b.x,dy=a.y-b.y,dist2=dx*dx+dy*dy;
        if(dist2<125*125){ctx.strokeStyle=`rgba(112,183,225,${.065*(1-dist2/(125*125))})`;ctx.lineWidth=.75;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      }
    });rafId=requestAnimationFrame(draw);
  }
  resize();draw();
  let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,220);});
  document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running)draw();else cancelAnimationFrame(rafId);});
})();
