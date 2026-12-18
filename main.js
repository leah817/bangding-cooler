/* Bangding Technology - shared scripts */

// ---- WhatsApp configuration ----
// WhatsApp number kept in link only (not displayed on page)
var WHATSAPP_NUMBER = '8613549823119';
var WHATSAPP_URL = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' +
  encodeURIComponent('Hello Bangding Technology, I would like to know more about your products.');

// 给所有带 data-whatsapp 的元素设置跳转链接
document.addEventListener('DOMContentLoaded', function () {
  var waElements = document.querySelectorAll('[data-whatsapp]');
  waElements.forEach(function (el) {
    el.href = WHATSAPP_URL;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  // 移动端菜单
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // 产品页分类 tab
  var tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-tab');
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.classList.toggle('active', panel.id === target);
      });
    });
  });

  // 产品图缩略图切换
  document.querySelectorAll('.thumb').forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      var gallery = thumb.closest('.product-gallery');
      var mainImg = gallery.querySelector('.main-img');
      mainImg.src = thumb.getAttribute('data-src');
      gallery.querySelectorAll('.thumb').forEach(function (t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });

  // 联系表单（静态站：打开邮件客户端）
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = fd.get('name') || '';
      var email = fd.get('email') || '';
      var subject = fd.get('subject') || '';
      var message = fd.get('message') || '';
      var body = 'Name: ' + name + '%0D%0AEmail: ' + email + '%0D%0A%0D%0A' + message;
      window.location.href = 'mailto:sales@bangdingcooler.com?subject=' +
        encodeURIComponent('Website inquiry: ' + subject) + '&body=' + body;
      var success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    });
  }
});
