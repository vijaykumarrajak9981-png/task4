const searchInput = document.getElementById('searchInput');
const blogCards = document.querySelectorAll('.blog-card');

function searchPosts() {
  const query = searchInput.value.trim().toLowerCase();

  blogCards.forEach((card) => {
    const title = card.querySelector('.blog-title').textContent.toLowerCase();
    const excerpt = card.querySelector('.blog-excerpt').textContent.toLowerCase();
    const matches = title.includes(query) || excerpt.includes(query);
    card.style.display = matches ? 'block' : 'none';
  });
}

if (searchInput) {
  searchInput.addEventListener('input', searchPosts);
}
