"use strict";
const navButtons = document.querySelectorAll("[data-section]");
const panels = document.querySelectorAll(".panel");
const jsGoButtons = document.querySelectorAll(".js-go");

function showSection(sectionId) {
  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === sectionId);
  });

  navButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.section === sectionId);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  history.replaceState(null, "", `#${sectionId}`);
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

jsGoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSection(button.dataset.section);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash.replace("#", "");
  const validIds = [...panels].map((panel) => panel.id);

  if (validIds.includes(hash)) {
    showSection(hash);
  } else {
    showSection("home");
  }
});