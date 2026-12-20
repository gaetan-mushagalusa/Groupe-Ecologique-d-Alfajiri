/* G.E.A — interactions */
(function(){
  'use strict';

  /* Loader */
  window.addEventListener('load', function(){
    setTimeout(function(){
      document.getElementById('loader').classList.add('done');
    }, 900);
  });

  /* Nav scroll + active link */
  var nav = document.getElementById('nav');
  var links = document.querySelectorAll('.nav-links a');
  var sections = document.querySelectorAll('section[id]');

  function onScroll(){
    nav.classList.toggle('scrolled', window.scrollY > 40);
    var y = window.scrollY + 140;
    sections.forEach(function(s){
      var top = s.offsetTop, h = s.offsetHeight;
      if(y >= top && y < top + h){
        links.forEach(function(l){ l.classList.toggle('active', l.getAttribute('href') === '#'+s.id); });
      }
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* Mobile menu */
  var toggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  toggle.addEventListener('click', function(){ navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ navLinks.classList.remove('open'); });
  });

  /* Reveal on scroll */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* Compteurs */
  var counters = document.querySelectorAll('.stat-num');
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting) return;
      cio.unobserve(e.target);
      var el = e.target, target = +el.dataset.count, t0 = performance.now(), dur = 1600;
      (function tick(t){
        var p = Math.min((t - t0)/dur, 1);
        p = 1 - Math.pow(1-p, 3);
        el.textContent = Math.round(target * p);
        if(p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, {threshold:0.6});
  counters.forEach(function(c){ cio.observe(c); });

  /* Lightbox */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  document.querySelectorAll('.gal-item').forEach(function(item){
    item.addEventListener('click', function(){
      lbImg.src = item.dataset.full;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLb(){ lb.classList.remove('open'); lbImg.src=''; document.body.style.overflow=''; }
  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', function(e){ if(e.target === lb) closeLb(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeLb(); });

  /* Parallaxe hero */
  var heroImg = document.querySelector('.hero-img');
  if(heroImg){
    window.addEventListener('scroll', function(){
      var y = window.scrollY;
      if(y < window.innerHeight){
        heroImg.style.transform = 'scale(1.08) translateY(' + y*0.25 + 'px)';
      }
    }, {passive:true});
  }
})();
