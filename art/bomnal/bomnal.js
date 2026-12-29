(() => {
  const section = document.getElementById('bomnal');
  if (!section) return;
  const hero = section.querySelector('.bomnal-main img');
  const primary = section.querySelector('.bomnal-main');
  const full = section.querySelector('.bomnal-original');
  const counter = section.querySelector('.bomnal-count');
  const description = section.querySelector('.bomnal-description');
  const thumbs = [...section.querySelectorAll('.bomnal-thumbs button')];
  const titles = ['4주년 이니셜봉봉 메인 배너','BOMNAL& 일곱 가지 이니셜','B·O·M 봉봉 맛 소개','N·A 봉봉 맛 소개','L·& 봉봉 맛 소개'];
  const pick = index => {
    const src = 'art/bomnal/poster-' + (index + 1) + '.webp';
    hero.src = src; hero.alt = titles[index]; primary.href = src; full.href = src;
    primary.setAttribute('aria-label', titles[index] + ' 원본 새 창에서 보기');
    counter.value = String(index + 1).padStart(2, '0') + ' / 05';
    description.textContent = titles[index];
    thumbs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  };
  thumbs.forEach((button, i) => {
    button.addEventListener('click', () => pick(i));
    button.addEventListener('keydown', event => {
      const direction = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[event.key];
      if (!direction) return;
      event.preventDefault();
      const next = (i + direction + thumbs.length) % thumbs.length;
      pick(next); thumbs[next].focus();
    });
  });
  const video = section.querySelector('video');
  // Never autoplay sound. Pause when the visitor leaves the contest section.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting && !video.paused) video.pause();
    }, {threshold:0}).observe(video);
  }
})();
