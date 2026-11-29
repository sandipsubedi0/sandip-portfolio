





(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tabs=[].slice.call(document.querySelectorAll('.tabs a'));
  function setOn(id){tabs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)})}
  var lenis=null;
  function go(e){
    var id=this.getAttribute('href'); if(id.charAt(0)!=='#')return;
    var el=document.querySelector(id); if(!el)return; e.preventDefault();
    if(lenis) lenis.scrollTo(el,{offset:id==='#home'?0:-44,duration:1.4}); else el.scrollIntoView({behavior:reduce?'auto':'smooth'});
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',go)});
  if(!window.gsap||!window.ScrollTrigger||reduce){
    document.querySelectorAll('.bio .w').forEach(function(w){w.style.opacity=1});
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  // smooth scroll, driven by GSAP's ticker so both stay in sync
  if(window.Lenis){
    lenis=new Lenis({lerp:.09,smoothWheel:true,wheelMultiplier:.95});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){lenis.raf(t*1000)});
    gsap.ticker.lagSmoothing(0);
  }
  // hero intro (one orchestrated moment)
  var tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.myname',{y:20,opacity:0,duration:.6})
    .from('#name',{scale:.7,opacity:0,rotate:-3,duration:.9,ease:'back.out(1.7)'},'-=.3')
    .from('.note,.av',{scale:0,rotate:function(){return gsap.utils.random(-40,40)},opacity:0,stagger:.09,duration:.6,ease:'back.out(2.2)'},'-=.4')
    .from('.open',{opacity:0,y:10,duration:.5},'-=.4')
    .from('#tag',{y:30,opacity:0,duration:.8},'-=.3')
    .from('.cta',{y:20,opacity:0,duration:.6},'-=.5');
  // floating notes react to the mouse
  var items=gsap.utils.toArray('.note,.av');
  addEventListener('pointermove',function(e){
    var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    items.forEach(function(el){var d=+el.dataset.d||10;gsap.to(el,{x:x*d*2,y:y*d*2,duration:1,ease:'power2.out',overwrite:'auto'})});
  },{passive:true});
  // hero parallax on scroll
  gsap.to('.stage',{yPercent:-12,opacity:.2,ease:'none',scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
  // about: words light up as you scroll
  var bio=document.getElementById('bio'),txt=bio.textContent.trim().split(/\s+/);
  bio.innerHTML=txt.map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
  gsap.to('.bio .w',{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#bio',start:'top 80%',end:'bottom 45%',scrub:true}});
  // photos fly in from the sides, get slapped onto the page, then drift on as you keep scrolling
  var big='26px 44px 46px rgba(0,0,0,.28)',small='4px 6px 0 rgba(0,0,0,.15)';
  var pin=gsap.timeline({scrollTrigger:{trigger:'#about',start:'top 85%',end:'bottom 35%',scrub:.9}});
  function slap(el,fromX,fromY,fromR,at,driftY,driftR){
    pin.fromTo(el,{x:fromX,y:fromY,rotation:fromR,scale:1.45,boxShadow:big,'--ts':1.9,'--to':0},
      {x:0,y:0,rotation:0,scale:.93,boxShadow:small,ease:'power2.in',duration:.5},at)
    .to(el,{scale:1,duration:.1,ease:'back.out(4)'},at+.5)
    .to(el,{'--ts':1,'--to':1,duration:.08,ease:'power1.out'},at+.5)
    .to(el,{y:driftY,rotation:driftR,ease:'none',duration:.9},at+.62);
  }
  slap('.pl',function(){return -innerWidth*.65},function(){return innerHeight*.35},-42,0,-26,-2.5);
  slap('.pr',function(){return innerWidth*.65},function(){return -innerHeight*.4},44,.12,22,2.5);
  pin.to('.mid',{y:3,duration:.04,yoyo:true,repeat:1,ease:'power1.inOut'},.5);
  gsap.from('.sk,.em',{scale:0,rotate:function(){return gsap.utils.random(-25,25)},stagger:.07,duration:.6,ease:'back.out(2)',scrollTrigger:{trigger:'.skills',start:'top 85%'}});
  // polaroid tilt on hover
  document.querySelectorAll('[data-tilt]').forEach(function(p){
    var rx=gsap.quickTo(p,'rotationX',{duration:.4}),ry=gsap.quickTo(p,'rotationY',{duration:.4});
    p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*24);rx(-((e.clientY-r.top)/r.height-.5)*24)});
    p.addEventListener('pointerleave',function(){rx(0);ry(0)});
  });
  // work: panels stack and shrink as the next one covers them
  gsap.from('.hd',{y:60,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'#work',start:'top 70%'}});
  var panels=gsap.utils.toArray('.panel');
  panels.forEach(function(p,i){
    if(i===panels.length-1)return;
    gsap.to(p,{scale:.94,filter:'brightness(.75)',ease:'none',scrollTrigger:{trigger:panels[i+1],start:'top 85%',end:'top 60px',scrub:true}});
  });
  // contact
  gsap.from('#contact .hd',{scale:.6,opacity:0,duration:1,ease:'back.out(1.6)',scrollTrigger:{trigger:'#contact',start:'top 60%'}});
  gsap.from('.links a',{y:30,opacity:0,stagger:.1,duration:.6,scrollTrigger:{trigger:'.links',start:'top 90%'}});
  // active tab
  ['home','about','education','work','design','contact'].forEach(function(id){
    ScrollTrigger.create({trigger:'#'+id,start:'top 50%',end:'bottom 50%',onToggle:function(s){if(s.isActive)setOn(id)}});
  });
  addEventListener('load',function(){ScrollTrigger.refresh()});
})();

