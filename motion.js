// Each celebration owns its particles, even during rapid calendar edits.
(() => {
  const gsap = window.gsap;
  if (!gsap) return;
  const frame = document.querySelector('.plant-frame');
  const img = frame.querySelector('.art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let effect;
  function stop() {
    effect?.revert();
    frame.querySelectorAll('.particle').forEach(el => el.remove());
  }
  reduced.addEventListener('change', stop);
  window.addEventListener('plant-change', ({detail: {water, growth, bloom}}) => {
    stop();
    if (reduced.matches) return;
    effect = gsap.context(() => {
      const tl = gsap.timeline();
      function particle(kind, x, y) {
        const el = document.createElement('i');
        el.className = 'particle ' + kind;
        el.setAttribute('aria-hidden', 'true');
        el.style.left = x + '%';
        el.style.top = y + '%';
        frame.append(el);
        return el;
      }
      if (water) {
        for (let i = 0; i < 9; i++) {
          const drop = particle('drop', 30 + (i * 17 % 41), 3);
          tl.fromTo(drop, {opacity:0, rotation:135}, {opacity:1, duration:.12}, i*.045)
            .to(drop, {y:frame.clientHeight*.57, duration:.58, ease:'power2.in'}, i*.045)
            .to(drop, {scale:0, opacity:0, duration:.12, onComplete:()=>drop.remove()}, i*.045+.49);
        }
      }
      if (growth) {
        tl.fromTo(img, {scale:.86, transformOrigin:'50% 80%'}, {scale:1, ease:'back.out(2)', duration:.72, clearProps:'transform,transformOrigin'}, water ? .27 : 0);
        tl.from('.stage-step.is-current', {y:5, scale:.9, duration:.4, clearProps:'transform'}, .1);
      }
      if (bloom) {
        for (let i=0;i<28;i++) {
          const angle = Math.PI*2*i/28;
          const r = frame.clientWidth*(.23+.18*(i%3)/2);
          const petal = particle('spark',50,34);
          tl.to(petal,{x:r*Math.cos(angle),y:r*Math.sin(angle),rotation:i*53,scale:0,duration:1.25,ease:'power2.out',onComplete:()=>petal.remove()},.26+i%4*.07);
        }
      }
    }, document.querySelector('.habit-section'));
  });
  if (!reduced.matches) gsap.from('.habit-header,.plant-card,.calendar-card',{y:16,opacity:0,stagger:.09,duration:.48,clearProps:'transform,opacity'});
})();
