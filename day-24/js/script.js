const heading = document.querySelector(".myHeading");
const paragraph = document.querySelector(".myParag");
const toggleButton = document.querySelector(".toggleButton");
const removeButton = document.querySelector(".removeButton");
const swapImgButton = document.querySelector(".swapImgButton");
const addItemButton = document.querySelector(".addItemButton");
const list = document.querySelector(".myList");
const image = document.querySelector(".myImage");
const link = document.querySelector("h1");


heading.style.color = "green";
heading.classList.add("highlight");


toggleButton.addEventListener("click", () => {
    heading.textContent = "JavaScript : The DOM";
});

removeButton.addEventListener("click", () => {
    heading.classList.toggle("highlight");
});

swapImgButton.addEventListener("click", () => {
    image.src = "image/LeoMessi.jpg";
    link.setAttribute("href", "image/LeoMessi.jpg");
});

let itemCount = 1;

addItemButton.addEventListener("click", () => {
    const item = document.createElement("li");
    item.textContent = `Item ${itemCount++}`;
    list.append(item);
});

