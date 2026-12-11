const SHIFT_PX = 22;
const SCALE = 1.12;
const SCALE_HOVER = 1.2;
const EASE = 0.1;
const SETTLE = 0.0005;
const DIRECTION = -1;

document.addEventListener('DOMContentLoaded', () => {
  const can_hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!can_hover) return;

  const cards = Array.from(document.querySelectorAll('.sec-card')).map((card) => ({
    card,
    medias: Array.from(card.querySelectorAll('.sec-card-media')),
    video: card.querySelector('video.sec-card-media'),
    hovered: false,
    x: 0,
    y: 0,
    scale: SCALE,
  }));
  if (!cards.length) return;

  cards.forEach((c) => {
    c.medias.forEach((media) => { media.style.transform = `scale(${SCALE})`; });
  });

  let mouse_x = null;
  let mouse_y = null;

  document.addEventListener('mousemove', (event) => {
    mouse_x = event.clientX;
    mouse_y = event.clientY;
  });

  document.documentElement.addEventListener('mouseleave', () => {
    mouse_x = null;
    mouse_y = null;
  });

  cards.forEach((c) => {
    c.card.addEventListener('mouseenter', () => {
      c.hovered = true;
      if (!c.video) return;
      if (!c.video.getAttribute('src')) c.video.src = c.video.dataset.src;
      c.video.play()
        .then(() => c.card.classList.add('is-playing'))
        .catch(() => {});
    });

    c.card.addEventListener('mouseleave', () => {
      c.hovered = false;
      if (!c.video) return;
      c.video.pause();
      c.video.currentTime = 0;
      c.card.classList.remove('is-playing');
    });
  });

  const loop = () => {
    cards.forEach((c) => {
      const rect = c.card.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const has_mouse = mouse_x !== null;
      const raw_x = (mouse_x - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
      const raw_y = (mouse_y - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
      const target_x = has_mouse ? Math.max(-1, Math.min(1, raw_x)) : 0;
      const target_y = has_mouse ? Math.max(-1, Math.min(1, raw_y)) : 0;
      const target_scale = c.hovered ? SCALE_HOVER : SCALE;

      const dx = target_x - c.x;
      const dy = target_y - c.y;
      const ds = target_scale - c.scale;
      if (Math.abs(dx) < SETTLE && Math.abs(dy) < SETTLE && Math.abs(ds) < SETTLE) return;

      c.x += dx * EASE;
      c.y += dy * EASE;
      c.scale += ds * EASE;

      const transform = `translate3d(${c.x * SHIFT_PX * DIRECTION}px, ${c.y * SHIFT_PX * DIRECTION}px, 0) scale(${c.scale})`;
      c.medias.forEach((media) => { media.style.transform = transform; });
    });
    requestAnimationFrame(loop);
  };
  loop();
});