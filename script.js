// Home Page Alert Function
function showMessage() {
  alert("Welcome to SpeedX Motors! 🚗💨");
}

// Contact Form Function
function sendMessage() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon.`);
  
  // Clear the form after submission
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
  
  return false; // Prevent page reload
}

// Car Details Data
const carDatabase = {
  'x1': {
    name: 'SpeedX X1',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'The SpeedX X1 redefines luxury sedans with its revolutionary design and cutting-edge technology. Experience unparalleled comfort and performance.',
    specs: {
      engine: '3.0L V6 Turbo',
      horsepower: '450 HP',
      acceleration: '4.2s 0-100 km/h',
      topspeed: '280 km/h',
      transmission: '8-Speed Automatic',
      drivetrain: 'All-Wheel Drive'
    },
    features: [
      'Premium Leather Interior',
      '21-inch Alloy Wheels',
      'Panoramic Sunroof',
      'Advanced Safety Suite',
      '12.3-inch Touchscreen',
      'Wireless Charging',
      '360° Camera System',
      'Adaptive Cruise Control'
    ],
    price: '$85,000'
  },
  
  'gtr': {
    name: 'SpeedX GTR',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Unleash the beast within. The SpeedX GTR combines raw power with sophisticated engineering for the ultimate driving experience.',
    specs: {
      engine: '4.0L V8 Twin-Turbo',
      horsepower: '650 HP',
      acceleration: '3.1s 0-100 km/h',
      topspeed: '330 km/h',
      transmission: '7-Speed Dual Clutch',
      drivetrain: 'Rear-Wheel Drive'
    },
    features: [
      'Carbon Fiber Body',
      'Racing Seats with Alcantara',
      'Track Performance Mode',
      'Launch Control System',
      'Brembo Braking System',
      'Sport Exhaust',
      'Digital Cockpit',
      'Performance Suspension'
    ],
    price: '$145,000'
  },
  
  'aero': {
    name: 'SpeedX Aero',
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    description: 'Lightweight, aerodynamic, and incredibly fast. The Aero represents the pinnacle of sports car engineering and design.',
    specs: {
      engine: '2.5L Flat-4 Turbo',
      horsepower: '350 HP',
      acceleration: '4.8s 0-100 km/h',
      topspeed: '260 km/h',
      transmission: '6-Speed Manual',
      drivetrain: 'All-Wheel Drive'
    },
    features: [
      'Lightweight Carbon Frame',
      'Aerodynamic Body Kit',
      'Sport-Tuned Suspension',
      'Premium Audio System',
      'Heated Seats',
      'Smart Key System',
      'LED Headlights',
      'Rear Spoiler'
    ],
    price: '$62,000'
  }
};

// Show Car Details Modal
function showCarDetails(carId) {
  const car = carDatabase[carId];
  const modal = document.getElementById('carModal');
  const modalContent = document.getElementById('modalContent');
  
  if (car) {
    modalContent.innerHTML = `
      <div class="car-details">
        <img src="${car.image}" alt="${car.name}">
        <div class="car-info">
          <h2>${car.name}</h2>
          <p>${car.description}</p>
          
          <div class="car-specs">
            <div class="spec-item">
              <div class="spec-value">${car.specs.engine}</div>
              <div class="spec-label">Engine</div>
            </div>
            <div class="spec-item">
              <div class="spec-value">${car.specs.horsepower}</div>
              <div class="spec-label">Power</div>
            </div>
            <div class="spec-item">
              <div class="spec-value">${car.specs.acceleration}</div>
              <div class="spec-label">0-100 km/h</div>
            </div>
            <div class="spec-item">
              <div class="spec-value">${car.specs.topspeed}</div>
              <div class="spec-label">Top Speed</div>
            </div>
            <div class="spec-item">
              <div class="spec-value">${car.specs.transmission}</div>
              <div class="spec-label">Transmission</div>
            </div>
            <div class="spec-item">
              <div class="spec-value">${car.specs.drivetrain}</div>
              <div class="spec-label">Drivetrain</div>
            </div>
          </div>
          
          <div class="features">
            <h3>Key Features</h3>
            <ul>
              ${car.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
          </div>
          
          <div class="price">Starting at ${car.price}</div>
          
          <button class="test-drive-btn" onclick="scheduleTestDrive('${car.name}')">
            Schedule Test Drive
          </button>
        </div>
      </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }
}

// Close Modal
function closeModal() {
  const modal = document.getElementById('carModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Schedule Test Drive Function
function scheduleTestDrive(carName) {
  alert(`Thank you! We'll contact you to schedule a test drive for the ${carName}.`);
  closeModal();
}

// Close modal when clicking outside content
window.onclick = function(event) {
  const modal = document.getElementById('carModal');
  if (event.target === modal) {
    closeModal();
  }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// Scroll Animation: Reveal elements when visible
const hiddenElements = document.querySelectorAll('.hidden');

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  hiddenElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Lightbox (Popup Image Viewer) for Gallery
function initGalleryLightbox() {
  const galleryImages = document.querySelectorAll('.gallery-grid img');

  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      const overlay = document.createElement('div');
      overlay.classList.add('overlay');

      const fullImg = document.createElement('img');
      fullImg.src = img.src;
      fullImg.classList.add('popup-img');

      overlay.appendChild(fullImg);
      document.body.appendChild(overlay);

      overlay.addEventListener('click', () => {
        overlay.remove();
      });
    });
  });
}

// Initialize gallery lightbox when page loads
document.addEventListener('DOMContentLoaded', function() {
  if (document.querySelector('.gallery-grid')) {
    initGalleryLightbox();
  }
});