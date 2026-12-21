// Sodo UMKM Digital Platform - Core Interactive Scripts
document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initToast();
  initHeaderScroll();
});

// Mobile Drawer Navigation
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined text-[24px]">close</span>';
    } else {
      menu.classList.add('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined text-[24px]">menu</span>';
    }
  });

  // Close when clicked outside
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !btn.contains(e.target) && !menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined text-[24px]">menu</span>';
    }
  });

  // Auto-close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1280 && !menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      btn.innerHTML = '<span class="material-symbols-outlined text-[24px]">menu</span>';
    }
  });
}

// Header Shadow & Backdrop on Scroll
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-md');
    } else {
      header.classList.remove('shadow-md');
    }
  });
}

// Toast Notification System
function initToast() {
  if (document.getElementById('sodoToast')) return;
  const toast = document.createElement('div');
  toast.id = 'sodoToast';
  toast.className = 'fixed bottom-6 right-6 z-[9999] flex items-center gap-2 px-4 py-3 rounded-2xl bg-primary text-on-primary font-label-md text-sm shadow-2xl transition-all duration-300 transform translate-y-20 opacity-0 pointer-events-none';
  toast.innerHTML = `
    <span class="material-symbols-outlined text-[20px] text-primary-fixed" id="sodoToastIcon">check_circle</span>
    <span id="sodoToastMsg">Berhasil!</span>
  `;
  document.body.appendChild(toast);
}

function showToast(message, icon = 'check_circle') {
  const toast = document.getElementById('sodoToast');
  const msgEl = document.getElementById('sodoToastMsg');
  const iconEl = document.getElementById('sodoToastIcon');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  if (iconEl) iconEl.textContent = icon;

  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.add('translate-y-20', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 2800);
}