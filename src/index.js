import "./styles.css";

import { home } from "./home.js";
import { menu } from "./menu.js";
import { about } from "./about.js";

home();

const content = document.querySelector("#content");

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const aboutBtn = document.querySelector("#about-btn");

homeBtn.addEventListener("click", () => {
  content.textContent = "";
  home();
});

menuBtn.addEventListener("click", () => {
  content.textContent = "";
  menu();
});

aboutBtn.addEventListener("click", () => {
  content.textContent = "";
  about();
});
