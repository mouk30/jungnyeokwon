(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.textContent = isOpen ? '메뉴' : '닫기';
      mobileNav.hidden = isOpen;
    });
    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileNav.hidden = true;
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '메뉴';
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        mobileNav.hidden = true;
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '메뉴';
        menuButton.focus();
      }
    });
  }

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const storyRows = [...document.querySelectorAll('[data-story-category]')];
  const count = document.querySelector('[data-story-count]');
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      let visible = 0;
      storyRows.forEach((row) => {
        row.hidden = selected !== '전체' && row.dataset.storyCategory !== selected;
        if (!row.hidden) visible += 1;
      });
      if (count) count.textContent = `${visible}편의 이야기`;
    });
  });

  const dataNode = document.querySelector('#search-data');
  const dialog = document.querySelector('#search-dialog');
  const searchInput = document.querySelector('#journal-search');
  const results = document.querySelector('[data-search-results]');
  const searchStatus = document.querySelector('[data-search-status]');
  let entries = [];
  if (dataNode) {
    try { entries = JSON.parse(dataNode.textContent || '[]'); } catch { entries = []; }
  }
  const normalize = (text) => text.toLocaleLowerCase('ko-KR').replace(/\s+/g, ' ').trim();
  function showResults() {
    if (!searchInput || !results || !searchStatus) return;
    const query = normalize(searchInput.value);
    const matches = entries.filter((entry) => normalize(`${entry.title} ${entry.category} ${entry.excerpt}`).includes(query));
    results.replaceChildren();
    matches.forEach((entry) => {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = entry.url;
      const category = document.createElement('small');
      category.textContent = entry.category;
      const title = document.createElement('b');
      title.textContent = entry.title;
      link.append(category, title);
      results.append(link);
    });
    searchStatus.textContent = matches.length ? `${matches.length}개의 콘텐츠를 찾았습니다.` : '검색 결과가 없습니다. 걷기, 식사, 수면, 제품 등의 단어로 다시 검색해보세요.';
  }
  document.querySelectorAll('[data-search-open]').forEach((button) => {
    button.addEventListener('click', () => {
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
        showResults();
        searchInput?.focus();
      } else {
        window.location.href = 'index.html#journal';
      }
    });
  });
  document.querySelector('[data-search-close]')?.addEventListener('click', () => dialog?.close());
  searchInput?.addEventListener('input', showResults);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });

  const productInput = document.querySelector('#product-search');
  const productItems = [...document.querySelectorAll('[data-product]')];
  const productEmpty = document.querySelector('[data-product-empty]');
  const productStatus = document.querySelector('[data-product-status]');
  productInput?.addEventListener('input', () => {
    const query = normalize(productInput.value);
    let visible = 0;
    productItems.forEach((item) => {
      item.hidden = !normalize(item.dataset.product || '').includes(query);
      if (!item.hidden) visible += 1;
    });
    if (productEmpty) productEmpty.hidden = visible > 0;
    if (productStatus) productStatus.textContent = `${visible}개 항목`;
  });
  const habits = [...document.querySelectorAll('[data-habit]')];
  const habitStatus = document.querySelector('[data-habit-status]');
  habits.forEach((input) => input.addEventListener('change', () => {
    const completed = habits.filter((item) => item.checked).length;
    if (habitStatus) habitStatus.textContent = completed ? `오늘 ${completed}가지 실천을 표시했습니다. 체크는 현재 화면에만 남으며 건강 평가에 사용되지 않습니다.` : '오늘 해본 일을 가볍게 체크해보세요. 개인 건강정보를 수집하지 않습니다.';
  }));
})();
