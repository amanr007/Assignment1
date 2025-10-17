function animateCounters() {
  const counters = document.querySelectorAll('#stats [data-count]');
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-count');
    let count = 0;
    const increment = target / 100;
    const updateCounter = () => {
      count += increment;
      if (count < target) {
        counter.textContent = Math.ceil(count);
        setTimeout(updateCounter, 20);
      } else {
        counter.textContent = target + (target === 100 ? '%' : '+');
      }
    };
    updateCounter();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const statsSection = document.getElementById('stats');
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  });
  observer.observe(statsSection);
});