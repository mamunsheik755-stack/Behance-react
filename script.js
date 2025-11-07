// Selecting Elements
const box = document.getElementById("box");
const img = document.getElementById("myImage");
const text = document.getElementById("text");
const colorBtn = document.getElementById("colorBtn");
const sizeBtn = document.getElementById("sizeBtn");
const countBtn = document.getElementById("countBtn");
const nextImgBtn = document.getElementById("nextImgBtn");
const resetBtn = document.getElementById("resetBtn");
const modeBtn = document.getElementById("modeBtn");
const userText = document.getElementById("userText");
const changeTextBtn = document.getElementById("changeTextBtn");
const mainTitle = document.getElementById("mainTitle");

let count = 0;
let big = false;
let dark = false;

// 🔸 Image Array
const images = [
  "..",
  "https://www.lacademie.com/wp-content/uploads/2021/12/salmon-fillet-on-dish-750x563.jpg",
  "https://thumbs.dreamstime.com/b/poke-bowl-brown-rice-trout-salmon-fillet-chuka-seaweed-salad-sesame-fresh-vegetables-dark-background-top-view-copy-142878289.jpg",
  "https://picsum.photos/id/1045/200/200",
  "https://picsum.photos/id/1055/200/200"
];

let currentIndex = 0;

// Change Background Color
colorBtn.addEventListener("click", () => {
  const newColor = getRandomColor();
  box.style.backgroundColor = newColor;
  mainTitle.style.color = newColor; 
});

// Resize Box and Image
sizeBtn.addEventListener("click", () => {
  if (!big) {
    box.style.width = "380px";
    box.style.height = "400px";
    img.style.width = "200px";
    img.style.height = "200px";
    big = true;
  } else {
    box.style.width = "300px";
    box.style.height = "320px";
    img.style.width = "150px";
    img.style.height = "150px";
    big = false;
  }
});

// Increase Counter
countBtn.addEventListener("click", () => {
  count++;
  text.innerHTML = "Count: " + count;
});

// 🔸 Next Image Click
nextImgBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0; 
  }
  img.src = images[currentIndex];
  text.innerHTML = `Showing Image ${currentIndex + 1}`;
});

// Reset Everything
resetBtn.addEventListener("click", () => {
  box.style.backgroundColor = "lightblue";
  mainTitle.style.color = "#333";
  box.style.width = "300px";
  box.style.height = "320px";
  img.style.width = "150px";
  img.style.height = "150px";
  img.src = "https://via.placeholder.com/150";
  text.innerHTML = "Click a Button!";
  count = 0;
});

// Change Text by User Input
changeTextBtn.addEventListener("click", () => {
  const inputText = userText.value.trim();
  if (inputText === "") {
    alert("Please type something!");
  } else {
    text.innerHTML = inputText;
    userText.value = "";
  }
});

// Random Color Generator
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
