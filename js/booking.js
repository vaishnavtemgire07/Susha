/* ==========================================================================
   THE SUSHA WINES — Vineyard Tasting Reservation System
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('tasting-booking-form');
  if (!bookingForm) return;

  const packageSelect = document.getElementById('booking-package');
  const guestsInput = document.getElementById('booking-guests');
  const dateInput = document.getElementById('booking-date');
  const totalPriceEl = document.getElementById('booking-total');
  const modalConfirm = document.getElementById('booking-confirmation-modal');

  const prices = {
    "estate-flight": 45,
    "sommelier-masterclass": 85,
    "sunset-picnic": 120
  };

  function calculateTotal() {
    const pkg = packageSelect.value;
    const count = parseInt(guestsInput.value, 10) || 1;
    const pricePerPerson = prices[pkg] || 45;
    const total = count * pricePerPerson;
    if (totalPriceEl) {
      totalPriceEl.innerText = `$${total} USD`;
    }
  }

  if (packageSelect) packageSelect.addEventListener('change', calculateTotal);
  if (guestsInput) guestsInput.addEventListener('input', calculateTotal);

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pkgName = packageSelect.options[packageSelect.selectedIndex].text;
    const dateVal = dateInput.value || "Selected Date";
    const guestsVal = guestsInput.value;
    const totalVal = totalPriceEl ? totalPriceEl.innerText : "";

    alert(`Reservation Confirmed!\n\nPackage: ${pkgName}\nDate: ${dateVal}\nGuests: ${guestsVal}\nTotal: ${totalVal}\n\nWe look forward to hosting you at The Susha Wines!`);
    bookingForm.reset();
    calculateTotal();
  });
});

