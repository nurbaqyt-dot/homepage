const cross = document.querySelector(".cross");
const nav = document.querySelector(".nav");
const menu = document.querySelector(".menu");
menu.addEventListener("click", () => {
  nav.classList.add("nav-show");
});

cross.addEventListener("click", () => {
  nav.classList.remove("nav-show");
});
