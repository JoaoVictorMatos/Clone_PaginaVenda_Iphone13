const selectedcolor = document.getElementById("product-image");

const green = document.getElementById("green");
const gold = document.getElementById("gold");
const blue = document.getElementById("blue");
const silver = document.getElementById("silver");
const grafite = document.getElementById("grafite");

function changeColor(colorIMG) {
  selectedcolor.src = colorIMG;
}

green.addEventListener("click", () => {
  document.querySelector(".color.selected").classList.remove("selected");
  document.querySelector("#green .color").classList.add("selected");

  changeColor("IMG/iphone_green.jpg");
});
gold.addEventListener("click", () => {
  document.querySelector(".color.selected").classList.remove("selected");
  document.querySelector("#gold .color").classList.add("selected");

  changeColor("IMG/iphone_golden.jpg");
});
silver.addEventListener("click", () => {
  document.querySelector(".color.selected").classList.remove("selected");
  document.querySelector("#silver .color").classList.add("selected");

  changeColor("IMG/iphone_silver.jpg");
});
blue.addEventListener("click", () => {
  document.querySelector(".color.selected").classList.remove("selected");
  document.querySelector("#blue .color").classList.add("selected");

  changeColor("IMG/iphone_blue.jpg");
});
grafite.addEventListener("click", () => {
  document.querySelector(".color.selected").classList.remove("selected");
  document.querySelector("#grafite .color").classList.add("selected");

  changeColor("IMG/iphone_grafite.jpg");
});
