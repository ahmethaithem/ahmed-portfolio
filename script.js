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
  tappy: {
    type:'SAAS / WEB DEVELOPMENT',
    title:'Tappy',
    lead:'A digital loyalty platform that helps businesses increase customer retention through digital loyalty cards, stamps, points, and rewards.',
    sections:[
      {title:'Technologies',items:['Next.js','Prisma','Google Wallet API']}
    ],
    links:[['Live Demo','https://ahmethaithem.github.io/Tappy-Demo/']]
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
    type: 'UNITY · 3D MOBILE PUZZLE GAME / PLAYABLE BETA',
    title: 'Pet Rescue: Homebound',
    lead: 'Pet Rescue: Homebound is a 3D mobile puzzle game where players match colorful tiles to redirect falling rocks and rescue a fox from a dangerous avalanche.',
    sections: [
      {title: 'Technical implementation', items: [
        'Physics-driven gameplay — dynamic rock avalanches, gravity, collisions, barricade interactions and rescue conditions.',
        'Match-3 engine — tile swapping, match detection, cascades, weighted refills, obstacles and deadlock recovery.',
        'Campaign architecture — reusable gameplay systems, configurable levels, progressive difficulty, sequential unlocking and two interactive World Maps.',
        'Progression and economy — persistent player data, five hearts, coins, stars, milestone treasure chests, daily rewards and booster inventory.',
        'Boosters — TNT affects up to six puzzle cells; horizontal-only Rockets interact with the Match-3 and physics systems.',
        'Character animation — fox introduction, barricade interaction, victory celebration and running-home sequences.',
        'Mobile UI — responsive portrait layouts, touch controls, pause menus, settings, map navigation and visual feedback.',
        'Performance and QA — object pooling, reusable systems, optimization, automated gameplay verification, Android build validation and regression testing.',
        'Rewarded advertising — optional integration in a test configuration; production advertisements are disabled.'
      ]}
    ],
    technologies: ['Unity 6.3 LTS', 'C#', 'Universal Render Pipeline (URP)', 'Unity Physics', 'Match-3 Algorithms', 'Object Pooling', 'PlayerPrefs', 'IL2CPP', 'Android SDK', 'Automated Testing'],
    screenshots: [
      ['garden-world', 'Garden World Map'],
      ['level-01-board', 'Level 1 · 6 × 8 puzzle board'],
      ['rock-avalanche', 'Dynamic rock avalanche'],
      ['fox-rescue', 'Fox rescue · 200 rocks safe'],
      ['cave-world', 'Cave World Map'],
      ['level-05-gameplay', 'Level 5 · puzzle and physics']
    ],
    apk: 'https://github.com/ahmethaithem/ahmed-portfolio/releases/download/pet-rescue-v0.1-beta/PetRescue_Beta_v0.1.apk'
  }
};

