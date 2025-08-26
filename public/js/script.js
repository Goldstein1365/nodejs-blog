const searchButton = document.querySelector(".searchBtn");
const searchBar = document.querySelector(".searchBar");
const searchClose = document.querySelector("#searchClose");

searchButton.addEventListener("click", () => {
  searchBar.classList.toggle("open");
});
searchClose.addEventListener("click", () => {
  searchBar.classList.toggle("open");
});
