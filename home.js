(() => {
'use strict';
const $=q=>document.querySelector(q);
const $$=q=>Array.from(document.querySelectorAll(q));
const gallery=$('lv-venture-gallery');
const {teams,steps,criteria,faq,contact,internalPanel}=window.LV_CONTENT;
const compact=matchMedia('(max-width:760px)');
const portrait=matchMedia('(max-width:760px), (max-width:1050px) and (max-aspect-ratio: 9/10)');
const icon=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const nav=$$('#menu a');
const burger=$('#burger');
function menu(open){
  if(open===document.body.classList.contains('menu-open'))return;
  document.body.classList.toggle('menu-open',open);
  burger.setAttribute('aria-expanded',String(open));
  burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  if(open)nav[0].focus({preventScroll:true});
}
burger.addEventListener('click',()=>menu(!document.body.classList.contains('menu-open')));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('focusin',e=>{
  if(!$('#masthead').contains(e.target))menu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('menu-open')){menu(false);burger.focus();}
});
matchMedia('(min-width:946px)').addEventListener('change',()=>menu(false));
const sections=nav.map(a=>$(a.hash));
let section=-1;
function showSection(){
  const y=$('#masthead').offsetHeight+innerHeight*.24;
  const i=scrollY+innerHeight>=document.documentElement.scrollHeight-4 ? nav.length-1 : Math.max(0,sections.reduce((a,s,i)=>s.getBoundingClientRect().top<=y?i:a,0));
  if(section===i)return;
  section=i;
  for(const a of nav)a.removeAttribute('aria-current');
  nav[i].setAttribute('aria-current','location');
}
showSection();
addEventListener('scroll',showSection,{passive:true});
addEventListener('resize',showSection);

// Draw the fine lines once per size, with a fixed seed. No per-frame canvas on the masthead.
const canvas=$('#strokes');
function engrave(){
  const c=canvas.getContext('2d');
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio||1);
  if(!c||!w||!h)return;
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);c.scale(d,d);
  const mobile=portrait.matches;
  const box=$('.sculpture').getBoundingClientRect(), full=canvas.getBoundingClientRect();
  const cx=box.x-full.x+box.width*.5,cy=box.y-full.y+box.height*.5;
  const tall=Math.min(box.height,box.width*1640/1840);
  const floor=cy+.398*tall,span=mobile?w*1.51:Math.min(w,1750);
  const origin=cx-span*.72;
  const ink=(x,y,rx,ry,color)=>{
    c.save();c.translate(x,y);c.scale(rx,ry);
    const grad=c.createRadialGradient(0,0,0,0,0,1);
    grad.addColorStop(0,color);grad.addColorStop(1,'rgba(236,201,133,0)');
    c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore();
  };
  let seed=2791;
  const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const curve=(t,u,f)=>{
    const a=1-t;
    const y=f===0?[-.09+.15*u,.19-.47*u,-.47+.65*u,-.025-.86*u]:[.025+.02*u,-.22+.13*u,.16-.2*u,-.61+.33*u];
    return {x:origin+span*(.26+.87*t),y:floor+tall*(a*a*a*y[0]+3*a*a*t*y[1]+3*a*t*t*y[2]+t*t*t*y[3])};
  };
  const line=(u,f,alpha,width)=>{
    const g=c.createLinearGradient(origin+span*.26,0,origin+span*1.08,0);
    for(const [x,k] of [[0,0],[.15,.05],[.33,.52],[.45,.95],[.63,.24],[.82,.98],[1,.3]]){
      g.addColorStop(x,'rgba(243,204,136,'+alpha*k+')');
    }
    c.strokeStyle=g;c.lineWidth=width;c.beginPath();
    for(let i=0;i<=120;i++){const {x,y}=curve(i/120,u,f);if(i===0)c.moveTo(x,y);else c.lineTo(x,y);}
    c.stroke();
  };
  c.globalCompositeOperation='lighter';
  ink(cx,floor,.46*span,tall*.078,'rgba(253,209,133,.075)');
  for(let f=0;f<2;f++) {
    const count=f===0?38:21;
    for(let i=0;i<count;i++){
      const t=i/(count-1);
      line(t,f,(f===0?.27:.17)*(.48+.52*Math.cos(t*4)**2),.55);
    }
    for(const a of f===0?[.18,.76,.98]:[.14,.82]){
      line(a,f,.42,.7);line(a,f,.034,4);
    }
    for(let i=0;i<(mobile?190:510);i++){
      const {x,y}=curve(rnd(),rnd(),f);
      const alpha=Math.min(1,Math.max(0,(x-origin)/span*3-1.16));
      const r=.18+rnd()**4*1.08,dy=(rnd()-.5)*tall*.084;
      c.fillStyle='rgba(255,216,150,'+(.45*rnd()*alpha)+')';
      c.beginPath();c.arc(x,y+dy,r,0,Math.PI*2);c.fill();
      if(r>1&&rnd()>.6)ink(x,y+dy,5,5,'rgba(242,195,111,'+(.14*alpha)+')');
    }
  }
  for(const [t,u,f] of [[.328,.76,0],[.72,.18,0],[.816,.98,0],[.791,.14,1],[.45,.82,1],[.292,.14,1]]){
    const {x,y}=curve(t,u,f);
    ink(x,y,12,1,'rgba(255,203,129,.74)');ink(x,y,1,7,'rgba(244,225,182,.68)');
    ink(x,y,9,9,'rgba(249,188,101,.20)');
  }
  for(let i=0;i<(mobile?200:600);i++){
    const x=cx+(rnd()-.5)*span*.77, y=cy+(rnd()-.5)*tall*1.08;
    const a=(.05+.38*rnd())*Math.max(0,1-Math.abs(x-cx)/span*2.65);
    c.fillStyle='rgba(251,218,167,'+a+')';
    c.beginPath();c.arc(x,y,.17+rnd()**4*1.08,0,Math.PI*2);c.fill();
  }
}
const layout=new ResizeObserver(engrave);
layout.observe(canvas);layout.observe($('.sculpture'));