(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var Y='#f5c542',P='#f0457f',G='#1fa463',B='#2a4bd7',K='#151515',W='#f5f5f2',R='#ff5a36';
  // Add an image path as the sixth value in A or B2, for example:
  // [Y,K,'sun','POSTER','Poster','images/design/poster.jpg']
  function art(t,c){return {
    sun:'radial-gradient(circle at 50% 56%,'+c+' 0 30%,transparent 31%)',
    stripes:'repeating-linear-gradient(135deg,'+c+' 0 14px,transparent 14px 28px)',
    dots:'radial-gradient('+c+' 3.5px,transparent 4.5px) 0 0/22px 22px',
    checker:'conic-gradient('+c+' 25%,transparent 0 50%,'+c+' 0 75%,transparent 0) 0 0/54px 54px',
    rings:'repeating-radial-gradient(circle at 50% 62%,'+c+' 0 9px,transparent 9px 22px)',
    wave:'repeating-linear-gradient(0deg,'+c+' 0 10px,transparent 10px 24px)'
  }[t]}
  var A=[
    [Y,K,'sun','DESIGN','Kumari','images/design/kumari.png'],
    [P,W,'stripes','POSTER','Project Poster','images/design/project-poster.png'],
    [B,Y,'rings','PROJECT','Project One','images/design/project_01.png'],
    [G,K,'dots','BRAND','Brand Design','images/design/Gemini_Generated_Image_ythuv6ythuv6ythu.png'],
    [K,Y,'checker','SOCIAL','Social Design','images/design/f664e404-6837-4eb2-814a-c1840c961b57.png'],
    [W,P,'sun','STORY','Instagram Story','images/design/667034652_1435282108332062_7537975162896067263_n.png'],
    [R,K,'wave','CREATIVE','Creative Poster','images/design/660265663_2402481933526685_2054118542360174606_n.png'],
    [Y,B,'dots','DESIGN','Design Work','images/design/637460508_1487848296242620_8590120028999909445_n.png']
  ];
  var B2=[
    [G,W,'rings','PORTRAIT','Portrait','images/design/b1d32dfb-331b-4f0c-bc34-3a7962d362a1.jpg'],
    [W,B,'stripes','VISUAL','Visual Design','images/design/52677c99974ed7bff27fc5be9e7aa2ec.jpg'],
    [P,K,'checker','PHOTO','WhatsApp Design','images/design/WhatsApp%20Image%202026-05-13%20at%2022.23.33%20(2).jpeg'],
    [B,W,'sun','POSTER','Poster Work','images/design/project-poster.png'],
    [Y,K,'wave','PROJECT','Project Work','images/design/project_01.png'],
    [K,G,'dots','CREATIVE','Creative Work','images/design/kumari.png'],
    [R,W,'rings','DESIGN','Graphic Design','images/design/Gemini_Generated_Image_ythuv6ythuv6ythu.png'],
    [W,K,'sun','BRAND','Brand Work','images/design/f664e404-6837-4eb2-814a-c1840c961b57.png']
  ];
  var rows=[].slice.call(document.querySelectorAll('.reel')),state=[];
  rows.forEach(function(r,i){
    var tr=r.querySelector('.track'),set=i?B2:A,html='';
    for(var k=0;k<2;k++)set.forEach(function(c,j){
      var image=c[5]?'<img src="'+c[5]+'" alt="'+c[4]+'" loading="lazy" decoding="async">':'';
      var artwork=image||'<div class="art" style="background:'+art(c[2],c[1])+'"></div>';
      html+='<div class="dc" style="--bg:'+c[0]+';--fg:'+c[1]+';rotate:'+(((j%3)-1)*2.5)+'deg">'+
        (image?' <div class="art">'+image+'</div>':artwork)+
        '</div>';
    });
    tr.innerHTML=html;
    if(reduce){r.classList.add('static');return;}
    var s={el:tr,dir:+r.dataset.dir,base:+r.dataset.speed,x:0,sp:1,half:0,hover:false,vis:true};
    function measure(){s.half=(tr.scrollWidth+28)/2}
    measure();addEventListener('resize',measure);addEventListener('load',measure);
    r.addEventListener('pointerenter',function(){s.hover=true});
    r.addEventListener('pointerleave',function(){s.hover=false});
    if(window.IntersectionObserver)new IntersectionObserver(function(e){s.vis=e[0].isIntersecting}).observe(r);
    state.push(s);
  });
  if(reduce)return;
  var last=scrollY,vel=0;
  function tick(){
    var y=scrollY;vel+=((y-last)-vel)*.08;last=y;
    var boost=Math.min(Math.abs(vel),60)*.35;
    state.forEach(function(s){
      if(!s.vis||!s.half)return;
      s.sp+=((s.hover?0:1)-s.sp)*.06;
      s.x-=s.dir*(s.base*s.sp*2+boost*(s.hover?0:1));
      if(s.x<=-s.half)s.x+=s.half;
      if(s.x>0)s.x-=s.half;
      s.el.style.transform='translate3d('+s.x.toFixed(2)+'px,0,0)';
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

(function(){
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.fromTo('.art-wrap',{yPercent:-1.5},{yPercent:1.5,ease:'none',scrollTrigger:{trigger:'#contact',start:'top bottom',end:'bottom top',scrub:true}});
  // layers drift with the pointer at different depths
  if(matchMedia('(pointer:fine)').matches){
    var ly=[].slice.call(document.querySelectorAll('.ly')).map(function(el){return {x:gsap.quickTo(el,'x',{duration:1.2,ease:'power3.out'}),y:gsap.quickTo(el,'y',{duration:1.2,ease:'power3.out'}),d:+el.dataset.depth}});
    document.getElementById('contact').addEventListener('pointermove',function(e){
      var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;
      ly.forEach(function(l){l.x(-nx*l.d*2);l.y(-ny*l.d*2)});
    },{passive:true});
  }
})();

(function(){
  if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  // Small interaction pass: make the existing work cards feel alive without changing layout.
  var panels=gsap.utils.toArray('.panel');
  panels.forEach(function(p,i){
    var visual=p.querySelector('.screen'), title=p.querySelector('h3'), copy=p.querySelector('.info p');
    if(visual){
      gsap.fromTo(visual,{y:24,opacity:.7},{y:0,opacity:1,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 78%',end:'top 48%',scrub:.6}});
    }
    if(title){
      gsap.fromTo(title,{x:-24,opacity:0},{x:0,opacity:1,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 76%',end:'top 52%',scrub:.55}});
    }
    if(copy){
      gsap.fromTo(copy,{y:12,opacity:0},{y:0,opacity:.85,ease:'power2.out',scrollTrigger:{trigger:p,start:'top 72%',end:'top 54%',scrub:.5}});
    }
  });
  // A gentle magnetic pull on the main CTA and contact links.
  document.querySelectorAll('.cta,.links a').forEach(function(el){
    var qx=gsap.quickTo(el,'x',{duration:.45,ease:'power3.out'}), qy=gsap.quickTo(el,'y',{duration:.45,ease:'power3.out'});
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      qx(x*7); qy(y*5);
    });
    el.addEventListener('pointerleave',function(){qx(0);qy(0)});
  });
})();

(function(){
  if(!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;
  var cursor=document.querySelector('.pen-cursor');
  if(!cursor)return;
  var x=0,y=0,targetX=0,targetY=0,angle=0,targetAngle=0,lastX=0,lastY=0;
  var trailDistance=0,hasMoved=false,frame=0,leaves=[];
  var leafSvg='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M3 25C3 13 10 4 21 3c0 12-6 20-18 22Z"/><path d="M4 25C10 18 15 11 20 5M9 19l-1-6m7 0-1-5"/></svg>';
  function dropLeaf(px,py){
    var leaf=document.createElement('span');
    var colors=['leaf-green','leaf-lime','leaf-gold','leaf-pink'];
    leaf.className='cursor-leaf '+colors[Math.floor(Math.random()*colors.length)];
    leaf.innerHTML=leafSvg;
    leaf.style.left=px+'px';
    leaf.style.top=py+'px';
    leaf.style.setProperty('--drift',(Math.random()*88-44).toFixed(1)+'px');
    leaf.style.setProperty('--fall',(34+Math.random()*48).toFixed(1)+'px');
    leaf.style.setProperty('--rotation',(150+Math.random()*360).toFixed(1)+'deg');
    leaf.style.setProperty('--start-rotation',(Math.random()*100-50).toFixed(1)+'deg');
    leaf.style.setProperty('--duration',(1.35+Math.random()*.8).toFixed(2)+'s');
    leaf.style.setProperty('--delay',(Math.random()*.12).toFixed(2)+'s');
    var scale=.75+Math.random()*.55;
    leaf.style.setProperty('--start-scale',(scale*.55).toFixed(2));
    leaf.style.setProperty('--leaf-scale',scale.toFixed(2));
    leaf.addEventListener('animationend',function(){
      leaf.remove();
      var index=leaves.indexOf(leaf);
      if(index!==-1)leaves.splice(index,1);
    },{once:true});
    document.body.appendChild(leaf);
    leaves.push(leaf);
    if(leaves.length>48)leaves.shift().remove();
  }
  function animateCursor(){
    var dx=targetX-x,dy=targetY-y,da=((targetAngle-angle+540)%360)-180;
    x+=dx*.24;y+=dy*.24;angle+=da*.2;
    cursor.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg)';
    if(Math.abs(dx)+Math.abs(dy)>.3||Math.abs(da)>.3){
      frame=requestAnimationFrame(animateCursor);
    }else{
      x=targetX;y=targetY;angle=targetAngle;
      cursor.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg)';
      frame=0;
    }
  }
  addEventListener('pointermove',function(e){
    if(e.pointerType==='touch')return;
    var dx=hasMoved?e.clientX-lastX:0,dy=hasMoved?e.clientY-lastY:0;
    var distance=Math.hypot(dx,dy);
    targetX=e.clientX-7;
    targetY=e.clientY-45;
    if(distance>1)targetAngle=Math.atan2(dy,dx)*180/Math.PI+45;
    document.body.classList.add('pen-cursor-active');
    if(!hasMoved){x=targetX;y=targetY}
    if(!frame)frame=requestAnimationFrame(animateCursor);
    if(hasMoved){
      trailDistance+=distance;
      var drops=0;
      while(trailDistance>=18&&drops<2){
        dropLeaf(e.clientX+(Math.random()*12-6),e.clientY+(Math.random()*12-6));
        if(Math.random()>.35)dropLeaf(e.clientX+(Math.random()*16-8),e.clientY+(Math.random()*16-8));
        trailDistance-=18;
        drops++;
      }
    }
    lastX=e.clientX;
    lastY=e.clientY;
    hasMoved=true;
  },{passive:true});
  addEventListener('pointerleave',function(){
    document.body.classList.remove('pen-cursor-active');
    hasMoved=false;
    trailDistance=0;
  });
})();
