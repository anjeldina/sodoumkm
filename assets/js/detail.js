function changeThumbnail(btn, imgAlt) {
  const img = btn.querySelector('img');
  const mainImg = document.getElementById('mainProductImage');
  if (mainImg && img) {
    mainImg.src = img.src;
    if (imgAlt) mainImg.setAttribute('data-alt', imgAlt);
  }
  
  const allBtns = document.querySelectorAll('.thumb-btn');
  allBtns.forEach(function(b) {
    b.classList.remove('active', 'ring-2', 'ring-primary', 'ring-offset-2');
    b.classList.add('opacity-70');
  });
  
  btn.classList.add('active', 'ring-2', 'ring-primary', 'ring-offset-2');
  btn.classList.remove('opacity-70');
}

let isSaved = false;
function toggleSaveProduct() {
  isSaved = !isSaved;
  const saveIcon = document.getElementById('saveIcon');
  const saveText = document.getElementById('saveText');
  const saveBtn = document.getElementById('saveProductBtn');

  if (isSaved) {
    saveIcon.textContent = 'bookmark';
    saveIcon.style.fontVariationSettings = "'FILL' 1";
    saveText.textContent = 'Tersimpan';
    saveBtn.classList.add('bg-primary-fixed', 'text-primary');
    saveBtn.classList.remove('bg-surface-container-low');
    if (typeof showToast === 'function') {
      showToast('Produk berhasil disimpan ke daftar favorit!', 'bookmark');
    }
  } else {
    saveIcon.textContent = 'bookmark_border';
    saveIcon.style.fontVariationSettings = "'FILL' 0";
    saveText.textContent = 'Simpan Produk';
    saveBtn.classList.remove('bg-primary-fixed');
    saveBtn.classList.add('bg-surface-container-low');
    if (typeof showToast === 'function') {
      showToast('Produk dihapus dari daftar favorit.', 'bookmark_border');
    }
  }
}

function shareProductLink() {
  const shareData = {
    title: 'Anyaman Keranjang Besek Bambu Halus - SODO UMKM DIGITAL',
    text: 'Lihat produk anyaman bambu alami berkualitas dari Pengrajin Bambu Mulyo, Padukuhan Grogol, Kalurahan Sodo!',
    url: window.location.href
  };

  const feedbackSpan = document.getElementById('shareFeedbackText');

  if (navigator.share) {
    navigator.share(shareData).catch(function() {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href).then(function() {
      if (feedbackSpan) {
        feedbackSpan.textContent = 'Link Disalin!';
        setTimeout(function() {
          feedbackSpan.textContent = 'Bagikan Produk';
        }, 2500);
      }
      if (typeof showToast === 'function') {
        showToast('Tautan produk berhasil disalin ke clipboard!', 'content_copy');
      }
    });
  }
}