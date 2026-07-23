/* ==========================================================================
   THE SUSHA WINES — Age Gate Verification Module
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const ageModal = document.getElementById('age-verification-modal');
  const btnYes = document.getElementById('age-yes');
  const btnNo = document.getElementById('age-no');

  if (!ageModal || !btnYes || !btnNo) return;

  // Check if age is already verified
  const isVerified = localStorage.getItem('susha_wines_age_verified');

  if (isVerified === 'true') {
    ageModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  } else {
    ageModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  btnYes.addEventListener('click', () => {
    localStorage.setItem('susha_wines_age_verified', 'true');
    ageModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  });

  btnNo.addEventListener('click', () => {
    alert('You must be of legal drinking age to view The Susha Wines website.');
    window.location.href = 'https://www.google.com';
  });
});

