"use strict";

const scoreButton = document.querySelector("#score-button");
const score = document.querySelector("#score");
const doubleCard = document.querySelector("#double-card");
const hoverZone = document.querySelector("#hover-zone");
const status = document.querySelector("#status");
let points = 0;

scoreButton.addEventListener("click", () => {
  points += 1;
  score.textContent = points;
  status.textContent = "Очко добавлено.";
});
doubleCard.addEventListener("dblclick", () => {
  const selected = doubleCard.classList.toggle("is-selected");
  status.textContent = selected ? "Карточка выделена." : "Выделение снято.";
});
hoverZone.addEventListener("mouseenter", () => {
  hoverZone.classList.add("is-hovered");
  status.textContent = "Курсор внутри.";
});
hoverZone.addEventListener("mouseleave", () => {
  hoverZone.classList.remove("is-hovered");
  status.textContent = "Курсор снаружи.";
});
