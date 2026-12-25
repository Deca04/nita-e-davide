const images = [...document.querySelectorAll('.photos img')];
const hero = document.querySelector('header');
let current = 0, start;
function change(step) {
  images[current].classList.remove('active');
  current = (current + step + images.length) % images.length;
  images[current].classList.add('active');
  images[current].parentElement.href = images[current].src;
  document.querySelector('#counter').textContent = [current+1, images.length].map(n=>String(n).padStart(2,'0')).join(' / ');
}
document.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>change(i?1:-1));
hero.ontouchstart=e=>start=e.touches[0].clientX;
hero.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-start;
  if(Math.abs(dx)>55) change(dx<0?1:-1);
};
hero.onkeydown=e=>{
  if(e.key==='ArrowRight') change(1);
  if(e.key==='ArrowLeft') change(-1);
};
