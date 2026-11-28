// 1. Live Clock in the "Right Now" card
function updateClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;

  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

updateClock();
setInterval(updateClock, 1000);

// 2. Gallery Slideshow inside the "Images" folder
const slides = [
  {
    src: "Images/bhargav.jpeg",
    caption: "Sri Sita Rama Lakshmana Swamy Darshan"
  },
  {
    src: "Images/photo2.jpeg",
    caption: "Sacred Temple Rajagopuram"
  },
  {
    src: "Images/photo3.jpeg",
    caption: "Sri Maha Ganapathi Festival Decoration"
  },
  {
    src: "Images/photo4.jpeg",
    caption: "Sri Anjaneya Swamy Alankaram"
  },
  {
    src: "Images/photo5.jpeg",
    caption: "Special Utsavam & Temple Poster"
  }
];

let currentIndex = 0;

function renderSlide() {
  const imgEl = document.getElementById("gallery-img");
  const capEl = document.getElementById("gallery-caption");
  if (!imgEl || !capEl || slides.length === 0) return;

  imgEl.src = slides[currentIndex].src;
  imgEl.alt = slides[currentIndex].caption;
  capEl.textContent = slides[currentIndex].caption;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  renderSlide();
}

// 3. Festival History & Photo Collections
const festivalDetails = {
  ramaNavami: {
    tag: "Annual Utsavam",
    title: "Sri Rama Navami",
    history:
      "Celebrated on Navami of Chaitra Shukla Paksha, Sri Rama Navami commemorates the birth of Lord Sri Rama with Seetha Rama Kalyanam, panakam, bhajans, and temple darshan.",
    photos: ["Images/festival1.jpeg", "Images/bhargav.jpeg"]
  },
  hanumanJayanti: {
    tag: "Special Puja",
    title: "Hanuman Jayanti",
    history:
      "Hanuman Jayanti honors Lord Anjaneya Swamy's birth with abhishekam, sindhoora alankaram, and devotional chanting.",
      photos: [
      "Images/ganesh/bhargav.jpeg",
      "Images/ganesh/festival1.jpeg",
      "Images/ganesh/festival2.jpeg",
      "Images/ganesh/festival3.jpeg",
      "Images/ganesh/member1.jpeg",
      "Images/ganesh/member2.jpeg",
      "Images/ganesh/member3.jpeg",
      "Images/ganesh/member4.jpeg",
      "Images/ganesh/member5.jpeg",
      "Images/ganesh/photo2.jpeg",
      "Images/ganesh/photo3.jpeg",
      "Images/ganesh/photo4.jpeg",
      "Images/ganesh/photo5.jpeg"
    ]
  },
  vinayakaChavithi: {
    tag: "Festival Celebration",
    title: "Vinayaka Chavithi (Ganesh Chaturthi)",
    history:
      "Observed on Bhadrapada Shukla Chaturthi, Vinayaka Chavithi celebrates Lord Ganesha—Vighnaharta (remover of obstacles) and Pratham Pujya—with clay idol installation, modaks, durva grass offerings, daily aarti, and community celebrations.",
    photos: ["Images/festival2.jpeg", "Images/photo4.jpeg"]
  }
};

function openFestivalModal(event, festivalKey) {
  if (event) event.preventDefault();
  const data = festivalDetails[festivalKey];
  const modal = document.getElementById("festival-modal");
  if (!data || !modal) return;

  document.getElementById("modal-tag").textContent = data.tag;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-history-text").textContent = data.history;

  const photosGrid = document.getElementById("modal-photos-grid");
  const countEl = document.getElementById("modal-photo-count");

  photosGrid.innerHTML = data.photos
    .map(
      (src) =>
        `<img src="${src}" alt="${data.title}" loading="lazy" onerror="this.style.display='none'">`
    )
    .join("");

  if (countEl) countEl.textContent = data.photos.length;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  modal.scrollTop = 0;
  document.body.style.overflow = "hidden";
}

function closeFestivalModal() {
  const modal = document.getElementById("festival-modal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeFestivalModal();
});