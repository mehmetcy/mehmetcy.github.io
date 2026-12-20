(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });
  }

  var header = document.querySelector('.site-header');
  var bar = document.querySelector('.progress-bar');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      // devir ışığı: okunan kısım kadar segment yanar
      var p = h > 0 ? Math.min(y / h, 1) : 0;
      bar.style.clipPath = 'inset(0 ' + ((1 - p) * 100).toFixed(2) + '% 0 0)';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Kartları görünür olunca yumuşakça göster
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.post-card').forEach(function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
