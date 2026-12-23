window.TG='ecobozor_assistant';
(function(){var d=document,E=d.documentElement,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
window.tg=function(t,u){window.open('https://t.me/'+(u||TG)+'?text='+encodeURIComponent(t),'_blank','noopener')};
var mb=d.querySelector('.mb');if(mb){var mn=function(o){E.classList.toggle('menu',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Закрыть':'Меню'};mb.onclick=function(){mn(!E.classList.contains('menu'))};d.addEventListener('keydown',function(e){if(e.key==='Escape')mn(false)})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{rootMargin:'0px 0px -7% 0px'});$('[data-r]').forEach(function(x){io.observe(x)});
var vo=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting&&!R)x.target.play().catch(function(){});else x.target.pause()})});$('video').forEach(function(v){vo.observe(v)})}
d.addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(b)tg(b.dataset.q)});
$('form[data-intro]').forEach(function(f){f.onsubmit=function(e){e.preventDefault();var t=[f.dataset.intro];$('input,select,textarea',f).forEach(function(i){if(!i.name||!i.value||(i.type==='radio'||i.type==='checkbox')&&!i.checked)return;t.push(i.name+': '+(i.type==='date'?i.value.split('-').reverse().join('.'):i.value))});tg(t.join('\n'))}})})();