// All links between gallery, projects and films use the PI's stable id, never the display name.
const detail=$('#detail'), contactBox=$('#contact');
const findTeam=id=>teams.find(t=>t.id===id);
function syncDialogs(){
  const external=detail.open||contactBox.open;
  document.body.classList.toggle('locked',external||gallery.player.open||gallery.directory.open);
  gallery.exposedDialog=external;
  gallery.wake();
}
for(const dialog of [detail,contactBox]){
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
  });
  dialog.addEventListener('close',syncDialogs);
}
const modalWatch=new MutationObserver(syncDialogs);
for(const d of [gallery.player,gallery.directory,detail,contactBox])modalWatch.observe(d,{attributes:true,attributeFilter:['open']});
for(const button of $$('[data-contact]'))button.addEventListener('click',()=>{
  $('#copied').textContent='';contactBox.showModal();syncDialogs();
});
$('#copy-mail').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(contact);$('#copied').textContent='Copied';}
  catch{const range=document.createRange();range.selectNodeContents($('.address'));
    const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
    $('#copied').textContent=document.execCommand('copy')?'Copied':'Email selected';}
});
const photo=t=>'<img loading="lazy" src="project-'+t.slug+'.webp" alt="">';
const eyebrow=t=>'<p class="category">'+t.year+' cohort <span></span> '+escape(t.category)+'</p>';
function filmButton(t,inside){
  const film=gallery.filmFor(t.id);
  if(!film)return '';
  return '<button class="'+(inside?'button':'text-link')+'" data-video="'+t.id+'">'+icon('play')+(inside?'Watch introduction · '+film.time:'Watch introduction')+'</button>';
}
function project(t){
  if(!t)return;
  const film=gallery.filmFor(t.id);
  const nameNote=film&&film.title!==t.name?'<p>Film title · <em>'+escape(film.title)+'</em></p>':'';
  const portrait=t.year===2026?'<img class="pi" alt="" src="portrait-'+t.id+'.jpg">':'';
  const value=t.amount?'<div class="grant-value"><span>Funding</span>HK$'+t.amount.toLocaleString('en-US')+'</div>':'';
  const byline='<div class="byline">'+portrait+'<div><span>Project lead</span>'+escape(t.pi)+'</div>'+value+'</div>';
  $('#detail-content').innerHTML='<div class="dossier-media">'+photo(t)+byline+'</div>'+
    '<div class="dialog-copy">'+eyebrow(t)+'<h2 id="detail-title">'+escape(t.name)+'</h2>'+
    '<p>'+escape(t.summary)+' '+escape(t.description)+'</p>'+nameNote+
    '<div class="related">'+filmButton(t,true)+'<a class="text-link" target="_blank" rel="noopener" href="'+escape(t.url)+'">Official project page '+icon('ne')+'</a></div></div>';
  detail.showModal();detail.scrollTop=0;syncDialogs();
}
gallery.addEventListener('lv-project',e=>project(findTeam(e.detail.id)));
document.addEventListener('click',e=>{
  const play=e.target.closest('[data-video]'), info=e.target.closest('[data-project]');
  if(play){detail.close();syncDialogs();gallery.playById(play.dataset.video);}
  if(info)project(findTeam(info.dataset.project));
});
let year=2026,page=0,current,hover;
const pageSize=5;
const entries=$('#entries'),feature=$('#feature'),search=$('#search');
function select(t){
  clearTimeout(hover);
  current=t;
  for(const row of $$('.entry'))row.setAttribute('aria-pressed',String(row.dataset.id===t?.id));
  if(!t){feature.replaceChildren();return;}
  feature.innerHTML='<button class="photo" data-project="'+t.id+'" aria-label="View '+escape(t.name)+'">'+photo(t)+'</button>'+
    eyebrow(t)+'<h3>'+escape(t.name)+'</h3><p>'+escape(t.summary)+'</p><div class="related">'+
    '<button class="text-link" data-project="'+t.id+'">View project '+icon('ne')+'</button>'+filmButton(t,false)+'</div>';
}
function placeControls(){
  const pager=$('.pagination');
  if(compact.matches){$('.browse').append(pager);}
  else $('.browse-tools').append(pager);
}
placeControls();compact.addEventListener('change',placeControls);
function list(){
  const q=search.value.toLowerCase().trim().split(/\s+/);
  const pool=teams.filter(t=>t.year===year);
  const filtered=pool.filter(t=>q.every(term=>[t.name,t.pi,t.category,gallery.filmFor(t.id)?.title].join(' ').toLowerCase().includes(term)));
  const start=page*pageSize, slice=filtered.slice(start,start+pageSize);
  clearTimeout(hover);
  entries.replaceChildren();
  for(const t of slice){
    const row=document.createElement('button');
    row.className='entry';row.dataset.id=t.id;
    row.innerHTML='<span class="num">'+String(pool.indexOf(t)+1).padStart(2,'0')+'</span><span><b>'+escape(t.name)+'</b><small>'+escape(t.pi)+'</small></span>'+icon('ne');
    row.setAttribute('aria-label','View '+t.name+' by '+t.pi);
    row.addEventListener('click',()=>{select(t);project(t);});
    row.addEventListener('pointerenter',e=>{
      if(compact.matches||e.pointerType!=='mouse'||t===current)return;
      const preview=new Image();
      preview.src='project-'+t.slug+'.webp';
      hover=setTimeout(()=>select(t),100);
    });
    row.addEventListener('pointerleave',()=>clearTimeout(hover));
    row.addEventListener('focus',()=>{if(!compact.matches&&t!==current)select(t);});
    entries.append(row);
  }
  if(!slice.length)entries.innerHTML='<p>No matches in '+year+'. <button class="text-link" id="clear">Clear search</button></p>';
  $('#prev').disabled=page===0;
  $('#next').disabled=start+pageSize>=filtered.length;
  $('#count').textContent=(slice.length?(start+1)+'–'+(start+slice.length)+' of ':'')+filtered.length;
  const unit=filtered.length===1?' project':' projects';
  $('#count').setAttribute('aria-label',$('#count').textContent+unit);
  $('#count').dataset.unit=unit;
  select(slice[0]);
}
for(const btn of $$('[data-year]'))btn.addEventListener('click',()=>{
  year=Number(btn.dataset.year);
  for(const b of $$('[data-year]'))b.setAttribute('aria-pressed',String(btn===b));
  page=0;search.value='';list();
});
search.addEventListener('input',()=>{page=0;list()});
entries.addEventListener('click',e=>{if(e.target.id==='clear'){search.value='';list();search.focus()}});
$('#prev').addEventListener('click',()=>{page--;list()});
$('#next').addEventListener('click',()=>{page++;list()});
list();
$('#steps').innerHTML=steps.map(s=>'<li><strong>'+escape(s.title)+'</strong>'+escape(s.description)+'</li>').join('');
$('#criteria').innerHTML=criteria.map(s=>'<div class="criterion"><span>'+escape(s.name)+'</span><strong>'+s.weight+'%</strong></div>').join('');
$('#panel').innerHTML='<p>The 2026 internal panel includes '+escape(internalPanel)+'.</p><p>External experts from industry and investment also assess the proposals.</p>';
$('#questions').innerHTML=faq.map(({q,a})=>'<details><summary>'+escape(q)+'</summary><p class="panel">'+escape(a)+'</p></details>').join('');
})();
