/* 進場動畫和頂列按鈕；不呼叫任何 API。開「減少動態」時由樣式直接顯示 */
(() => {
  const $$ = s => [...document.querySelectorAll(s)];
  const top = document.getElementById('top'), cta = document.querySelector('.hero .cta');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if (!('IntersectionObserver' in window)) {
    top.classList.add('btns-on'); $$('.reveal').forEach(e => e.classList.add('in')); return;
  }
  new IntersectionObserver(([e]) => top.classList.toggle('btns-on', !e.isIntersecting)).observe(cta);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .05 });
  $$('.reveal').forEach(e => io.observe(e));
})();
