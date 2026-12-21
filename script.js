/* =====================
   MOBILE MENU
===================== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');

function closeSidebar() {
  mobileMenu?.classList.remove('active');
  overlay?.classList.remove('active');
}

hamburger?.addEventListener('click', () => {
  mobileMenu.classList.add('active');
  overlay.classList.add('active');
});

closeMenu?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);


/* =====================
   SEARCH DROPDOWN
===================== */
const searchInput = document.getElementById('mobileSearchInput');
const dropdown = document.getElementById('searchDropdown');

const suggestions = [
  "UGG Tazz", "Adidas Samba", "Nike Air Force", "New Balance 550",
  "Converse Chuck 70", "Dr. Martens", "UGG Boots", "Jordan 1",
  "Timberland Boots", "Puma Suede"
];

if (searchInput && dropdown) {

  searchInput.addEventListener('input', function (e) {
    e.stopPropagation();
    const value = this.value.trim().toLowerCase();
    dropdown.innerHTML = '';

    if (!value) {
      dropdown.style.display = 'none';
      return;
    }

    suggestions
      .filter(item => item.toLowerCase().includes(value))
      .forEach(item => {
        const div = document.createElement('div');
        div.textContent = item;
        div.addEventListener('click', () => {
          searchInput.value = item;
          dropdown.style.display = 'none';
        });
        dropdown.appendChild(div);
      });

    dropdown.style.display = dropdown.children.length ? 'block' : 'none';
  });

  document.addEventListener('click', e => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });
}


//  HERO SLIDER (INFINITE)
const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dot");

if (slider && dots.length) {
  let index = 1;
  const total = dots.length;

  // Clone first and last slides for seamless loop
  const firstSlide = slider.children[0].cloneNode(true);
  const lastSlide = slider.children[total - 1].cloneNode(true);
  slider.appendChild(firstSlide);
  slider.insertBefore(lastSlide, slider.children[0]);

  slider.style.transform = `translateX(-${index * 100}%)`;

  function updateDots() {
    dots.forEach(d => d.classList.remove("active"));
    dots[(index - 1 + total) % total].classList.add("active");
  }

  function move() {
    slider.style.transition = "transform 0.6s ease";
    slider.style.transform = `translateX(-${index * 100}%)`;
    updateDots();
  }

  slider.addEventListener("transitionend", () => {
    if (index === 0) {
      slider.style.transition = "none";
      index = total;
      slider.style.transform = `translateX(-${index * 100}%)`;
    }
    if (index === total + 1) {
      slider.style.transition = "none";
      index = 1;
      slider.style.transform = `translateX(-${index * 100}%)`;
    }
  });

  let auto = setInterval(() => {
    index++;
    move();
  }, 4000);

  function resetAuto() {
    clearInterval(auto);
    auto = setInterval(() => {
      index++;
      move();
    }, 4000);
  }

  /* TOUCH */
  let startX = 0;
  let isDragging = false;

  slider.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
    isDragging = true;
    clearInterval(auto);
  });

  slider.addEventListener("touchend", e => {
    if (!isDragging) return;
    const diff = startX - e.changedTouches[0].clientX;
    if (diff > 50) index++;
    if (diff < -50) index--;
    move();
    resetAuto();
    isDragging = false;
  });

  /* MOUSE */
  slider.addEventListener("mousedown", e => {
    startX = e.clientX;
    isDragging = true;
    clearInterval(auto);
  });

  slider.addEventListener("mouseup", e => {
    if (!isDragging) return;
    const diff = startX - e.clientX;
    if (diff > 50) index++;
    if (diff < -50) index--;
    move();
    resetAuto();
    isDragging = false;
  });

  slider.addEventListener("mouseleave", () => {
    isDragging = false;
  });
}



const track = document.getElementById('track');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const line = document.querySelector('.line');

let index = 0;
const totalCards = track.children.length;

function updateSlider() {
  const cardWidth = track.children[0].offsetWidth + 20; // Card + Gap
  const visibleCards = window.innerWidth > 768 ? 4 : 1;
  const maxIndex = totalCards - visibleCards;

  if (index > maxIndex) index = maxIndex;
  if (index < 0) index = 0;

  // Slide effect
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  // Bottom line logic
  const movePercentage = (index / maxIndex) * 100;
  line.style.left = `${movePercentage > 0 ? (movePercentage * 0.7) : 0}%`;

  // Disable arrows if at ends
  prevBtn.classList.toggle('disabled', index === 0);
  nextBtn.classList.toggle('disabled', index === maxIndex);
}

nextBtn.addEventListener('click', () => {
  const maxIndex = totalCards - (window.innerWidth > 768 ? 4 : 1);
  if (index < maxIndex) {
    index++;
    updateSlider();
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateSlider();
  }
});

// Auto slide for mobile
setInterval(() => {
  if (window.innerWidth <= 768) {
    index = (index + 1) % totalCards;
    updateSlider();
  }
}, 3500);

// Window resize update
window.addEventListener('resize', updateSlider);
// Initialize on load
updateSlider();
// outOfficeSlider 
const outOfficeSlider = document.querySelector(".swiper-image");

let isDown = false;
let startX;
let scrollStart;

/* LEFT MOUSE BUTTON PRESS START */
outOfficeSlider.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return; // only left button
  isDown = true;
  startX = e.clientX;
  scrollStart = outOfficeSlider.scrollLeft;
});

/* MOUSE LEFT BUTTON RELEASE */
document.addEventListener("mouseup", () => {
  isDown = false;
});

/* MOUSE LEAVE SLIDER */
outOfficeSlider.addEventListener("mouseleave", () => {
  isDown = false;
});

/* MOUSE MOVE (ONLY WHEN LEFT BUTTON PRESS) */
outOfficeSlider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const moveX = e.clientX - startX;

  // natural direction
  outOfficeSlider.scrollLeft = scrollStart - moveX;
});

/* MOBILE TOUCH SUPPORT */
let touchStartX, touchScroll;

outOfficeSlider.addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
  touchScroll = outOfficeSlider.scrollLeft;
});

outOfficeSlider.addEventListener("touchmove", (e) => {
  const moveX = e.touches[0].clientX - touchStartX;
  outOfficeSlider.scrollLeft = touchScroll - moveX;
});

// test slide 

(function () {

  const testTrack = document.querySelector(".test-contant");
  let testItems = document.querySelectorAll(".test-item");

  // clone items for infinite loop
  testItems.forEach(item => {
    testTrack.appendChild(item.cloneNode(true));
  });

  let testIndex = 0;
  let testItemWidth = testItems[0].offsetWidth + 24; // gap included

  function updateTestWidth() {
    testItemWidth = testItems[0].offsetWidth + 24;
  }

  function testSlideNext() {
    testIndex++;
    testTrack.style.transform = `translateX(-${testIndex * testItemWidth}px)`;

    if (testIndex >= testItems.length) {
      setTimeout(() => {
        testTrack.style.transition = "none";
        testIndex = 0;
        testTrack.style.transform = "translateX(0)";
        requestAnimationFrame(() => {
          testTrack.style.transition = "transform 0.5s ease";
        });
      }, 500);
    }
  }

  window.addEventListener("resize", updateTestWidth);

  setInterval(testSlideNext, 2500);

})();

