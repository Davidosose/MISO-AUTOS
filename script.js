/* NavMenu */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");
const navbar = document.querySelector('.navbar');

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

/* Navbar Scroll Effect */
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* Scroll Animation Observer */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all elements with fade-in classes when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-up, .fade-in-scale');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
});

/* Search Functionality */
const searchIcon = document.getElementById('searchIcon');
const searchModal = document.getElementById('searchModal');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const carsGrid = document.getElementById('carsGrid');
const categoryTags = document.querySelectorAll('.category-tag');

// Fleet data aligned with actual items in rent.html
const carData = [
  // Sedans
  { name: 'Toyota Camry 2014', category: 'sedans', description: 'Comfortable and efficient. Perfect for city rides or business trips.', price: 80000 },
  { name: 'Lexus ES350 2014', category: 'sedans', description: 'Luxury sedan with smooth performance and refined comfort.', price: 100000 },

  // SUVs
  { name: 'Toyota Prado 2019', category: 'suvs', description: 'Rugged, reliable, and stylish. Perfect for road trips or official use', price: 150000 },
  { name: 'Toyota Prado 2020', category: 'suvs', description: 'Modern design with smooth performance. Great balance of comfort and strength.', price: 150000 },
  { name: 'Toyota Prado 2022', category: 'suvs', description: 'Updated luxury, advanced safety, and powerful drive for long journeys.', price: 200000 },
  { name: 'Toyota Prado 2024', category: 'suvs', description: 'Latest generation Prado  unmatched comfort, tech, and prestige.', price: 500000 },
  { name: 'Lexus GX460 2017', category: 'suvs', description: 'Luxury SUV with off-road capability. A true statement of class.', price: 200000 },
  { name: 'Mercedes Benz ML350 2014', category: 'suvs', description: 'German engineering with style and performance. A comfortable executive ride.', price: 350000 },
  { name: 'Toyota Land Cruiser 2020', category: 'suvs', description: 'Bold, powerful, and built to handle any terrain in style.', price: 400000 },
  { name: 'Toyota Land Cruiser 2023', category: 'suvs', description: 'The latest Land Cruiser  iconic, luxurious, and tough.', price: 500000 },
  { name: 'Mercedes Benz GLE 450', category: 'suvs', description: 'Luxury at its finest. Spacious, powerful, and fitted with advanced tech.', price: 700000 },
  { name: 'Toyota Highlander 2018', category: 'suvs', description: 'Family-friendly SUV with space, comfort, and a smooth ride.', price: 150000 },

  // Vans & Buses (kept minimal as placeholders)
  { name: 'Mercedes Sprinter', category: 'vans', description: 'Spacious, ideal for groups.' },
  { name: 'Toyota Hiace', category: 'vans', description: 'Reliable transport for business.' }
];

// Open search modal
searchIcon.addEventListener('click', () => {
  searchModal.classList.add('active');
  searchInput.focus();
  displayAllCars();
});

// Close search modal
closeSearch.addEventListener('click', () => {
  searchModal.classList.remove('active');
  searchInput.value = '';
});

// Close modal when clicking outside
searchModal.addEventListener('click', (e) => {
  if (e.target === searchModal) {
    searchModal.classList.remove('active');
    searchInput.value = '';
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && searchModal.classList.contains('active')) {
    searchModal.classList.remove('active');
    searchInput.value = '';
  }
});

// Search functionality
searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();
  if (query === '') {
    displayAllCars();
  } else {
    searchCars(query);
  }
});

// Category filter
categoryTags.forEach(tag => {
  tag.addEventListener('click', () => {
    const category = tag.dataset.category;
    filterByCategory(category);
    
    // Update active state
    categoryTags.forEach(t => t.classList.remove('active'));
    tag.classList.add('active');
  });
});

function displayAllCars() {
  carsGrid.innerHTML = '';
  carData.forEach(car => {
    const carElement = createCarElement(car);
    carsGrid.appendChild(carElement);
  });
}

function searchCars(query) {
  const filteredCars = carData.filter(car => 
    car.name.toLowerCase().includes(query) ||
    car.category.toLowerCase().includes(query) ||
    car.description.toLowerCase().includes(query)
  );
  
  displayFilteredCars(filteredCars);
}

function filterByCategory(category) {
  const filteredCars = carData.filter(car => car.category === category);
  displayFilteredCars(filteredCars);
}

function displayFilteredCars(cars) {
  carsGrid.innerHTML = '';
  
  if (cars.length === 0) {
    carsGrid.innerHTML = '<div class="no-results">No cars found matching your search.</div>';
    return;
  }
  
  cars.forEach(car => {
    const carElement = createCarElement(car);
    carsGrid.appendChild(carElement);
  });
}

function formatNairaCompact(amount) {
  try { return new Intl.NumberFormat('en-NG').format(amount); } catch (_) { return String(amount); }
}

function createCarElement(car) {
  const carDiv = document.createElement('div');
  carDiv.className = 'car-item';
  carDiv.innerHTML = `
    <h4>${car.name}</h4>
    <p>${car.description}</p>
    <div class="meta-row">
      <span class="category">${car.category.charAt(0).toUpperCase() + car.category.slice(1)}</span>
      ${car.price ? `<span class="price">₦${formatNairaCompact(car.price)} / day</span>` : ''}
    </div>
  `;
  
  // Add click handler: go to rent page with category and name in query string
  carDiv.addEventListener('click', () => {
    const params = new URLSearchParams({ category: car.category, q: car.name });
    window.location.href = `./rent.html?${params.toString()}#rental`;
  });
  
  return carDiv;
}

/* BackgroundSlider */
const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === index);
    
    // Reset and animate hero text elements for the active slide
    if (i === index) {
      const heroElements = s.querySelectorAll('.fade-in-up');
      heroElements.forEach((el, elIndex) => {
        el.classList.remove('visible');
        setTimeout(() => {
          el.classList.add('visible');
        }, elIndex * 200); // Stagger the animations
      });
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// auto-slide every 5 seconds
setInterval(nextSlide, 5000);
showSlide(currentSlide);



/* Services */
const serviceSlides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const container = document.getElementById("carousel");

let currentServiceIndex = 0;

function showServiceSlide(index) {
  container.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
  currentServiceIndex = index;
}

dots.forEach(dot => {
  dot.addEventListener("click", () => {
    showServiceSlide(parseInt(dot.dataset.index));
  });
});

// auto-slide every 5s
setInterval(() => {
  let nextIndex = (currentServiceIndex + 1) % serviceSlides.length;
  showServiceSlide(nextIndex);
}, 5000);

/* Payment */
document.getElementById("paymentForm")?.addEventListener("submit", function(e){
  e.preventDefault();
  
  let name = document.getElementById("name").value;
  let amount = document.getElementById("amount").value;
  let details = document.getElementById("details").value;

  let message = `Hello, I want to confirm my payment.%0A%0AName: ${name}%0AAmount Paid: ${amount}%0ADetails: ${details}%0A%0AI will attach my payment proof below.`;
  
  let phone = "2349129378349"; 
  let url = `https://wa.me/${phone}?text=${message}`;
  window.open(url, "_blank");
});
 const showBankBtn = document.getElementById("showBankBtn");
  const bankDetails = document.getElementById("bankDetails");

  showBankBtn.addEventListener("click", () => {
    if (bankDetails.style.display === "none") {
      bankDetails.style.display = "block";
      showBankBtn.textContent = "Hide Bank Details"; // change button text
    } else {
      bankDetails.style.display = "none";
      showBankBtn.textContent = "Show Bank Details"; // revert text
    }
  });
 