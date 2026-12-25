/* Leaping Venture • 2026 researcher gallery. No external runtime. */
(() => {
  'use strict';
  if (customElements.get('lv-venture-gallery')) return;
  const base = new URL('.', document.currentScript.src);
  const asset = file => new URL(file, base).href;

  // A null film means this is a real PI portrait, with no playable introduction yet.
  // Give a row a duration in seconds ONLY after adding its approved <id>.mp4.
  const roster = [
    ['jing-li',         'Amelia Jing Li',    'AI-Care Go',           56.92],
    ['jason-zhang',     'Jason Chen Zhang',  'SightRead Assist',      62.88],
    ['wenqi-fan',       'Wenqi Fan',         'GlassGuard',            null],
    ['yining-di',       'Yining Di',         'Surgical Intelligence',51.36],
    ['yan-liu',         'Fiona Yan Liu',     'NEURESI',               null],
    ['zackary-sin',     'Zackary Sin',       'Digital Nanny',         69.60],
    ['allen-au',        'Allen Man Ho Au',   'Privacy Wallet',        null],
    ['peter-ng',        'Peter Ng',          'PEOP-CARE',             null],
    ['wenjie-li',       'Wenjie Li',         'BONNEI',                66.72],
    ['haoyang-li',      'Haoyang Li',        'NexusAlpha',           49.72],
    ['xiangmeng-wang',  'Xiangmeng Wang',    'Execution Assurance',   null],
    ['yongqi-li',       'Yongqi Li',         'MedImage Foundry',      59.52],
    ['changmeng-zheng', 'Changmeng Zheng',   'Forgent',              62.04],
  ].map(([id,name,project,seconds]) => ({
    id, name, project,
    image: asset('portrait-'+id+'.jpg'),
    film: seconds == null ? null : {
      url: asset(''+id+'.mp4'),
      time: Math.floor(Math.round(seconds)/60)+':'+String(Math.round(seconds)%60).padStart(2,'0')
    }
  }));
  const videos = roster.filter(person => person.film);
  const tau = Math.PI*2;
  const perPerson = 6400; // Constant angular velocity within either collection.
  const clamp = (v,min=0,max=1) => Math.min(max,Math.max(min,v));
  const mod = (x,n) => (x%n+n)%n;
  const glyphs = {
    pause:'<path d="M8.8 5v14M15.2 5v14" stroke-width="3.2"/>',
    play:'<path d="M6 3.8 20 12 6 20.2Z" fill="currentColor" stroke="none"/>',
    prev:'<path d="M20 12H4m7 7-7-7 7-7"/>',
    next:'<path d="M4 12h16m-7 7 7-7-7-7"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    open:'<path d="M5 19 19 5H5m14 0v14"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
  const icon = key => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round">'+glyphs[key]+'</svg>';
  function control(key, text) {
    return '<button class="round '+key+'" type="button" aria-label="'+text+'" title="'+text+'">'+icon(key)+'</button>';
  }
  const template = `
    <link rel="stylesheet" href="${asset('gallery.css')}">
    <section class="gallery" aria-labelledby="heading" aria-roledescription="carousel" hidden>
      <canvas class="scene" aria-hidden="true"></canvas>
      <header>
        <div class="heading">
          <p class="kicker">2026 cohort</p>
          <h2 id="heading">Meet the <em>researchers</em></h2>
        </div>
        <div class="tools">
          <div class="mode" role="group" aria-label="Show researchers">
            <button type="button" aria-pressed="true" data-set="all">All <b>${roster.length}</b></button>
            <button type="button" aria-pressed="false" data-set="films">Videos <b>${videos.length}</b></button>
          </div>
          ${control('grid','Browse all researchers')}
          ${control('pause','Pause rotation')}
        </div>
      </header>
      <div class="stage">
        <div class="award">
          <div class="halo"></div>
          <div class="shadow"></div>
          <img class="swift" alt="Golden swift on a Leaping Venture plinth" src="${asset('swift.png')}" width="920" height="820">
          <span class="reflection"></span>
        </div>
        <div class="orbit"></div>
      </div>
      <div class="focus">
        <div class="copy"><h3></h3><p></p></div>
        <div class="actions">
          ${control('prev','Previous researcher')}
          <button class="watch" type="button"></button>
          ${control('next','Next researcher')}
        </div>
      </div>
      <dialog class="directory" aria-labelledby="directory-head">
        <div class="bar"><div><p class="kicker">2026 cohort</p><h2 id="directory-head">All researchers</h2></div>
          ${control('close','Close directory')}</div>
        <div class="people"></div>
      </dialog>
      <dialog class="player" aria-labelledby="film-head">
        <div class="bar"><div><p class="kicker"></p><h2 id="film-head"></h2></div>${control('close','Close video')}</div>
        <video playsinline controls preload="none"></video>
        <p hidden class="error" role="alert">Playback unavailable. <a target="_blank" rel="noopener">Open video file</a></p>
      </dialog>
    </section>`;

  class VentureGallery extends HTMLElement {
    constructor(){
      super();
      this.attachShadow({mode:'open'}).innerHTML = template;
      this.$ = sel => this.shadowRoot.querySelector(sel);
      for(const key of ['gallery','stage','orbit','scene','award','watch','copy','pause','player','directory']){
        this[key] = this.$('.'+key);
      }
      this.movie = this.$('video');
      this.reduced = matchMedia('(prefers-reduced-motion: reduce)');
      this.paused = this.reduced.matches;
      this.visible = false;
      this.group = roster;
      this.phase = 0;
      this.frame = this.frame.bind(this);
      this.wake = this.wake.bind(this);
    }
    connectedCallback(){
      const signal = (this.lifecycle = new AbortController()).signal;
      const listen = (el,event,fn) => el.addEventListener(event, fn, {signal});
      const { $ } = this;
      const css = $('link');
      const ready = () => {
        this.gallery.hidden = false;
        this.measure();
      };
      if(css.sheet) ready(); else listen(css,'load',ready);
      $('.people').replaceChildren();
      for(const p of roster){
        const tile=document.createElement('button');
        tile.type='button';
        tile.innerHTML=`<img alt="" src="${p.image}"><span><strong>${p.name}</strong>
          <small>${p.project}</small><span class="status">${p.film?icon('play')+'Watch · '+p.film.time:this.hasAttribute('projects')?'View project':'Coming soon'}</span></span>`;
        tile.classList.toggle('available', !!p.film);
        tile.addEventListener('click',()=>{
          this.directory.close();
          if(!this.group.includes(p)) this.switchGroup(roster,p);
          this.phase = this.group.indexOf(p);
          this.move = null;
          this.render();
          if(p.film) this.openFilm(p);
          else if(this.hasAttribute('projects')) this.showProject(p);
          else this.setPaused(true);
        });
        $('.people').append(tile);
      }
      listen($('.grid'),'click',()=>{this.directory.showModal();this.wake();});
      for(const dialog of [this.directory, this.player]){
        listen(dialog.querySelector('.close'),'click',()=>dialog.close());
        listen(dialog,'click',e=>{
          if(e.target!==dialog) return;
          const rect=dialog.getBoundingClientRect();
          if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close();
        });
        listen(dialog,'close',()=>{
          if(dialog===this.player) this.releaseFilm();
          this.wake();
        });
      }
      listen(this.movie,'error',()=>{if(this.movie.hasAttribute('src')) $('.error').hidden=false;});
      listen(this.pause,'click',()=>this.setPaused(!this.paused));
      listen($('.prev'),'click',()=>this.step(-1));
      listen($('.next'),'click',()=>this.step(1));
      if(this.hasAttribute('projects')){
        $('.copy p').innerHTML='<button class="project-link" type="button"><span></span>'+icon('open')+'</button>';
        const jump=$('.project-link');
        listen(jump,'pointerdown',()=>{this.projectPick=this.current;});
        listen(jump,'pointercancel',()=>this.projectPick=null);
        listen(jump,'click',event=>{
          this.showProject(event.detail && this.projectPick ? this.projectPick : this.current);
          this.projectPick=null;
        });
      }
      listen(this.watch,'pointerdown',()=>{this.armed = this.current;});
      listen(this.watch,'pointercancel',()=>this.armed=null);
      listen(this.watch,'click',event=>{
        const person = event.detail && this.armed ? this.armed : this.current;
        this.armed=null;
        if(person.film) this.openFilm(person);
        else if(this.hasAttribute('projects')) this.showProject(person);
      });
      for(const button of this.shadowRoot.querySelectorAll('[data-set]')){
        listen(button,'click',()=>this.switchGroup(button.dataset.set==='all'?roster:videos));
      }
      listen(this.gallery,'keydown',event=>{
        if(this.modal || event.altKey || event.ctrlKey || event.metaKey) return;
        if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
          event.preventDefault();
          this.step(event.key==='ArrowRight'?1:-1);
        }
      });
      listen(this.stage,'pointerdown',e=>{
        if(e.button!==0||!e.isPrimary)return;
        this.touch={x:e.clientX,y:e.clientY,id:e.pointerId};
        this.swipe=false;
      });
      listen(this.stage,'pointerup',e=>{
        if(this.touch?.id!==e.pointerId)return;
        const dx=e.clientX-this.touch.x,dy=e.clientY-this.touch.y;
        this.touch=null;
        if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)*1.2){
          this.swipe=true;
          this.step(dx<0?1:-1);
        }
      });
      listen(this.stage,'pointercancel',()=>this.touch=null);
      listen(document,'visibilitychange',this.wake);
      listen(this.reduced,'change',()=>this.setPaused(this.reduced.matches));
      this.resize = new ResizeObserver(()=>this.measure());
      this.resize.observe(this.stage);
      this.visibility = new IntersectionObserver(([entry])=>{
        this.visible=entry.isIntersecting;
        this.wake();
      });
      this.visibility.observe(this);
      this.fillOrbit();
      this.setPaused(this.paused);
    }
    disconnectedCallback(){
      this.lifecycle.abort();
      this.resize.disconnect();
      this.visibility.disconnect();
      cancelAnimationFrame(this.raf);
      this.visible=false;
      this.releaseFilm();
      this.player.close();
      this.directory.close();
    }
    get modal(){return this.player.open || this.directory.open || !!this.exposedDialog;}
    showProject(person){
      this.dispatchEvent(new CustomEvent('lv-project',{bubbles:true,composed:true,detail:{id:person.id}}));
    }
    filmFor(id){
      const p=videos.find(person=>person.id===id);
      return p ? {title:p.project,time:p.film.time} : null;
    }
    playById(id){
      const p=videos.find(person=>person.id===id);
      if(p)this.openFilm(p);
    }
    get current(){return this.group[mod(Math.round(this.phase),this.group.length)];}
    setPaused(value){
      this.paused=value;
      const label=(value?'Resume':'Pause')+' rotation';
      this.pause.setAttribute('aria-label',label);
      this.pause.title=label;
      this.pause.innerHTML=icon(value?'play':'pause');
      this.copy.setAttribute('aria-live',value?'polite':'off');
      this.wake();
    }
    openFilm(person){
      if(!person.film||this.modal) return;
      this.$('#film-head').textContent=person.project;
      this.$('.player .kicker').textContent=person.name;
      this.$('.error').hidden=true;
      this.$('.error a').href=this.movie.src=person.film.url;
      this.player.showModal();
      this.wake();
      this.movie.play().catch(()=>{}); // Native controls remain available if autoplay is restricted.
    }
    releaseFilm(){
      if(!this.movie.hasAttribute('src'))return;
      this.movie.pause();
      this.movie.removeAttribute('src');
      this.movie.load();
    }
    switchGroup(group,person=this.current){
      if(this.group===group)return;
      this.group=group;
      this.phase=Math.max(0,group.indexOf(person));
      this.move=null;
      this.$('[data-set="all"]').setAttribute('aria-pressed',String(group===roster));
      this.$('[data-set="films"]').setAttribute('aria-pressed',String(group===videos));
      this.fillOrbit();
      this.measure();
      this.wake();
    }
    fillOrbit(){
      this.orbit.replaceChildren();
      this.cards=this.group.map((p,i)=>{
        const card=document.createElement('button');
        card.type='button';
        // The directory and arrow controls are the stable keyboard equivalents.
        card.tabIndex=-1;
        card.className='card';
        card.setAttribute('aria-label',p.name+' — '+p.project);
        card.innerHTML=`<img alt="" draggable="false" src="${p.image}"><span class="shade"></span>
          ${p.film?'<span class="badge">'+icon('play')+'</span>':''}`;
        card.addEventListener('click',e=>{
          if(e.detail && this.swipe)return;
          if(p.film && (p===this.current || e.target.closest('.badge'))){
            if(p!==this.current){this.move=null;this.phase=i;this.render();}
            this.openFilm(p);
          }
          else if(!p.film && p===this.current && this.hasAttribute('projects')) this.showProject(p);
          else this.go(i);
        });
        this.orbit.append(card);
        return card;
      });
      this.last=null;
    }
    step(dir){this.go(Math.round(this.move?.to??this.phase)+dir);}
    go(index){
      const n=this.group.length;
      const delta=mod(index-this.phase+n/2,n)-n/2;
      if(this.reduced.matches){
        this.phase+=delta;
        this.move=null;
        this.render();
      }else{
        this.move={from:this.phase,to:this.phase+delta,elapsed:0,duration:360+Math.abs(delta)*110};
        this.wake();
      }
    }
    wake(){
      cancelAnimationFrame(this.raf);
      this.prevTime=null;
      if(!document.hidden && this.visible && !this.modal && (this.move||!this.paused)){
        this.raf=requestAnimationFrame(this.frame);
      }
    }
    frame(time){
      const delta=this.prevTime==null?0:time-this.prevTime;
      this.prevTime=time;
      if(this.move){
        const m=this.move;
        const t=clamp((m.elapsed+=delta)/m.duration);
        this.phase=m.from+(m.to-m.from)*(.5-.5*Math.cos(Math.PI*t));
        if(t>=1)this.move=null;
      }else this.phase=mod(this.phase+delta/perPerson,this.group.length);
      this.render();
      if(this.move||!this.paused)this.raf=requestAnimationFrame(this.frame);
    }
    measure(){
      const w=this.stage.clientWidth, h=this.stage.clientHeight;
      if(!w||!h||!this.cards)return;
      const mobile=w<690;
      const six=this.group.length<=6;
      const minGap = mobile ? 20 : 18;
      const front=4*Math.round(Math.min(h*.302,Math.max(mobile ? 123 : 115,w*.138),182)/4);
      const r=Math.max(w*(six ? .371 : .406),front*(six ? 1.73 : (mobile ? 3.015 : 2.92)));
      const awardH=Math.round(Math.min(h*.529,w*.552,342));
      const foot=Math.min(h*(mobile ? .547 : .535),h*.962-1.25*front-minGap);
      this.award.style.height=awardH+'px';
      this.award.style.top=Math.round(foot)+'px';
      this.stage.style.setProperty('--front',front+'px');
      const back=h*(mobile ? .359 : .285);
      const near=Math.round(h*.962);
      const center=(back+near)/2, ry=(near-back)/2;
      this.geo={w,h,mobile,six,r,front,foot,center,ry,awardH};
      this.buildSpacing();
      this.paint();
      this.render();
    }

    // Allocate travel by screen-space arc length and apparent card size.
    // Mirror the half-ellipse so both sides cross the centre at the same rate.
    // Rebuild only after a resize or a collection change, never per frame.
    buildSpacing(){
      const {r,ry,awardH,six}=this.geo;
      const count=1024, da=Math.PI/count;
      const metric=new Float64Array(count+1);
      const aspect=Math.max(.39,ry/r);
      const narrow=clamp((awardH/r-.49)/.35);
      const clearance=(.459+.098*narrow)*awardH/r;
      const protection=six ? .24 : .809+.129*narrow;
      for(let i=1;i<=count;i++){
        const a=(i-.5)*da;
        const c=Math.cos(a),s=Math.sin(a),depth=(1+c)/2;
        const size=six ? .585+.26*depth*depth : (.455+.361*depth*depth)*(1-.108*s**4);
        const travel=Math.hypot(c,aspect*s);
        // Leave a single opening for the central plinth, not a wide gap
        // between every pair of portraits on the far arc.
        const rear=(Math.PI-a)/clearance;
        const visible=1-protection*Math.exp(-.5*rear*rear);
        metric[i]=metric[i-1]+travel*visible/Math.pow(size,.65);
      }
      const angles=this.angles=new Float64Array(count+1);
      let j=1;
      for(let i=1;i<count;i++){
        const key=metric[count]*i/count;
        while(metric[j]<key)j++;
        angles[i]=da*(j-1+(key-metric[j-1])/(metric[j]-metric[j-1]));
      }
      angles[count]=Math.PI;
    }
    point(a){
      const {r,center,ry}=this.geo;
      const table=this.angles;
      const phase=mod(a+Math.PI,tau)-Math.PI;
      const t=Math.abs(phase)/Math.PI*(table.length-1);
      const index=Math.min(table.length-2,Math.floor(t));
      const angle=Math.sign(phase)*(table[index]+(t-index)*(table[index+1]-table[index]));
      const c=Math.cos(angle),s=Math.sin(angle);
      return {x:r*s,y:center+ry*c,c,s};
    }
    render(){
      if(!this.geo || this.cards.length!==this.group.length)return;
      const {w,mobile,front,six,awardH}=this.geo;
      const n=this.group.length;
      const selected=this.current;
      this.cards.forEach((card,i)=>{
        const distance=mod(i-this.phase+n/2,n)-n/2;
        const {x,y,c,s}=this.point(distance*tau/n);
        const f=(1+c)/2;
        const focus=Math.exp(-distance*distance*2.95);
        const size=(six ? .585 : .455)+(six ? .26 : .361)*f*f+(six ? .155 : .184)*focus;
        const scale=size*(six ? 1 : 1-.108*s*s*s*s);
        const above=front*1.25*scale/2;
        const stack = 10+Math.round(f*80);
        // Let the furthest portraits slip behind the sculpture instead of shining through it.
        const across=clamp((Math.abs(x)/awardH-.442)/.186);
        const occlusion=c>=0?1:across*across*(3-2*across);
        let alpha=occlusion;
        if(mobile)alpha*=clamp((w*.5+front*.39-Math.abs(x))/(front*.5));
        const inset = Math.max(0, (1-f)*5);
        const tilt = s*(six?25:32);
        card.style.transform='translate3d('+(x+w/2)+'px,'+(y-above-inset)+'px,0) translate(-50%,-50%) perspective(790px) rotateY('+tilt+'deg) scale('+scale+')';
        card.style.zIndex=stack;
        card.style.opacity=alpha.toFixed(3);
        card.style.pointerEvents=alpha>.20?'auto':'none';
        const keyLight=1/(1+Math.exp(22*(Math.abs(distance)-.50)));
        card.style.setProperty('--light',(.454+.228*f+.318*keyLight).toFixed(3));
        card.style.setProperty('--focus',keyLight.toFixed(3));
        if(this.last!==selected){
          const active=this.group[i]===selected;
          card.classList.toggle('active',active);
          card.setAttribute('aria-current',String(active));
        }
      });
      if(this.last===selected)return;
      const person=selected;
      this.$('.copy h3').textContent=person.name;
      if(this.hasAttribute('projects')){
        const link=this.$('.project-link');
        link.querySelector('span').textContent=person.project;
        link.setAttribute('aria-label','View project · '+person.project);
        link.hidden=!person.film;
        this.$('.copy p').setAttribute('data-title',person.film?'':person.project);
      }else this.$('.copy p').textContent=person.project;
      if(!person.film&&this.hasAttribute('projects')){
        this.watch.setAttribute('aria-disabled','false');
        this.watch.setAttribute('aria-label','View project · '+person.project);
        this.watch.innerHTML='<span>View project</span>'+icon('open');
      }else{
      this.watch.setAttribute('aria-disabled',String(!person.film));
      this.watch.setAttribute('aria-label',person.film?'Watch '+person.name+' — '+person.project:'Video coming soon for '+person.name);
      this.watch.innerHTML=person.film
        ? icon('play')+'<span>Watch introduction</span><time>'+person.film.time+'</time>'
        : icon('clock')+'<span>Video coming soon</span>';
      }
      if(this.last && !this.reduced.matches){
        this.copy.animate([{opacity:.38,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
      }
      this.last=selected;
    }

    // Static lighting and orbit engraving are redrawn only on a resize, never per frame.
    paint(){
      const cv=this.scene, ctx=cv.getContext('2d');
      const W=this.gallery.clientWidth, H=this.gallery.clientHeight;
      const X=W/2,Y=this.stage.offsetTop;
      const {h,foot,r,center,ry}=this.geo;
      const dpi=Math.min(window.devicePixelRatio||1,2);
      cv.width=Math.round(W*dpi);cv.height=Math.round(H*dpi);
      // Translation is in physical pixels, even though the orbit uses CSS pixels.
      ctx.setTransform(dpi,0,0,dpi,X*dpi,Y*dpi);
      let seed=236622;
      const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      function glow(x,y,rx,ry,tint){
        ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
        const gradient=ctx.createRadialGradient(0,0,0,0,0,1);
        gradient.addColorStop(0,tint);gradient.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=gradient;
        ctx.fillRect(-1,-1,2,2);
        ctx.restore();
      }
      ctx.globalCompositeOperation='lighter';
      glow(0,foot-60,h*.98,h*.5,'rgba(205,162,96,.115)');
      glow(0,foot+7,r*.8,h*.085,'rgba(248,193,112,.14)');
      glow(0,center+ry,h*.8,h*.24,'rgba(181,132,64,.12)');
      // A sparse layer of warm motes, with most near the reflected light.
      for(let i=0;i<Math.min(1200,W*.68);i++){
        const x=(random()-.5)*W;
        const k=random();
        const y=k<.6?(random()-.5)*h*.55+foot:random()*H-Y;
        const radius=.2+Math.pow(random(),3)*1.05;
        const fade=clamp((H-Y-y)/(H*.24))*clamp((y+Y)/(H*.32));
        ctx.fillStyle='rgba(241,198,124,'+((.035+random()*.4)*fade)+')';
        ctx.beginPath();ctx.arc(x,y,radius,0,tau);ctx.fill();
        if(radius>1 && i%3===0)glow(x,y,6,6,'rgba(255,202,120,.17)');
      }
      for(const [grow,depth,opacity,weight] of [[.972,-1,.19,.65],[1,0,.76,1.1],[1.017,3,.38,.65],[1.095,7,.165,.75],[1.12,10,.075,.7]]){
        const gradient=ctx.createLinearGradient(-r,0,r,0);
        for(const [loc,o] of [[0,.44],[.13,.95],[.32,.35],[.5,1],[.68,.45],[.87,.9],[1,.42]]){
          gradient.addColorStop(loc,'rgba(252,205,130,'+(o*opacity)+')');
        }
        ctx.strokeStyle=gradient;
        ctx.lineWidth=weight;
        ctx.beginPath();
        for(let j=0;j<=420;j++){
          const {x,y}=this.point(j/420*tau);
          const px=x*grow,py=center+(y-center)*grow+depth;
          if(!j)ctx.moveTo(px,py);else ctx.lineTo(px,py);
        }
        ctx.stroke();
      }
      for(const a of [.286,-.286,1.12,-1.12,2.34,-2.34]){
        const {x,y,c}=this.point(a);
        const alpha=c<0 ? .35 : .85;
        glow(x,y,38,4,'rgba(244,168,70,'+alpha*.36+')');
        glow(x,y,11,10,'rgba(250,191,91,'+alpha*.44+')');
        glow(x,y,2.8,2.8,'rgba(255,239,186,'+alpha+')');
      }
      ctx.globalCompositeOperation='source-over';
    }
  }
  customElements.define('lv-venture-gallery',VentureGallery);
})();
