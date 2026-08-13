// ==========================================
// 1. DIGITAL CLOCK (საათი)
// ==========================================
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  
  const ampm = hours >= 12 ? 'PM' : 'AM';
  
  hours = hours % 12;
  hours = hours ? hours : 12; 
  const formattedHours = String(hours).padStart(2, '0');

  const clockElement = document.getElementById('clock');
  if (clockElement) {
    clockElement.textContent = `${formattedHours}:${minutes}:${seconds} ${ampm}`;
  }
}

setInterval(updateClock, 1000);
updateClock();


// ==========================================
// 2. AUTOMATIC SLIDER (სლაიდერი)
// ==========================================
const slides = [
  "images/slide1.jpg",
  "images/slide2.jpg",
  "images/slide3.jpg",
  "images/slide4.jpg"
];

let currentIndex = 0;
let slideInterval = null;

const sliderContainer = document.getElementById('slider');
const slideImg = document.getElementById('slide-img');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dotsContainer');

// ინდიკატორის წერტილების შექმნა
if (dotsContainer) {
  dotsContainer.innerHTML = ''; // გასუფთავება
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
}

function updateSliderVisuals() {
  if (slideImg) {
    slideImg.src = slides[currentIndex];
  }
  
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSliderVisuals();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSliderVisuals();
}

function goToSlide(index) {
  currentIndex = index;
  updateSliderVisuals();
}

// 2.1 ავტომატური სლაიდი 5 წამში ერთხელ
function startAutoSlide() {
  stopAutoSlide(); // ყოველი შემთხვევისთვის ძველის გასუფთავება
  slideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

// 2.1 & 2.2 mouseenter / mouseleave
if (sliderContainer) {
  sliderContainer.addEventListener('mouseenter', stopAutoSlide);
  sliderContainer.addEventListener('mouseleave', startAutoSlide);
}

if (prevBtn) prevBtn.addEventListener('click', prevSlide);
if (nextBtn) nextBtn.addEventListener('click', nextSlide);

startAutoSlide();


// ==========================================
// 3. COUNTDOWN TIMER (მომდევნო ლექციამდე)
// ==========================================
const targetDate = new Date("August 14, 2026 20:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const difference = targetDate - now;

  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  if (difference <= 0) {
    document.getElementById('countdown').innerHTML = "<h3 style='color:#00d8ff;'>ლექცია დაიწყო!</h3>";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, '0');
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();