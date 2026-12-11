document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.yt[data-yt]').forEach((box) => {
    box.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0`;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.title = 'Video player';
      box.replaceChildren(frame);
    }, { once: true });
  });
});