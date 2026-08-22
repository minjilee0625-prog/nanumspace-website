(function () {
  function initAccordion() {
    var items = document.querySelectorAll('.accordion-item');
    items.forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      var panel = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;
      var inner = panel.querySelector('.accordion-panel__inner');

      trigger.addEventListener('click', function () {
        var isOpen = item.getAttribute('data-open') === 'true';
        items.forEach(function (other) {
          if (other !== item) {
            other.setAttribute('data-open', 'false');
            other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
            other.querySelector('.accordion-panel').style.height = '0px';
          }
        });

        if (isOpen) {
          item.setAttribute('data-open', 'false');
          trigger.setAttribute('aria-expanded', 'false');
          panel.style.height = '0px';
        } else {
          item.setAttribute('data-open', 'true');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.height = inner.offsetHeight + 'px';
        }
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = form.querySelector('#cf-name').value.trim();
      var email = form.querySelector('#cf-email').value.trim();
      var type = form.querySelector('#cf-type').value;
      var message = form.querySelector('#cf-message').value.trim();

      var body =
        '이름: ' + name + '\n' + '이메일: ' + email + '\n' + '문의유형: ' + type + '\n\n' + message;

      var mailto =
        'mailto:contact@nanumspace.com?subject=' +
        encodeURIComponent('[웹사이트 문의] ' + type) +
        '&body=' +
        encodeURIComponent(body);

      window.location.href = mailto;
    });
  }

  function init() {
    initAccordion();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
