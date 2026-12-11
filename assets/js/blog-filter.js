const filter_btns = document.querySelectorAll('.filter-btn');
const blog_cards = document.querySelectorAll('#blog-list .blog-card');

function applyFilter(filter) {
  blog_cards.forEach(card => {
    const match = filter === 'all' || card.classList.contains('blog-card--' + filter);
    card.hidden = !match;
  });

  filter_btns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

filter_btns.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});