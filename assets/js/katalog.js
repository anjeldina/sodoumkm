let defaultCardsOrder = [];

function openDetailModal(title, price, shop, location, desc, category) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalPrice').innerText = price;
  document.getElementById('modalShop').innerText = shop;
  document.getElementById('modalLocation').innerText = location;
  document.getElementById('modalDesc').innerText = desc;
  document.getElementById('modalCategoryBadge').innerText = category;
  
  const cleanWaText = encodeURIComponent('Halo ' + shop + ', saya melihat produk "' + title + '" (' + price + ') di Katalog SODO UMKM DIGITAL dan berminat untuk memesan.');
  document.getElementById('modalWhatsAppBtn').href = 'https://wa.me/6289503400939?text=' + cleanWaText;

  const modal = document.getElementById('productDetailModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeDetailModal() {
  const modal = document.getElementById('productDetailModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const padukuhanFilter = document.getElementById('padukuhanFilter');
  const sortFilter = document.getElementById('sortFilter');
  const chipButtons = document.querySelectorAll('.cat-pill');
  const resetBtn = document.getElementById('resetBtn');
  const productGrid = document.getElementById('productGrid');
  const noResultsState = document.getElementById('noResultsState');

  let cards = Array.from(document.querySelectorAll('#productGrid .product-card'));
  defaultCardsOrder = cards.slice();

  cards.forEach(function(card) {
    const cardBody = Array.from(card.children).find(function(child) {
      return child.querySelector('h3') && child.querySelector('p');
    });
    const actionArea = cardBody ? cardBody.lastElementChild : null;
    const image = card.querySelector('img');
    const description = card.querySelector('p');
    const title = card.getAttribute('data-name') || '';
    const shop = card.getAttribute('data-shop') || '';

    if (!cardBody || !actionArea || !image || !description || !title || !shop) {
      console.error('Kartu produk tidak memiliki data detail yang diperlukan.', card);
      return;
    }

    const contactLink = Array.from(card.querySelectorAll('a[href]')).find(function(link) {
      return (link.getAttribute('href') || '').startsWith('https://wa.me/');
    });
    const message = 'Halo, saya ingin memesan ' + title + ' dari ' + shop + ' melalui Katalog UMKM Sodo.';
    const whatsappUrl = contactLink
      ? contactLink.href
      : 'https://wa.me/6289503400939?text=' + encodeURIComponent(message);
    const detailParams = new URLSearchParams({
      produk: title,
      pemilik: shop,
      deskripsi: description.textContent.trim(),
      gambar: image.getAttribute('src') || '',
      whatsapp: whatsappUrl
    });
    const detailLink = document.createElement('a');

    detailLink.className = 'w-full py-2 px-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors text-center';
    detailLink.href = 'daftar-umkm.html?' + detailParams.toString();
    detailLink.setAttribute('aria-label', 'Lihat detail ' + title);
    detailLink.textContent = 'Detail';

    actionArea.className = 'mt-space-md pt-space-xs';
    actionArea.replaceChildren(detailLink);
  });

  let currentQuery = '';
  let currentPadukuhan = 'all';
  let currentCategory = 'all';
  let currentSort = 'popular';

  function filterAndSort() {
    let visibleCount = 0;
    let matched = [];

    cards.forEach(function(card) {
      const cat = (card.getAttribute('data-category') || '').toLowerCase();
      const padukuhan = (card.getAttribute('data-padukuhan') || '').toLowerCase();
      const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
      const name = (card.getAttribute('data-name') || '').toLowerCase();
      const shop = (card.getAttribute('data-shop') || '').toLowerCase();

      const matchQuery = !currentQuery || keywords.indexOf(currentQuery) !== -1 || name.indexOf(currentQuery) !== -1 || shop.indexOf(currentQuery) !== -1;
      const matchPadukuhan = (currentPadukuhan === 'all') || (padukuhan === currentPadukuhan);
      const matchCategory = (currentCategory === 'all') || (cat === currentCategory);

      if (matchQuery && matchPadukuhan && matchCategory) {
        card.classList.remove('hidden');
        matched.push(card);
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    // Sorting
    if (currentSort === 'price-asc') {
      matched.sort(function(a, b) { return parseInt(a.getAttribute('data-price') || 0) - parseInt(b.getAttribute('data-price') || 0); });
    } else if (currentSort === 'price-desc') {
      matched.sort(function(a, b) { return parseInt(b.getAttribute('data-price') || 0) - parseInt(a.getAttribute('data-price') || 0); });
    } else if (currentSort === 'latest') {
      matched.reverse();
    } else {
      matched.sort(function(a, b) { return defaultCardsOrder.indexOf(a) - defaultCardsOrder.indexOf(b); });
    }

    matched.forEach(function(card) { productGrid.appendChild(card); });

    // Counter
    document.querySelectorAll('.dynamic-product-count').forEach(function(el) { el.textContent = visibleCount; });

    // Empty state
    if (noResultsState) {
      if (visibleCount === 0) {
        noResultsState.classList.remove('hidden');
        noResultsState.classList.add('flex');
      } else {
        noResultsState.classList.add('hidden');
        noResultsState.classList.remove('flex');
      }
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      currentQuery = e.target.value.toLowerCase().trim();
      filterAndSort();
    });
  }

  if (padukuhanFilter) {
    padukuhanFilter.addEventListener('change', function(e) {
      currentPadukuhan = e.target.value.toLowerCase();
      filterAndSort();
    });
  }

  if (sortFilter) {
    sortFilter.addEventListener('change', function(e) {
      currentSort = e.target.value;
      filterAndSort();
    });
  }

  chipButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      chipButtons.forEach(function(b) {
        b.classList.remove('bg-primary-container', 'text-on-primary', 'shadow-[0_2px_8px_rgba(27,77,62,0.18)]');
        b.classList.add('bg-surface-container-low', 'text-on-surface-variant');
      });
      btn.classList.add('bg-primary-container', 'text-on-primary', 'shadow-[0_2px_8px_rgba(27,77,62,0.18)]');
      btn.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
      currentCategory = btn.getAttribute('data-cat') || 'all';
      filterAndSort();
    });
  });

  function resetAll() {
    if (searchInput) searchInput.value = '';
    if (padukuhanFilter) padukuhanFilter.value = 'all';
    if (sortFilter) sortFilter.value = 'popular';
    currentQuery = '';
    currentPadukuhan = 'all';
    currentCategory = 'all';
    currentSort = 'popular';
    if (chipButtons.length > 0) chipButtons[0].click();
  }

  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  const resetEmptyBtn = document.getElementById('resetEmptyFilterBtn');
  if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetAll);

  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) closeDetailModal();
    });
  }

  // URL parameters check
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  const padukuhanParam = urlParams.get('padukuhan');
  const qParam = urlParams.get('q');

  if (qParam && searchInput) {
    searchInput.value = qParam;
    currentQuery = qParam.toLowerCase().trim();
  }
  if (padukuhanParam && padukuhanFilter) {
    padukuhanFilter.value = padukuhanParam.toLowerCase();
    currentPadukuhan = padukuhanParam.toLowerCase();
  }
  if (catParam) {
    let found = false;
    chipButtons.forEach(function(b) {
      if (b.getAttribute('data-cat') === catParam) {
        b.click();
        found = true;
      }
    });
    if (!found) filterAndSort();
  } else {
    filterAndSort();
  }
});