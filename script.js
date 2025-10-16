const body = document.body;
const sun = document.querySelector(".sun");
const moon = document.querySelector(".moon");
let header = document.querySelector(".header");
let brand = document.querySelector(".brand");
const allBtn = document.querySelector("button.pill-all");
const activeBtn=document.querySelector("button.pill-active")
const inactiveBtn=document.querySelector("button.pill-inactive")
const removeButtons = document.querySelectorAll(".remove");
const switches = document.querySelectorAll(".switch");4
const image = document.querySelector(".image")

const items = document.querySelectorAll(".item");

// default theme = light
body.classList.add("light-theme");
sun.style.display = "none"; // light me sun hide rahega

// Dark Mode ON
moon.addEventListener("click", () => {
  body.classList.remove("light-theme");
  body.classList.add("dark-theme");
  moon.style.display = "none";
  sun.style.display = "block";
  image.style.color="white";
  image.style.fill = "white";
  image.style.stroke = "white";

  header.style.backgroundColor = "hsl(225, 23%, 24%)";
  brand.style.color = "white";
});
// Light Mode ON
sun.addEventListener("click", () => {
  body.classList.remove("dark-theme");
  body.classList.add("light-theme");
  sun.style.display = "none";
  moon.style.display = "block";
  header.style.backgroundColor = "white"
});

// allbutton
 allBtn.addEventListener("click", () => {
    items.forEach((item) => {
      item.style.display = ""; 
    });
  });

// active button
 activeBtn.addEventListener("click", () => {
    items.forEach((item) => {
      const switchDiv = item.querySelector(".switch");
      if (switchDiv.classList.contains("on")) {
        item.style.display = ""; 
      } else {
        item.style.display = "none";
      }
    });
  });

// inactive button
  inactiveBtn.addEventListener("click", () => {
    items.forEach((item) => {
      const switchDiv = item.querySelector(".switch");
      if (!switchDiv.classList.contains("on")) {
        item.style.display = "";
      } else {
        item.style.display = "none"; 
      }
    });
  });


// remove button
  removeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const card = button.closest(".item");
      card.remove();
    });
  });


// switch on/off
  switches.forEach(function (switchDiv) {
    switchDiv.addEventListener("click", function () {
      switchDiv.classList.toggle("on"); 
    });
  });