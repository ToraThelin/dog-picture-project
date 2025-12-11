const breedSelect = document.getElementById("breedSelect");
const btn = document.getElementById("dogBtn");
const mainImage = document.getElementById("mainImage");
const history = document.getElementById("history");

let historyImages = [];

// 1. Load breeds into dropdown
async function loadBreeds() {
  const res = await fetch("https://dog.ceo/api/breeds/list/all");
  const data = await res.json();

  const breeds = Object.keys(data.message);

  breedSelect.innerHTML = breeds
    .map(breed => `<option value="${breed}">${capitalize(breed)}</option>`)
    .join("");
}

// Capitalize names
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 2. Fetch dog image from selected breed
async function getDog() {
  const breed = breedSelect.value;

  mainImage.innerHTML = "<p>Loading...</p>";

  const res = await fetch(`https://dog.ceo/api/breed/${breed}/images/random`);
  const data = await res.json();

  const imgUrl = data.message;

  // Show main image
  mainImage.innerHTML = `<img src="${imgUrl}" alt="${breed}">`;

  // Update history
  updateHistory(imgUrl);
}

// 3. Update image history (max 3)
function updateHistory(img) {
  historyImages.unshift(img);       // add new first
  historyImages = historyImages.slice(0, 3); // keep max 3

  history.innerHTML = historyImages
    .map(url => `<img src="${url}">`)
    .join("");
}

btn.addEventListener("click", getDog);

// Load breeds on start
loadBreeds();
