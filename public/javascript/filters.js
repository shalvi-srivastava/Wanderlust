const filtersData = [
  { icon: "fire", type: "solid", label: "Trending" },
  { icon: "bed", type: "solid", label: "Rooms" },
  { icon: "mountain-city", type: "solid", label: "Iconic Cities" },
  { icon: "mountain", type: "solid", label: "Mountains" },
  { icon: "fort-awesome", type: "brands", label: "Castles" },
  { icon: "person-swimming", type: "solid", label: "Beaches" },
  { icon: "campground", type: "solid", label: "Campgrounds" },
  { icon: "cow", type: "solid", label: "Farm Stays" },
  { icon: "snowflake", type: "solid", label: "Snow" },
  { icon: "tree", type: "solid", label: "Forests" },
  { icon: "city", type: "solid", label: "Cities" },
  { icon: "water", type: "solid", label: "Lakes" },
  { icon: "umbrella-beach", type: "solid", label: "Beaches" },
  { icon: "hotel", type: "solid", label: "Hotels" },
  { icon: "suitcase", type: "solid", label: "Travel" },
  { icon: "igloo", type: "solid", label: "Unique Stays" },
  { icon: "moon", type: "solid", label: "Nightlife" },
  { icon: "sun", type: "solid", label: "Sunny Spots" },
  { icon: "bicycle", type: "solid", label: "Adventure" },
  { icon: "camera", type: "solid", label: "Photography" },
];

const filtersContainer = document.getElementById("filters");
const btnLeft = document.querySelector(".scroll-btn.left");
const btnRight = document.querySelector(".scroll-btn.right");

filtersData.forEach((f) => {
  const div = document.createElement("div");
  div.classList.add("filter");
  div.innerHTML = `<div><i class="fa-${f.type} fa-${f.icon}"></i></div><p>${f.label}</p>`;
  filtersContainer.appendChild(div);
});

function updateArrows() {
  const scrollLeft = filtersContainer.scrollLeft;
  const maxScroll = filtersContainer.scrollWidth - filtersContainer.clientWidth;
  const threshold = 10;

  btnLeft.style.display = scrollLeft > threshold ? "block" : "none";
  btnRight.style.display = scrollLeft < maxScroll - threshold ? "block" : "none";
}

updateArrows();

btnLeft.addEventListener("click", () =>
  filtersContainer.scrollBy({ left: -250, behavior: "smooth" })
);
btnRight.addEventListener("click", () =>
  filtersContainer.scrollBy({ left: 250, behavior: "smooth" })
);

// Debounced scroll listener
let scrollTimeout;
filtersContainer.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(updateArrows, 50);
});
