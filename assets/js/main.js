(function () {
  const root = document.documentElement;
  const THEME_KEY = 'mingju-theme';

  // 1. Theme initialization & toggle
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  // 2. Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  // 3. Copy email button
  const emailBtn = document.getElementById('copy-email');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const email = emailBtn.getAttribute('data-copy');
      if (navigator.clipboard && email) {
        navigator.clipboard.writeText(email).then(() => {
          showToast('Email copied: ' + email);
        });
      }
    });
  }

  // 4. Copy Xiaohongshu handle on click (while also supporting link)
  const xhsBtn = document.getElementById('xhs-pill');
  if (xhsBtn) {
    xhsBtn.addEventListener('click', () => {
      const handle = xhsBtn.getAttribute('data-handle');
      if (navigator.clipboard && handle) {
        navigator.clipboard.writeText(handle).catch(() => {});
        showToast('已复制小红书昵称：' + handle);
      }
    });
  }

  // 5. Publication filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const pubItems = document.querySelectorAll('.pub-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      pubItems.forEach((item) => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // 6. BibTeX toggle & copy
  document.querySelectorAll('.bibtex-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const box = document.getElementById(targetId);
      if (!box) return;
      const isOpen = box.classList.toggle('open');
      btn.classList.toggle('active', isOpen);
    });
  });

  document.querySelectorAll('.bibtex-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pre = btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent.trim()).then(() => {
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        showToast('BibTeX copied to clipboard');
        setTimeout(() => (btn.textContent = orig), 1600);
      });
    });
  });

  // 7. Figure lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-title');
  const lbClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('open');
  }

  document.querySelectorAll('.pub-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const img = thumb.querySelector('img');
      const title = thumb.getAttribute('data-title') || img.alt || '';
      if (!lightbox || !lbImg || !img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCap) lbCap.textContent = title;
      lightbox.classList.add('open');
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();
