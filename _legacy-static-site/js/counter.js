(function () {
  function animateNumber(el) {
    var target = parseFloat(el.getAttribute('data-count-to'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var elapsed = timestamp - start;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(target * eased);
      el.textContent = value + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  function primeRing(ring) {
    var circle = ring.querySelector('.stat__ring-value');
    var track = ring.querySelector('.stat__ring-track');
    if (!circle || !track) return;
    var r = parseFloat(circle.getAttribute('r'), 10);
    var circumference = 2 * Math.PI * r;
    circle.style.strokeDasharray = circumference.toFixed(2);
    circle.style.strokeDashoffset = circumference.toFixed(2);
    ring.setAttribute('data-circumference', circumference.toFixed(2));
  }

  function revealRing(ring) {
    var circle = ring.querySelector('.stat__ring-value');
    if (!circle) return;
    var percent = parseFloat(ring.getAttribute('data-percent'), 10) || 0;
    var circumference = parseFloat(ring.getAttribute('data-circumference'), 10) || 0;
    var offset = circumference * (1 - percent / 100);
    window.requestAnimationFrame(function () {
      circle.style.strokeDashoffset = offset.toFixed(2);
    });
  }

  function init() {
    var stats = document.querySelectorAll('.stat');
    if (!stats.length) return;

    stats.forEach(function (stat) {
      var ring = stat.querySelector('.stat__ring');
      if (ring) primeRing(ring);
    });

    var handled = new WeakSet();

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || handled.has(entry.target)) return;
          handled.add(entry.target);
          var number = entry.target.querySelector('.stat__number');
          var ring = entry.target.querySelector('.stat__ring');
          if (number) animateNumber(number);
          if (ring) revealRing(ring);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    stats.forEach(function (stat) {
      observer.observe(stat);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
