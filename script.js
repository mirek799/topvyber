document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('catalog-search');
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');
  const resetButton = document.getElementById('reset-filters');

  let activeGroup = 'all';

  function updateCatalog() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const groups = (card.dataset.groups || '').split(/\s+/);
      const haystack = (card.dataset.search || card.textContent || '').toLowerCase();

      const matchesGroup = activeGroup === 'all' || groups.includes(activeGroup);
      const matchesQuery = !query || haystack.includes(query);
      const isVisible = matchesGroup && matchesQuery;

      card.style.display = isVisible ? '' : 'none';
      if (isVisible) {
        visibleCount += 1;
      }
    });

    if (resultsCount) {
      resultsCount.textContent = `Zobrazeno ${visibleCount} ze ${cards.length} doporučení`;
    }

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeGroup = btn.dataset.filter || 'all';
      updateCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', updateCatalog);
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      activeGroup = 'all';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((item) => {
        item.classList.toggle('is-active', item.dataset.filter === 'all');
      });
      updateCatalog();
    });
  }
});
