(function(){var d=document.documentElement;if(!('IntersectionObserver' in window))return;d.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay='';},1300);}});},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(el.classList.contains('card')?(i%3)*90:0)+'ms';io.observe(el);});})();
