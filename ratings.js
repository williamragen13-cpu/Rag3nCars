// Initial sample data
let carBuilds = [
  {
    id: 1,
    name: "1995 Mazda RX-7 FD",
    owner: "@rotary_purist",
    image: "https://unsplash.com",
    mods: "13B-REW Single Turbo Swap, Ohlins DFV Coilovers, Advan RG-D2 Wheels, Feed Aero Kit",
    ratings: 142
  },
  {
    id: 2,
    name: "2021 BMW M3 Competition",
    owner: "@bimmer_spec",
    image: "https://unsplash.com",
    mods: "Eventuri Carbon Intake, Akrapovic Titanium Exhaust, KW V3 Coilovers, Bootmod3 Stage 2",
    ratings: 118
  },
  {
    id: 3,
    name: "2018 Subaru WRX STI",
    owner: "@boxer_rumble",
    image: "https://unsplash.com",
    mods: "IAG Stage 2 Tuff Short Block, Cobb Flex Fuel, Enkei RPF1s, Brembo 6-Piston Brakes",
    ratings: 94
  }
];

function toggleForm() {
  document.getElementById("submit-form").classList.toggle("active");
}

function rateCar(id) {
  const car = carBuilds.find(item => item.id === id);
  if (car) {
    car.ratings += 1;
    renderSite();
  }
}

function addCarBuild(event) {
  event.preventDefault();
  const newCar = {
    id: Date.now(),
    name: document.getElementById("carName").value,
    owner: document.getElementById("ownerName").value,
    image: document.getElementById("carImage").value,
    mods: document.getElementById("carMods").value,
    ratings: 1
  };

  carBuilds.push(newCar);
  event.target.reset();
  toggleForm();
  renderSite();
}

function renderSite() {
  // Sort cars by highest ratings first
  const sortedCars = [...carBuilds].sort((a, b) => b.ratings - a.ratings);
  const topCar = sortedCars[0]; // Fixed: selects the #1 car instead of the whole array

  // Render Car of the Week Banner
  const cotwContainer = document.getElementById("cotw-container");
  cotwContainer.innerHTML = `
    <div class="cotw-banner">
      <img src="${topCar.image}" alt="${topCar.name}" class="cotw-image" />
      <div class="cotw-details">
        <span class="badge">🏆 Car of the Week</span>
        <h1>${topCar.name}</h1>
        <p class="owner">Built by ${topCar.owner}</p>
        <div class="mods-list"><strong>Mod List:</strong> ${topCar.mods}</div>
        <div class="cotw-stats">⭐ ${topCar.ratings} Total Ratings</div>
      </div>
    </div>
  `;

  // Render Community Grid
  const grid = document.getElementById("builds-grid");
  grid.innerHTML = sortedCars.map(car => `
    <article class="car-card">
      <img src="${car.image}" alt="${car.name}" />
      <div class="card-body">
        <h3>${car.name}</h3>
        <span class="owner">By ${car.owner}</span>
        <p class="card-mods">${car.mods}</p>
        <div class="rating-bar">
          <span class="rating-count">⭐ ${car.ratings} Ratings</span>
          <button class="rate-btn" onclick="rateCar(${car.id})">+ Rate Build</button>
        </div>
      </div>
    </article>
  `).join("");
}

// Initial render
renderSite();
