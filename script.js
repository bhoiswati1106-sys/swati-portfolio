const btn = document.querySelector(".menu-btn");
const menu = document.querySelector("nav ul");

btn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

const themeBtn = document.querySelector(".theme-btn");

if (localStorage.getItem("theme") === "light") {
  document.body.classList.remove("dark");
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
