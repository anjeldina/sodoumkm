document.addEventListener('DOMContentLoaded', function() {
  const searchInput = document.getElementById('searchInput');
  const padukuhanButtons = document.querySelectorAll('.filter-padukuhan');
  const kategoriButtons = document.querySelectorAll('.filter-cat');
  const sortSelect = document.getElementById('sortSelect');
  const cards = Array.from(document.querySelectorAll('.umkm-card'));
  const visibleCount = document.getElementById('visibleCount');
  const noResultsState = document.getElementById('noResultsState');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  let currentPadukuhan = 'all';
  let currentKategori = 'all';
  let currentQuery = '';

  function filterAndSortCards() {
    let matchedCards = [];

    cards.forEach(function(card) {
      const padukuhan = card.getAttribute('data-padukuhan') || '';
      const kategori = card.getAttribute('data-kategori') || '';
      const keywords = card.getAttribute('data-keywords') || '';

      const matchPadukuhan = (currentPadukuhan === 'all') || (padukuhan.toLowerCase() === currentPadukuhan.toLowerCase());
      const matchKategori = (currentKategori === 'all') || (kategori.toLowerCase().indexOf(currentKategori.toLowerCase()) !== -1);
      const matchQuery = !currentQuery || keywords.toLowerCase().indexOf(currentQuery.toLowerCase()) !== -1;

      if (matchPadukuhan && matchKategori && matchQuery) {
        card.classList.remove('hidden');
        matchedCards.push(card);
      } else {
        card.classList.add('hidden');
      }
    });

    if (visibleCount) visibleCount.textContent = matchedCards.length;

    if (noResultsState) {
      if (matchedCards.length === 0) {
        noResultsState.classList.remove('hidden');
        noResultsState.classList.add('flex');
      } else {
        noResultsState.classList.add('hidden');
        noResultsState.classList.remove('flex');
      }
    }
  }

  padukuhanButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      padukuhanButtons.forEach(function(b) {
        b.classList.remove('bg-primary-container', 'text-on-primary', 'active');
        b.classList.add('bg-surface-container-low', 'text-on-surface-variant');
      });
      btn.classList.add('bg-primary-container', 'text-on-primary', 'active');
      btn.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
      currentPadukuhan = btn.getAttribute('data-filter');
      filterAndSortCards();
    });
  });

  kategoriButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      kategoriButtons.forEach(function(b) {
        b.classList.remove('bg-primary', 'text-on-primary', 'active');
        b.classList.add('bg-surface-container-low', 'text-on-surface-variant');
      });
      btn.classList.add('bg-primary', 'text-on-primary', 'active');
      btn.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
      currentKategori = btn.getAttribute('data-cat');
      filterAndSortCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      currentQuery = e.target.value.trim();
      filterAndSortCards();
    });
  }

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function() {
      if (searchInput) searchInput.value = '';
      currentQuery = '';
      currentPadukuhan = 'all';
      currentKategori = 'all';

      padukuhanButtons.forEach(function(b, idx) {
        if (idx === 0) {
          b.classList.add('bg-primary-container', 'text-on-primary', 'active');
          b.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
        } else {
          b.classList.remove('bg-primary-container', 'text-on-primary', 'active');
          b.classList.add('bg-surface-container-low', 'text-on-surface-variant');
        }
      });

      kategoriButtons.forEach(function(b, idx) {
        if (idx === 0) {
          b.classList.add('bg-primary', 'text-on-primary', 'active');
          b.classList.remove('bg-surface-container-low', 'text-on-surface-variant');
        } else {
          b.classList.remove('bg-primary', 'text-on-primary', 'active');
          b.classList.add('bg-surface-container-low', 'text-on-surface-variant');
        }
      });

      filterAndSortCards();
    });
  }

  const productParams = new URLSearchParams(window.location.search);
  const productName = productParams.get('produk');
  if (productName) {
    const owner = productParams.get('pemilik');
    const description = productParams.get('deskripsi');
    const imagePath = productParams.get('gambar') || '';
    const whatsappUrl = productParams.get('whatsapp') || '';
    const isSafeImagePath = /^assets\/images\/[\w.-]+$/.test(imagePath)
      || /^https:\/\/lh3\.googleusercontent\.com\/[\w./?=&%-]+$/.test(imagePath);
    const isSafeWhatsappUrl = /^https:\/\/wa\.me\/\d+(?:\?[^\s]*)?$/.test(whatsappUrl);
    const detailSection = document.getElementById('selectedProductDetail');
    const productNameElement = document.getElementById('selectedProductName');
    const productImage = document.getElementById('selectedProductImage');
    const imageFallback = document.getElementById('selectedProductImageFallback');
    const whatsappButton = document.getElementById('selectedProductWhatsApp');

    if (!owner || !description || !isSafeImagePath || !isSafeWhatsappUrl
        || !detailSection || !productNameElement || !productImage || !imageFallback || !whatsappButton) {
      console.error('Detail produk UMKM tidak dapat ditampilkan karena datanya tidak lengkap atau tidak valid.');
    } else {
      productNameElement.textContent = productName;
      document.getElementById('selectedProductOwner').textContent = owner;
      document.getElementById('selectedProductDescription').textContent = description;
      productImage.addEventListener('error', function() {
        productImage.classList.add('hidden');
        imageFallback.classList.remove('hidden');
        imageFallback.classList.add('flex');
      }, { once: true });
      productImage.src = imagePath;
      productImage.alt = 'Foto produk ' + productName;
      whatsappButton.href = whatsappUrl;
      Array.from(detailSection.parentElement.children).forEach(function(section) {
        if (section !== detailSection) section.classList.add('hidden');
      });
      detailSection.classList.remove('hidden');
    }
  }

  // URL parameters check
  const urlParams = new URLSearchParams(window.location.search);
  const padukuhanParam = urlParams.get('padukuhan');
  const sektorParam = urlParams.get('sektor') || urlParams.get('kategori');

  if (padukuhanParam) {
    padukuhanButtons.forEach(function(b) {
      if (b.getAttribute('data-filter').toLowerCase() === padukuhanParam.toLowerCase()) {
        b.click();
      }
    });
  }
  if (sektorParam) {
    kategoriButtons.forEach(function(b) {
      if (b.getAttribute('data-cat').toLowerCase().indexOf(sektorParam.toLowerCase()) !== -1) {
        b.click();
      }
    });
  }
});