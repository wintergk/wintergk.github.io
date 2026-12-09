document.querySelector(".back-to-top")?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
});

const searchInput = document.querySelector('#global-search');
const searchResults = document.querySelector('#global-search-results');
const posts = JSON.parse(document.querySelector('#post-index')?.textContent || '[]');
searchInput?.addEventListener('input', () => {
  const term = searchInput.value.trim().toLocaleLowerCase();
  searchResults.replaceChildren();
  if (!term) return searchInput.setAttribute('aria-expanded', 'false');
  posts.filter((post) => `${post.title} ${post.content}`.toLocaleLowerCase().includes(term)).slice(0, 8).forEach((post) => {
    const li = document.createElement('li'); const a = document.createElement('a');
    a.href = post.url; a.textContent = post.title; li.append(a); searchResults.append(li);
  });
  searchInput.setAttribute('aria-expanded', 'true');
});
function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ko][data-en]').forEach((el) => { el.textContent = el.dataset[lang]; });
  if (searchInput) searchInput.placeholder = lang === 'ko' ? '이 블로그에서 검색' : 'Search this blog';
  const button = document.querySelector('[data-language-toggle]');
  if (button) button.textContent = lang === 'ko' ? 'English' : '한국어';
  const top = document.querySelector('.back-to-top');
  if (top) { top.title = lang === 'ko' ? '최상단으로 이동' : 'Back to top'; top.setAttribute('aria-label', top.title); }
  localStorage.setItem('blog-language', lang);
}
document.querySelector('[data-language-toggle]')?.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ko' ? 'en' : 'ko'));
setLanguage(localStorage.getItem('blog-language') || 'ko');
