// js/menu.js — បើក/បិទ Menu លើទូរស័ព្ទ
const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "✕" : "☰";
});

// សម្រាប់ Demo៖ index.html#open បើក Menu ស្រាប់
if (location.hash === "#open") toggle.click();
