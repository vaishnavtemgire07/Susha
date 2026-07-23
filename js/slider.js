/* ==========================================================================
   THE SUSHA WINES — Interactive Wine Reserve Carousel Engine
   ========================================================================== */

const wineData = [
  {
    name: "Pomegranate Reserve Cuvée",
    collection: "Grand Reserve 2023",
    image: "images/bottle_pomegranate.png",
    abv: "12.5%",
    vintage: "2023",
    sweetness: "Dry Rosé",
    description: "Crafted exclusively from hand-selected, residue-free pomegranates grown in our Nashik orchards. Aged 14 months in French oak barrels to reveal rich ruby layers of dark berries, velvet tannin structure, and a lingering cocoa finish.",
    aroma: "Crushed Pomegranate, Black Currant, Toasted Oak",
    pairing: "Truffle Risotto, Herb-Roasted Lamb, Dark Chocolate Tart"
  },
  {
    name: "Wild Jamun Vintage Cuvée",
    collection: "Limited Botanical Harvest",
    image: "images/bottle_jamun.png",
    abv: "13.0%",
    vintage: "2022",
    sweetness: "Medium Dry",
    description: "Harvested from heritage wild Jamun groves across Maharashtra. Rich in antioxidants with a striking royal violet hue, vibrant acidity, subtle spice notes, and a silk-smooth mouthfeel.",
    aroma: "Wild Blackberry, Black Pepper, Plum Blossom",
    pairing: "Aged Gouda, Grilled Venison, Spiced Plum Glaze"
  },
  {
    name: "Golden Mahua Botanical Wine",
    collection: "Ancestral Nectar Edition",
    image: "images/bottle_pomegranate.png",
    abv: "11.5%",
    vintage: "2024",
    sweetness: "Off-Dry White",
    description: "Fermented from wild-harvested Mahua blossoms sourced sustainably from tribal forest communities. A golden elixir boasting honeysuckle warmth, elderflower lift, and citrus rind freshness.",
    aroma: "Wild Honey, Jasmine, Caramelized Fig",
    pairing: "Seared Scallops, Goat Cheese Crostini, Thai Green Curry"
  },
  {
    name: "Royal Strawberry Brut Sparkler",
    collection: "Celebration Vintage",
    image: "images/bottle_jamun.png",
    abv: "11.0%",
    vintage: "2023",
    sweetness: "Brut Sparkler",
    description: "Meticulously crafted using the traditional méthode champenoise with sun-ripened farm strawberries. Crisp, refined effervescence with vibrant strawberry mousse and elegant minerality.",
    aroma: "Wild Strawberry, Brioche, Meyer Lemon",
    pairing: "Fresh Oysters, Artisanal Charcuterie, Strawberry Pavlova"
  }
];

let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('wine-showcase');
  if (!container) return;

  const wineImg = container.querySelector('.wine-bottle-img');
  const wineName = container.querySelector('.wine-name');
  const wineColl = container.querySelector('.wine-collection');
  const wineDesc = container.querySelector('.wine-description');
  const wineAbv = container.querySelector('.spec-abv');
  const wineVintage = container.querySelector('.spec-vintage');
  const wineSweetness = container.querySelector('.spec-sweetness');
  const wineAroma = container.querySelector('.wine-aroma');

  const prevBtn = container.querySelector('.prev-wine');
  const nextBtn = container.querySelector('.next-wine');
  const dotsContainer = container.querySelector('.wine-dots');

  // Render dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    wineData.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.className = `wine-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => updateWine(idx));
      dotsContainer.appendChild(dot);
    });
  }

  function updateWine(index) {
    currentIndex = index;
    const item = wineData[currentIndex];

    // Fade animation out
    container.style.opacity = '0.7';

    setTimeout(() => {
      if (wineImg) wineImg.src = item.image;
      if (wineName) wineName.innerText = item.name;
      if (wineColl) wineColl.innerText = item.collection;
      if (wineDesc) wineDesc.innerText = item.description;
      if (wineAbv) wineAbv.innerText = item.abv;
      if (wineVintage) wineVintage.innerText = item.vintage;
      if (wineSweetness) wineSweetness.innerText = item.sweetness;
      if (wineAroma) wineAroma.innerText = item.aroma;

      // Update active dot
      if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.wine-dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
      }

      container.style.opacity = '1';
    }, 200);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const newIdx = (currentIndex - 1 + wineData.length) % wineData.length;
      updateWine(newIdx);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const newIdx = (currentIndex + 1) % wineData.length;
      updateWine(newIdx);
    });
  }
});
