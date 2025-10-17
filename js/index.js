// Add scrolled class to navbar when user scrolls
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('mainNavbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Testimonials data starts

document.addEventListener("DOMContentLoaded", async () => {
  const carouselInner = document.getElementById("testimonialCarouselInner");

  const res = await fetch("https://randomuser.me/api/?results=5");
  const data = await res.json();
  const users = data.results;

  const messages = [
    "Amazing food and great service!",
    "Loved the coffee and atmosphere!",
    "Everything was fresh and delicious!",
    "A wonderful place to hang out with friends!",
    "Fantastic flavors and quick service!"
  ];

  users.forEach((user, i) => {
    const stars = "★".repeat(5);
    const div = document.createElement("div");
    div.classList.add("carousel-item");
    if (i === 0) div.classList.add("active");

    div.innerHTML = `
      <div class="testimonial-box text-center p-4">
        <img src="${user.picture.large}" class="rounded-circle mb-3" alt="user" width="90" height="90">
        <h5 class="mb-1">${user.name.first} ${user.name.last}</h5>
        <p class="text-muted small mb-2">${user.location.country}</p>
        <div class="stars mb-2">${stars}</div>
        <p class="mb-0">${messages[i]}</p>
      </div>
    `;
    carouselInner.appendChild(div);
  });
});


        
        // Testimonials data ends

        // Add to cart functionality

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(buttonElement) {
    const card = buttonElement.closest('.card');
    const id = card.getAttribute('data-product-id');
    const name = card.getAttribute('data-product-name');
    const priceElement = card.querySelector('[data-product-price]');
    const price = parseFloat(priceElement.getAttribute('data-product-price'));

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} has been added to your cart!`);
}

// add to cart functionality ends

// reservation form validation contact.html starts 

document.getElementById('reservationForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  if (this.checkValidity()) {
    alert('Reservation submitted successfully!'); // Replace with backend submission
    this.reset();
  } else {
    this.classList.add('was-validated');
  }
});


// reservation form validation contact.html ends 

// index.html burger making animation starts here

document.addEventListener('DOMContentLoaded', () => {
  const pattySelect = document.getElementById('patty');
  const toppingSelect = document.getElementById('topping');
  const burgerImage = document.getElementById('burger-image');
  const burgerDescription = document.getElementById('burger-description');

  const updateBurger = () => {
    const patty = pattySelect.value;
    const topping = toppingSelect.value;
    burgerDescription.textContent = `${patty.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())} Patty with ${topping.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}`;
    // Update image based on selection (use placeholder or real images)
    burgerImage.src = `./images/burger-${patty}.jpg`; // Ensure you have images like burger-black-bean.jpg
  };

  pattySelect?.addEventListener('change', updateBurger);
  toppingSelect?.addEventListener('change', updateBurger);
});

// index.html burger making animation ends here


// index.html counter starts here

document.addEventListener('DOMContentLoaded', () => {
  const countdownDate = new Date('2025-11-01T18:00:00').getTime();
  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    if (distance < 0) {
      clearInterval(countdownInterval);
      document.getElementById('countdown').innerHTML = '<p class="text-muted">Event has started!</p>';
      return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
  };
  const countdownInterval = setInterval(updateCountdown, 1000);
});

// index.html counter ends here
