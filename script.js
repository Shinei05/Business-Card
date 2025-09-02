const card = document.querySelector('.card');

// Handle click events
card.addEventListener('click', (e) => {
  if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.social-icon')) {
    return;
  }
  
  card.classList.toggle('is-flipped');
});

// Handle touch events for mobile
let touchStartX = 0;
let touchEndX = 0;

card.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

card.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe left - flip to back
      card.classList.add('is-flipped');
    } else {
      // Swipe right - flip to front
      card.classList.remove('is-flipped');
    }
  }
}

// Add keyboard support for accessibility
document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    card.classList.toggle('is-flipped');
  }
});

// Prevent card flip when clicking on interactive elements
const interactiveElements = card.querySelectorAll('a, button, .social-icons a');
interactiveElements.forEach(element => {
  element.addEventListener('click', (e) => {
    e.stopPropagation();
  });
});
