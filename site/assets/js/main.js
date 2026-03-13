document.querySelectorAll('a[href="YOUR_REFERRAL_LINK"]').forEach((link) => {
  link.addEventListener('click', () => {
    // Replace with your analytics call if needed.
    console.log('Affiliate CTA clicked');
  });
});
