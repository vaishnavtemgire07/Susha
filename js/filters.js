/* ==========================================================================
   THE SUSHA WINES — Filtering Systems (Wine Collection, Mixology, Stockists)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Wine Collection Filter Tabs
  const collectionTabs = document.querySelectorAll('.collection-tab-btn');
  const collectionCards = document.querySelectorAll('.wine-catalog-card');

  if (collectionTabs.length > 0) {
    collectionTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        collectionTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.getAttribute('data-filter');

        collectionCards.forEach(card => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
          }
        });
      });
    });
  }

  // 2. Mixology Recipe Filter
  const cocktailSearch = document.getElementById('cocktail-search');
  const cocktailCards = document.querySelectorAll('.cocktail-recipe-card');

  if (cocktailSearch && cocktailCards.length > 0) {
    cocktailSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      cocktailCards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(query)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // 3. Stockist Retailers Filter
  const regionSelect = document.getElementById('retailer-region');
  const retailerCards = document.querySelectorAll('.retailer-store-card');

  if (regionSelect && retailerCards.length > 0) {
    regionSelect.addEventListener('change', (e) => {
      const selectedRegion = e.target.value;
      retailerCards.forEach(card => {
        if (selectedRegion === 'all' || card.getAttribute('data-region') === selectedRegion) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }
});
