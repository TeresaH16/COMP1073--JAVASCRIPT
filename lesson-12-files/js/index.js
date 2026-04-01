// =============================
// Web APIs Interactive Page
// =============================

// --------------------
// Step 1: Update existing link
// --------------------
const myLink = document.querySelector("a");
// TODO: Change the link text (e.g., "MDN Learning Resources")
// TODO: Change the link URL to the MDN Client-side Web APIs page
myLink.textContent = "MDN Learning Resources";
myLink.href = "https://developer.mozilla.org/en-US/docs/Web/JavaScript";
// --------------------
// Step 2: Add a new paragraph dynamically
// --------------------
const section = document.querySelector("section");
// TODO: Create a new paragraph element
const newPara = document.createElement("p");
// TODO: Set its text content
newPara.textContent = "Enojoy learning DOM Module";
// TODO: Add a class 'highlight'
newPara.classList.add("highlight");
// TODO: Append it to the section
section.appendChild(newPara);

// --------------------
// Step 3: Prepend text to the first paragraph in section
// --------------------
const firstPara = section.querySelector("p:first-of-type");
// TODO: Create a text node (e.g., "Fun fact: ")
const newTextNode = document.createTextNode("Fun fact: ");
// TODO: Prepend it to firstPara
firstPara.prepend(newTextNode);

// --------------------
// Step 4: Button to toggle paragraph styles
// --------------------
const colorButton = document.getElementById("colorButton");
// TODO: Add click event to toggle a 'dynamic' class on all paragraphs
colorButton.addEventListener("click", () => {
  const paragraphs = document.querySelectorAll("p");

  paragraphs.forEach((p) => {
    p.classList.toggle("dynamic");
  });
});

// --------------------
// Step 5: Button to add random fun facts
// --------------------
const addTextButton = document.getElementById("addTextButton");
// TODO: Add click event to create a new paragraph with a random fun fact
// TODO: Add class 'highlight' and append it to the section
// TODO: Save it in an array for resetting later
const addedFacts = [];

const funFacts = [
  "Honey never spoils.",
  "Bananas are berries, but strawberries are not.",
  "Octopuses have 3 hearts.",
  "A group of flamingos is called a flamboyance.",
  "Sharks existed before trees."
];

addTextButton.addEventListener("click", () => {
  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
  const newPara = document.createElement("p");
  newPara.textContent = randomFact;
  newPara.classList.add("highlight");
  section.appendChild(newPara);
  addedFacts.push(newPara);
});

// --------------------
// Step 6: Button to reset fun facts
// --------------------
const resetButton = document.getElementById("resetButton");
// TODO: Add click event to remove all fun fact paragraphs
resetButton.addEventListener("click", () => {
  addedFacts.forEach((p) => {
    p.remove();
  });
  addedFacts.length = 0;
});
// TODO: Clear the array tracking them

// --------------------
// Step 7: Responsive body size
// --------------------
const body = document.body;
function resizeBody() {
  // TODO: Set body width and height to 75% of window.innerWidth/innerHeight
  const width = window.innerWidth * 0.75;
  const height = window.innerHeight * 0.75;

  body.style.width = width + "px";
  body.style.height = height + "px";
}

window.addEventListener("resize", resizeBody);
resizeBody(); // initial call

// --------------------
// Step 8: Extra interactivity – change background on mouse move
// --------------------
document.addEventListener("mousemove", e => {
  // TODO: Change body background color based on mouse X/Y position
  const x = e.clientX;
  const y = e.clientY;

  const width = window.innerWidth;
  const height = window.innerHeight;

  const red = Math.floor((x / width) * 255);
  const green = Math.floor((y / height) * 255);
  //const blue = 150;
  const blue = Math.floor(((x + y) / (width + height)) * 255);

  document.body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
});


// console.log("Browser info:", navigator.userAgent);

