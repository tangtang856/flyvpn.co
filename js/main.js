// FlyVPN.co - 轻量原生 JavaScript (无任何外部依赖，极速秒开)

document.addEventListener('DOMContentLoaded', () => {
  // 1. 移动端菜单折叠切换
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      siteNav.classList.toggle('open');
      const isOpen = siteNav.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // 2. 原生 FAQ 手风琴展开与收起
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const parent = q.parentElement;
      const answer = parent.querySelector('.faq-answer');
      if (answer) {
        const isHidden = answer.style.display === 'none';
        answer.style.display = isHidden ? 'block' : 'none';
      }
    });
  });

  // 3. 导航栏「联络我们」点击与失焦关闭
  const contactBtn = document.getElementById('navContactBtn');
  const contactWrapper = document.querySelector('.nav-contact-wrapper');
  if (contactBtn && contactWrapper) {
    contactBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      contactWrapper.classList.toggle('active');
      const isActive = contactWrapper.classList.contains('active');
      contactBtn.setAttribute('aria-expanded', isActive);
    });

    document.addEventListener('click', (e) => {
      if (!contactWrapper.contains(e.target)) {
        contactWrapper.classList.remove('active');
        contactBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
});
