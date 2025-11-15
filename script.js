const texts = ["INDIE GAME DEVELOPER", "PROGRAMMER", "STUDENT", "GAMERS"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 100;
const delay = 1000;
const el = document.getElementById("typewriter");

function type() {
  const currentText = texts[textIndex];
  const visibleText = currentText.substring(0, charIndex);
  el.textContent = visibleText;

  if (!isDeleting && charIndex < currentText.length) {
    charIndex++;
    setTimeout(type, speed);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(type, speed / 2);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(type, delay);
    } else {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length; // Ganti ke teks berikutnya
      setTimeout(type, 500);
    }
  }
}

type(); // Mulai animasi

const navbarNav = document.querySelector(".navbar");

document.querySelector("#humburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

const hamburgerMenu = document.querySelector("#humburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburgerMenu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
