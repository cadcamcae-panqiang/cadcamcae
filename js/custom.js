/*-------------------------------------------------------------------------------
  PRE LOADER - 快速淡出并增加超时兜底，避免外部资源阻塞导致白屏
-------------------------------------------------------------------------------*/
(function () {
  var hidden = false;

  function hidePreloader() {
    if (hidden) return;
    hidden = true;
    if (window.jQuery) {
      window.jQuery('.preloader').fadeOut(350);
    } else {
      var el = document.querySelector('.preloader');
      if (el) el.style.display = 'none';
    }
  }

  if (window.jQuery) {
    window.jQuery(document).ready(function () {
      setTimeout(hidePreloader, 150);
    });
    window.jQuery(window).on('load', hidePreloader);
  } else {
    document.addEventListener('DOMContentLoaded', hidePreloader);
  }

  // 兜底：无论资源加载快慢，最多 600ms 必然隐藏遮罩
  setTimeout(hidePreloader, 600);
})();
