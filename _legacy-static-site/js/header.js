(function () {
  var NAV_ITEMS = [
    { key: 'home', label: '홈', href: 'index.html' },
    { key: 'about', label: '회사소개', href: 'about.html' },
    { key: 'services', label: '사업/서비스', href: 'services.html' },
    { key: 'research', label: '연구/실적', href: 'research.html' },
    { key: 'careers', label: '채용/문의', href: 'careers.html' }
  ];

  var LOGO_MARK =
    '<svg class="site-header__logo-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<circle cx="9" cy="16" r="3.4" fill="var(--accent)"/>' +
    '<circle cx="23" cy="9" r="3.4" fill="var(--data-accent)"/>' +
    '<circle cx="23" cy="23" r="3.4" fill="var(--accent)"/>' +
    '<path d="M11.8 14.6 20.6 10.4M11.8 17.4 20.6 21.6" stroke="var(--border-strong)" stroke-width="1.4" stroke-linecap="round"/>' +
    '</svg>';

  function currentPage() {
    return document.body.getAttribute('data-page') || 'home';
  }

  function buildDesktopNav(active) {
    return NAV_ITEMS.map(function (item) {
      var current = item.key === active ? ' aria-current="page"' : '';
      return (
        '<a class="site-nav__link" href="' +
        item.href +
        '"' +
        current +
        '>' +
        item.label +
        '</a>'
      );
    }).join('');
  }

  function buildDrawerNav(active) {
    return NAV_ITEMS.map(function (item) {
      var current = item.key === active ? ' aria-current="page"' : '';
      return (
        '<a class="mobile-drawer__link" href="' +
        item.href +
        '"' +
        current +
        '>' +
        item.label +
        '</a>'
      );
    }).join('');
  }

  function render() {
    var host = document.getElementById('site-header');
    if (!host) return;
    var active = currentPage();

    host.className = 'site-header';
    host.innerHTML =
      '<div class="container site-header__bar">' +
      '<a class="site-header__logo" href="index.html">' +
      LOGO_MARK +
      '<span>NANUMSPACE</span>' +
      '</a>' +
      '<nav class="site-nav" aria-label="주요 메뉴">' +
      buildDesktopNav(active) +
      '</nav>' +
      '<div class="site-header__actions">' +
      '<a class="btn btn-primary" href="careers.html#contact-form">문의하기</a>' +
      '<button class="nav-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobile-drawer">' +
      '<span class="nav-toggle__bar"><span></span><span></span><span></span></span>' +
      '</button>' +
      '</div>' +
      '</div>';

    var drawer = document.createElement('div');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-drawer';
    drawer.setAttribute('data-open', 'false');
    drawer.innerHTML =
      '<div class="mobile-drawer__scrim" data-drawer-scrim></div>' +
      '<div class="mobile-drawer__panel" role="dialog" aria-modal="true" aria-label="모바일 메뉴">' +
      '<button class="mobile-drawer__close" type="button" aria-label="메뉴 닫기">' +
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<nav aria-label="모바일 메뉴">' +
      buildDrawerNav(active) +
      '</nav>' +
      '<a class="btn btn-primary" href="careers.html#contact-form">문의하기</a>' +
      '</div>';
    document.body.appendChild(drawer);

    var toggle = host.querySelector('.nav-toggle');
    var closeBtn = drawer.querySelector('.mobile-drawer__close');
    var scrim = drawer.querySelector('[data-drawer-scrim]');

    function openDrawer() {
      drawer.setAttribute('data-open', 'true');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.setAttribute('data-open', 'false');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', function () {
      var isOpen = drawer.getAttribute('data-open') === 'true';
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    closeBtn.addEventListener('click', closeDrawer);
    scrim.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('.mobile-drawer__link').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.getAttribute('data-open') === 'true') {
        closeDrawer();
      }
    });
  }

  render();
})();
