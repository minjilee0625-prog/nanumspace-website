(function () {
  var LOGO_MARK =
    '<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<circle cx="9" cy="16" r="3.4" fill="currentColor"/>' +
    '<circle cx="23" cy="9" r="3.4" fill="var(--data-accent)"/>' +
    '<circle cx="23" cy="23" r="3.4" fill="currentColor"/>' +
    '<path d="M11.8 14.6 20.6 10.4M11.8 17.4 20.6 21.6" stroke="rgba(255,255,255,0.3)" stroke-width="1.4" stroke-linecap="round"/>' +
    '</svg>';

  function render() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var year = new Date().getFullYear();

    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container">' +
      '<div class="site-footer__grid">' +
      '<div>' +
      '<div class="site-footer__brand">' +
      LOGO_MARK +
      '<span>NANUMSPACE</span>' +
      '</div>' +
      '<p class="site-footer__desc">디지털 기술과 의학 전문성을 통합해 글로벌 헬스케어 혁신을 이끄는 AI 기반 임상시험 전문기업입니다.</p>' +
      '</div>' +
      '<div>' +
      '<h4>바로가기</h4>' +
      '<div class="site-footer__list">' +
      '<a href="about.html">회사소개</a>' +
      '<a href="services.html">사업/서비스</a>' +
      '<a href="research.html">연구/실적</a>' +
      '<a href="careers.html">채용/문의</a>' +
      '</div>' +
      '</div>' +
      '<div>' +
      '<h4>서비스</h4>' +
      '<div class="site-footer__list">' +
      '<a href="services.html#clinical-gpt">Clinical GPT SaaS</a>' +
      '<a href="services.html#metory-s24">METORY S24</a>' +
      '<a href="services.html#rwe-analytics">RWE Analytics</a>' +
      '</div>' +
      '</div>' +
      '<div>' +
      '<h4>Contact</h4>' +
      '<div class="site-footer__list">' +
      '<a href="mailto:contact@nanumspace.com">contact@nanumspace.com</a>' +
      '<span>서울특별시</span>' +
      '<a href="careers.html#contact-form">문의 폼 바로가기</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="site-footer__bottom">' +
      '<span>&copy; ' +
      year +
      ' NANUM SPACE Inc. All rights reserved.</span>' +
      '<span>사업자등록번호 000-00-00000</span>' +
      '</div>' +
      '</div>';
  }

  render();
})();
