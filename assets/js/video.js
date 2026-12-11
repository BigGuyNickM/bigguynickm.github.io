const _isCardVideo = (video) =>
  video.classList.contains('post-card-img') || video.classList.contains('blog-card-img');

document.addEventListener('DOMContentLoaded', () => {
  const touch_only = window.matchMedia('(hover: none)').matches;

  const videos = Array.from(document.querySelectorAll('video[data-autoplay]'))
    .filter((video) => !(touch_only && _isCardVideo(video)));
  if (!videos.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.play().catch(() => {});
        return;
      }
      entry.target.pause();
    });
  }, { threshold: 0.25 });

  videos.forEach((video) => observer.observe(video));
});