function safeText(text){return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');}
const projectDialog = $('#project-dialog');
const imageDialog = $('#image-dialog');
let previousFocus = null;
let activeGallery = [];
let imageIndex = 0;

function petMedia(project) {
  const screenshots = project.screenshots.map(([file, caption], index) =>
    `<button class="gallery-thumb" data-image="${index}" aria-label="View ${safeText(caption)}"><img loading="lazy" src="assets/pet-rescue/${file}.webp" alt="${safeText(caption)}"><span>${safeText(caption)}</span></button>`).join('');
  const statistics = [['15', 'playable levels'], ['2', 'interactive worlds'], ['200', 'rocks per level'], ['6 × 8', 'puzzle board'], ['2', 'booster types'], ['Android', 'Beta']];
  return `<div class="pet-download"><a class="btn btn-primary" href="${project.apk}">Download Android APK</a>
    <p>Android Beta · v0.1.0-beta · 47.78 MB · ARM64 · Android 7.1+</p>
    <p>Android beta build for testing. Installation may require allowing apps from this source in Android settings.</p></div>
    <p class="dialog-lead">The game combines traditional Match-3 mechanics with dynamic physics, animated rescue sequences, progressive difficulty, and a persistent reward system.</p>
    <p class="dialog-lead">Built with Unity and C#, the project focuses on responsive mobile gameplay, reusable game systems, performance optimization, and automated verification.</p>
    <section class="dialog-section"><h3>Gameplay</h3><video class="pet-video" controls playsinline preload="none" poster="assets/pet-rescue/level-01-board.webp" width="392" height="850" aria-label="Pet Rescue Homebound gameplay"><source src="assets/pet-rescue/gameplay.mp4" type="video/mp4">Your browser can <a href="assets/pet-rescue/gameplay.mp4">download the gameplay video</a>.</video></section>
    <section class="dialog-section"><h3>In-game screenshots</h3><p>Select an image to enlarge. Use the arrow keys or swipe to browse.</p><div class="dialog-gallery pet-gallery">${screenshots}</div></section>
    <section class="dialog-section"><h3>Inside the beta</h3><dl class="pet-stats">${statistics.map(([value,label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><p>15 playable levels. Levels 16–20 are reserved for future content.</p></section>`;
}
function openProject(key){
  const p = projectData[key]; if(!p) return;
  previousFocus = document.activeElement;
  activeGallery = p.screenshots
    ? p.screenshots.map(([file, caption]) => ({src: `assets/pet-rescue/${file}.webp`, caption}))
    : galleryNames.map((caption, index) => ({src: `assets/skate-run/gameplay-${index+1}.jpg`, caption}));
  $('#dialog-type').textContent = p.type;
  let html = `<h2 id="dialog-title" class="dialog-title">${safeText(p.title)}</h2><p class="dialog-lead">${safeText(p.lead)}</p>`;
  if (key === 'pet') {
    html = '<img class="pet-detail-cover" src="assets/pet-rescue/cover.webp" alt="Pet Rescue Homebound cover" width="1672" height="941">' + html + petMedia(p);
  }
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
  if (p.technologies) html += '<section class="dialog-section"><h3>Technologies</h3><div class="tag-list">' + p.technologies.map(name => `<span>${safeText(name)}</span>`).join('') + '</div></section>';
  if(p.links){html += '<div class="dialog-external">' + p.links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${safeText(label)} ↗</a>`).join('')+'</div>';}
  $('#dialog-content').innerHTML = html;
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
  if (key === 'pet') history.replaceState(null, '', '#pet-rescue');
}
$$('[data-open]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.open)));
function clearProjectHash() {
  if (location.hash === '#pet-rescue') history.replaceState(null, '', '#work');
}
function closeProject() {
  clearProjectHash();
  projectDialog.close();
}
$('#dialog-close').addEventListener('click', closeProject);
projectDialog.addEventListener('cancel', clearProjectHash);
projectDialog.addEventListener('click',(e)=>{if(e.target===projectDialog)closeProject();});
projectDialog.addEventListener('close', () => {
  if (projectDialog.open) return;
  $('#dialog-content video')?.pause();
  previousFocus?.focus();
});
function openPetFromHash() {
  if (location.hash === '#pet-rescue' && !projectDialog.open) openProject('pet');
}
window.addEventListener('hashchange', openPetFromHash);
openPetFromHash();
$('#dialog-content').addEventListener('click',(e)=>{
  const button=e.target.closest('[data-image]'); if(!button)return;
  showGalleryImage(Number(button.dataset.image));
  imageDialog.showModal();
});
function showGalleryImage(index) {
  imageIndex = (index + activeGallery.length) % activeGallery.length;
  const item = activeGallery[imageIndex];
  $('#image-view').src = item.src;
  $('#image-view').alt = item.caption;
  $('#image-caption').textContent = `${imageIndex + 1} / ${activeGallery.length} · ${item.caption}`;
}
const imageControls = document.createElement('div');
imageControls.className = 'image-controls';
imageControls.innerHTML = '<button type="button" id="image-prev" aria-label="Previous screenshot">Previous</button><button type="button" id="image-fullscreen">Fullscreen</button><button type="button" id="image-next" aria-label="Next screenshot">Next</button>';
imageDialog.append(imageControls);
$('#image-prev').addEventListener('click', () => showGalleryImage(imageIndex - 1));
$('#image-next').addEventListener('click', () => showGalleryImage(imageIndex + 1));
$('#image-fullscreen').hidden = !document.fullscreenEnabled;
$('#image-fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await imageDialog.requestFullscreen();
  } catch { /* The dialog continues to provide an enlarged image. */ }
});
imageDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryImage(imageIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStartX = 0;
let touchStartY = 0;
imageDialog.addEventListener('touchstart', event => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, {passive: true});
imageDialog.addEventListener('touchend', event => {
  const dx = event.changedTouches[0].clientX - touchStartX;
  const dy = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showGalleryImage(imageIndex + (dx < 0 ? 1 : -1));
}, {passive: true});
imageDialog.addEventListener('close', () => {
  if (document.fullscreenElement === imageDialog) document.exitFullscreen().catch(() => {});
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
