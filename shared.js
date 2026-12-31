(function () {
const themeKey = 'pixel-plug-theme';
const navigation = [
  { name: 'Computers', sections: [['Laptops', 'laptops'], ['Desktops', 'desktops'], ['Monitors', 'monitors']] },
  { name: 'Peripherals', sections: [['Mice & Keyboards', 'mice-keyboards'], ['Earphones', 'earphones'], ['Laptop Bags', 'laptop-bags'], ['Flash Drives & Memory Cards', 'storage']] },
  { name: 'Gaming', sections: [['Sony', 'sony'], ['Gaming Accessories', 'gaming-accessories'], ['Gaming Chairs', 'gaming-chairs'], ['Gaming Desks', 'gaming-desks']] }
];
const icons = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  moon: '<path d="M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  phone: '<path d="M4 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c0 2-4 2-7 1C8 19 5 16 3 10 2 7 2 3 4 3Z"/>'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
}
function getProducts() {
  return typeof products !== 'undefined' && Array.isArray(products) ? products : [];
}
function productLink(product) {
  return product.category + '.html?product=' + encodeURIComponent(product.id);
}

window.pixelPlug = { getProducts, productLink };

// Build one header and footer for all pages.
const siteHeader = document.getElementById('siteHeader');
const siteFooter = document.getElementById('siteFooter');
let menuHTML = '';
for (const group of navigation) {
  menuHTML += '<div class="nav-group"><button type="button" class="nav-button" aria-expanded="false">' + group.name + ' <span aria-hidden="true">⌄</span></button><div class="dropdown" hidden>';
  for (const section of group.sections) {
    const current = document.body.dataset.category === section[1] ? ' aria-current="page"' : '';
    menuHTML += '<a href="' + section[1] + '.html"' + current + '>' + section[0] + '</a>';
  }
  menuHTML += '</div></div>';
}
siteHeader.innerHTML = '<div class="navbar container">' +
  '<a class="logo" href="index.html">Pixel <span>&amp;</span> Plug</a>' +
  '<nav class="nav-menu" aria-label="Main navigation">' + menuHTML + '</nav>' +
  '<div class="nav-actions"><button type="button" id="searchButton" class="icon-button" aria-label="Search products" aria-expanded="false" aria-controls="searchPanel">' + icon('search') + '</button>' +
  '<button type="button" id="themeButton" class="icon-button"></button></div>' +
  '<div id="searchPanel" class="search-panel" hidden><label for="searchInput">Search products</label><input id="searchInput" type="search" placeholder="Search by name..." autocomplete="off"><div id="searchResults" class="search-results" aria-live="polite"></div></div></div>';
siteFooter.innerHTML = '<div class="container footer-content"><div class="footer-links"><strong>Contact Us</strong>' +
  '<span class="footer-item">' + icon('email') + ' Email</span><span class="footer-item">' + icon('phone') + ' Phone</span>' +
  '<span>Instagram</span><span>Facebook</span></div><p>© 2026 · [Team Name]</p></div>';

const navButtons = document.querySelectorAll('.nav-button');
const searchButton = document.getElementById('searchButton');
const searchPanel = document.getElementById('searchPanel');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
function closeMenus() {
  for (const button of navButtons) {
    button.setAttribute('aria-expanded', 'false');
    button.nextElementSibling.hidden = true;
  }
}
function closeSearch() {
  searchPanel.hidden = true;
  searchButton.setAttribute('aria-expanded', 'false');
}
for (const button of navButtons) {
  button.addEventListener('click', function () {
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    closeMenus();
    closeSearch();
    if (!wasOpen) {
      button.setAttribute('aria-expanded', 'true');
      button.nextElementSibling.hidden = false;
    }
  });
}
searchButton.addEventListener('click', function () {
  const wasOpen = !searchPanel.hidden;
  closeMenus();
  closeSearch();
  if (!wasOpen) {
    searchPanel.hidden = false;
    searchButton.setAttribute('aria-expanded', 'true');
    searchInput.focus();
  }
});
document.addEventListener('click', function (event) {
  if (!siteHeader.contains(event.target)) { closeMenus(); closeSearch(); }
});
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    if (!searchPanel.hidden) searchButton.focus();
    for (const button of navButtons) {
      if (button.getAttribute('aria-expanded') === 'true') button.focus();
    }
    closeMenus(); closeSearch();
  }
});
searchInput.addEventListener('input', function () {
  const query = searchInput.value.trim().toLowerCase();
  searchResults.innerHTML = '';
  if (!query) return;
  const matches = getProducts().filter(function (product) {
    return product.name.toLowerCase().includes(query);
  });
  if (!matches.length) {
    searchResults.textContent = 'No products found.';
    return;
  }
  for (const product of matches) {
    const link = document.createElement('a');
    link.href = productLink(product);
    link.textContent = product.name;
    const price = document.createElement('small');
    price.textContent = product.price;
    link.appendChild(price);
    searchResults.appendChild(link);
  }
});
searchInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    const first = searchResults.querySelector('a');
    if (first) first.click();
  }
});

// Theme: localStorage first; URL fallback for local files or blocked storage.
const themeButton = document.getElementById('themeButton');
let storageAvailable = true;
let savedTheme = null;
try { savedTheme = localStorage.getItem(themeKey); } catch (error) { storageAvailable = false; }
const urlTheme = new URLSearchParams(location.search).get('theme');
let currentTheme = urlTheme === 'dark' || urlTheme === 'light' ? urlTheme : savedTheme;
function applyTheme(theme) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  document.body.classList.toggle('dark', currentTheme === 'dark');
  themeButton.innerHTML = icon(currentTheme === 'dark' ? 'sun' : 'moon');
  themeButton.setAttribute('aria-label', currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  try { localStorage.setItem(themeKey, currentTheme); } catch (error) { storageAvailable = false; }
}
applyTheme(currentTheme);
themeButton.addEventListener('click', function () {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  if (!storageAvailable || location.protocol === 'file:' || urlTheme) {
    try {
      const url = new URL(location.href);
      url.searchParams.set('theme', currentTheme);
      history.replaceState(null, '', url.href);
    } catch (error) { /* The current page still changes theme. */ }
  }
});
document.addEventListener('click', function (event) {
  if (storageAvailable && location.protocol !== 'file:') return;
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!/^[a-z0-9-]+\.html(?:[?#]|$)/i.test(href)) return;
  const url = new URL(href, location.href);
  if (currentTheme === 'dark' || urlTheme || !storageAvailable) url.searchParams.set('theme', currentTheme);
  else url.searchParams.delete('theme');
  link.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
});

})();
