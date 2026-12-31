const slides = [
  { title: 'Explore our laptop collection', button: 'Shop Laptops', category: 'laptops', image: 'images/banners/laptops.svg', alt: 'Laptop with a red and navy screen' },
  { title: 'Upgrade your desktop setup', button: 'Shop Desktops', category: 'desktops', image: 'images/banners/desktops.svg', alt: 'Desktop computer with red lighting' },
  { title: 'Discover a clearer view', button: 'Shop Monitors', category: 'monitors', image: 'images/banners/monitors.svg', alt: 'Monitor with a red and navy screen' },
  { title: 'Level up your gaming setup', button: 'Shop Gaming Accessories', category: 'gaming-accessories', image: 'images/banners/gaming.svg', alt: 'Gaming controller' }
];
let slideIndex = 0;
const slideDots = document.getElementById('slideDots');
for (let i = 0; i < slides.length; i++) {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'slide-dot';
  dot.setAttribute('aria-label', 'Slide ' + (i + 1));
  dot.addEventListener('click', function () { showSlide(i); });
  slideDots.appendChild(dot);
}
function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  const slide = slides[slideIndex];
  document.getElementById('slideTitle').textContent = slide.title;
  document.getElementById('slideButtonText').textContent = slide.button;
  document.getElementById('slideLink').href = slide.category + '.html';
  document.getElementById('slideImage').src = slide.image;
  document.getElementById('slideImage').alt = slide.alt;
  for (let i = 0; i < slides.length; i++) {
    slideDots.children[i].setAttribute('aria-current', i === slideIndex ? 'true' : 'false');
  }
}
document.getElementById('previousSlide').addEventListener('click', function () { showSlide(slideIndex - 1); });
document.getElementById('nextSlide').addEventListener('click', function () { showSlide(slideIndex + 1); });
showSlide(0);

const bestSellers = pixelPlug.getProducts().filter(function (product) {
  return product.bestSeller === true;
}).slice(0, 8);
const bestSellersGrid = document.getElementById('bestSellers');
if (bestSellers.length === 0) {
  const message = document.createElement('p');
  message.className = 'empty-message';
  message.textContent = 'No products available';
  bestSellersGrid.appendChild(message);
}
for (const product of bestSellers) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = pixelPlug.productLink(product);
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name;
  const name = document.createElement('span');
  name.className = 'name';
  name.textContent = product.name;
  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = product.price;
  card.append(image, name, price);
  bestSellersGrid.appendChild(card);
}
