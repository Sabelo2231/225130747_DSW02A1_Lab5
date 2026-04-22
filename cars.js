// Student Number: 123456789

// Predefined array of car makes
const carMakes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

// Predefined array of car objects (include at least two unique ones yourself)
const cars = [
  {
    name: "Beetle",
    type: "Vintage",
    make: "VW",
    img: "Beetle.jpg"
  },
  {
    name: "Mustang",
    type: "Classic",
    make: "Ford",
    img: "mustang.jpg"
  },
  {
    name: "Corolla",
    type: "Sedan",
    make: "Toyota",
    img: "Corolla.jpg"
  },
  {
    name: "M3",
    type: "Sport",
    make: "BMW",
    img: "M3.jpg"
  },
  {
    name: "A4",
    type: "Luxury",
    make: "Audi",
    img: "A4.jpg"
  },
  {
    name: "E-Class",
    type: "Luxury",
    make: "Benz",
    img: "Mercedes.jpg"
  },
  {
    name: "Cabriolet",
    type: "Cars",
    make: "Ford",
    img: "cabriolet.jpg"
  },
  // Two unique cars added by student
  {
    name: "Skyline GT-R",
    type: "Sport",
    make: "Nissan",
    img: "Nissan.jpg"
  },
  {
    name: "Mini Cooper",
    type: "Classic",
    make: "Mini",
    img: "MiniCooper.jpg"
  }
];

// DOM elements
const makeList = document.getElementById("make-list");
const carName = document.getElementById("car-name");
const carType = document.getElementById("car-type");
const carImg = document.getElementById("car-img");
const guessBtn = document.getElementById("guess-btn");
const correctCount = document.getElementById("correct");
const totalCount = document.getElementById("total");

let currentCar = null;
let correct = 0;
let total = 0;

// Populate dropdown with car makes
function populateDropdown() {
  carMakes.forEach(make => {
    const option = document.createElement("option");
    option.value = make;
    option.textContent = make;
    makeList.appendChild(option);
  });
}

// Select a random car
function getRandomCar() {
  const randomIndex = Math.floor(Math.random() * cars.length);
  return cars[randomIndex];
}

// Display car details
function displayCar(car) {
  currentCar = car;
  carName.textContent = car.name;
  carType.textContent = car.type;
  carImg.src = car.img;
  carImg.classList.remove("hidden");
  guessBtn.classList.remove("disabled");
}

// Handle guess
function handleGuess() {
  guessBtn.classList.add("disabled");

  const selectedMake = makeList.value;
  total++;
  totalCount.textContent = total;

  if (selectedMake === currentCar.make) {
    correct++;
    correctCount.textContent = correct;
  }

  // Load new random car
  const newCar = getRandomCar();
  displayCar(newCar);
}

// Initialize game
function initGame() {
  populateDropdown();
  const firstCar = getRandomCar();
  displayCar(firstCar);
  guessBtn.addEventListener("click", handleGuess);
}

// Run game on page load
window.onload = initGame;
