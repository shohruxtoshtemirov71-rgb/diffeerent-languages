const bars = document.querySelectorAll('.level span');

window.addEventListener('scroll', () => {
  bars.forEach(bar => {
    const pos = bar.getBoundingClientRect().top;
    const screen = window.innerHeight;

    if (pos < screen) {
      bar.style.width = bar.dataset.width;
    }
  });
});