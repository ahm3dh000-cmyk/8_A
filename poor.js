// السكرول لاين
window.addEventListener('scroll', function() {
  const scrollLine = document.querySelector('.scroll-line');
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollLine.style.width = scrollPercent + '%';
});
// ==================================================================================

