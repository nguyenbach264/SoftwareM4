const playBtn = document.querySelector(".viewing__image--icon");
const cancelBtn = document.querySelector(".viewing__video--btn");
const menuHidden = document.querySelector(".viewing__video");
const video = document.querySelector(".viewing__video--vid");

playBtn.addEventListener("click", () => {
    menuHidden.style.display = "flex";
})

cancelBtn.addEventListener("click", () => {
    menuHidden.style.display = "none";
    video.pause();
    video.currentTime = 0;
})
// Click ngoài video
const overlay = document.querySelector(".viewing__video");
overlay.addEventListener("click", (e) => {
    if (!video.contains(e.target)) {
        menuHidden.style.display = "none";
        video.pause(); 
        video.currentTime = 0;
    }
})

// Button Navigation
const barBtn = document.querySelector(".header__bar");
const xBtn = document.querySelector(".header__x");
const menu = document.querySelector(".header__nav");

barBtn.addEventListener("click", () => {
    barBtn.style.display = "none";
    xBtn.style.display = "block";
    menu.style.display = "flex";
})

xBtn.addEventListener("click", () => {
    barBtn.style.display = "block";
    xBtn.style.display = "none";
    menu.style.display = "none";
})

window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
        barBtn.style.display = "none";
        xBtn.style.display = "none";
        menu.style.display = "flex";
    } else {
        barBtn.style.display = "block";
        menu.style.display = "none";
    }
})
