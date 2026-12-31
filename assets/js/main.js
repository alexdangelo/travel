const page = document.querySelector('.flex-container');
const menuButton = document.querySelector('.menu-icon');
const searchBox = document.querySelector('.search-box');
const searchButton = document.querySelector('.search-icon');
const searchInput = document.querySelector('#search-input');
const results = document.querySelector('#results-container');

// Menu
function toggleMenu(open) {
  page.classList.toggle('active', open);
  menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', (event) => {
  event.stopPropagation();
  toggleMenu(true);
});

// Anything but a link closes the open menu
page.addEventListener('click', (event) => {
  if (!event.target.closest('a')) toggleMenu(false);
});

// Search
let posts;

function loadPosts() {
  posts ??= fetch(searchBox.dataset.index)
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: HTTP ${response.status}`);
      return response.json();
    })
    .catch((error) => {
      posts = undefined; // try again on the next search
      throw error;
    });
  return posts;
}

function toggleSearch(open) {
  searchBox.classList.toggle('search-active', open);
  if (open) {
    loadPosts().catch(() => {}); // search() reports a failure
    searchInput.focus();
  } else {
    searchButton.focus();
  }
}

function messageItem(text) {
  const item = document.createElement('li');
  item.className = 'search-message';
  item.textContent = text;
  return item;
}

function resultItem(post) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = post.url;
  link.textContent = post.title;
  item.append(link);
  return item;
}

async function search() {
  let allPosts;
  try {
    allPosts = await loadPosts();
  } catch {
    results.replaceChildren(messageItem('Search is unavailable. Check your connection and try again.'));
    return;
  }
  const query = searchInput.value.trim().toLowerCase(); // read after loading, so the latest text wins
  const matches = allPosts.filter((post) => post.text.toLowerCase().includes(query));

  if (!query) results.replaceChildren();
  else if (!matches.length) results.replaceChildren(messageItem('No results found'));
  else results.replaceChildren(...matches.map(resultItem));
}

searchButton.addEventListener('click', () => toggleSearch(true));
document.querySelector('.search-icon-close').addEventListener('click', () => toggleSearch(false));
searchInput.addEventListener('input', search);
document.querySelector('.search-form').addEventListener('submit', (event) => event.preventDefault());

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (page.classList.contains('active')) {
    toggleMenu(false);
    menuButton.focus();
  } else if (searchBox.classList.contains('search-active')) {
    toggleSearch(false);
  }
});

// Photos in a post open full-size
document.querySelectorAll('.page-content img').forEach((image) => {
  if (image.closest('a')) return;
  const link = document.createElement('a');
  link.href = image.src;
  image.replaceWith(link);
  link.append(image);
});

// Left and right arrow keys move between posts
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest('input, textarea, select')) return;
  if (searchBox.classList.contains('search-active')) return;
  const rel = { ArrowLeft: 'prev', ArrowRight: 'next' }[event.key];
  const link = rel && document.querySelector(`.page-nav a[rel="${rel}"]`);
  if (link) location.href = link.href;
});
