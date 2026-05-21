let container = document.querySelector(".container");
let colorText = document.querySelector(".color-text");

const values = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
];

// функция генерации случайного цвета
function renderColor() {
  let hashtag = "#";

  for (let i = 0; i < 6; i++) {
    const randomColor = Math.trunc(Math.random() * values.length);
    hashtag += values[randomColor];
  }
  return hashtag;
}
function degreeFunc() {
  let color1 = renderColor();
  let color2 = renderColor();

  let degree = Math.trunc(Math.random() * 360);

  let gradient = `linear-gradient(${degree}deg, ${color1}, ${color2})`;

  container.style.background = gradient;

  colorText.innerHTML = `
    background: ${gradient};
  `;

  console.log(color1, color2);
}
degreeFunc();
container.addEventListener("click", degreeFunc);