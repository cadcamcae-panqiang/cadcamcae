/* cadcamcae.cn — Lightweight Vanilla JS (Zero jQuery dependency) */
(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  var navToggle = document.querySelector('[data-nav-toggle]');
  var navMenu = document.querySelector('[data-nav-menu]');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var expanded = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Audience Switcher Tabs (Homepage)
  var tabButtons = document.querySelectorAll('[data-tab-target]');
  if (tabButtons.length) {
    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-tab-target');
        tabButtons.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        document.querySelectorAll('[data-tab-panel]').forEach(function (panel) {
          panel.classList.toggle('active', panel.getAttribute('data-tab-panel') === targetId);
        });
      });
    });
  }

  // 3. Restrained Scroll Reveal (IntersectionObserver)
  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealItems.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  // 4. Copy to Clipboard Helper
  function copyText(text, statusEl) {
    function showDone(msg) {
      if (statusEl) statusEl.textContent = msg;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showDone('已复制到剪贴板');
        },
        function () {
          fallbackCopy(text, showDone);
        }
      );
    } else {
      fallbackCopy(text, showDone);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      cb('已复制到剪贴板');
    } catch (e) {
      cb('请手动复制：qiang.pan@cadcamcae.cn');
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy-text');
      var statusId = btn.getAttribute('data-copy-status');
      copyText(text, statusId ? document.getElementById(statusId) : null);
    });
  });

  // 5. Contact Form Mailto Composer
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    var lastSummary = '';
    var feedback = document.getElementById('contactFeedback');
    var copyFormBtn = document.getElementById('copyFormContentBtn');
    var copyFormToast = document.getElementById('copyFormToast');

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('contactName').value.trim();
      var org = document.getElementById('contactOrg').value.trim();
      var phone = document.getElementById('contactPhone').value.trim();
      var email = document.getElementById('contactEmail').value.trim();
      var topic = document.getElementById('contactTopic').value;
      var msg = document.getElementById('contactMessage').value.trim();

      var subject = '官网咨询【' + topic + '】- ' + name + (org ? '（' + org + '）' : '');
      lastSummary = [
        '咨询方向：' + topic,
        '姓名：' + name,
        '单位：' + org,
        '电话/微信：' + phone,
        '邮箱：' + email,
        '详细需求：',
        msg
      ].join('\n');

      if (feedback) feedback.style.display = 'block';
      if (copyFormToast) copyFormToast.textContent = '';

      window.location.href =
        'mailto:qiang.pan@cadcamcae.cn?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(lastSummary);
    });

    if (copyFormBtn) {
      copyFormBtn.addEventListener('click', function () {
        if (lastSummary) copyText(lastSummary, copyFormToast);
      });
    }
  }
})();
