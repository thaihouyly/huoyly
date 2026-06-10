const homeBtn = document.getElementById("homeBtn");

homeBtn.addEventListener("click", () => {
    window.location.href = "/";
});

// Extra random glitch movement
setInterval(() => {
    const img = document.querySelector(".glitch-image");

    img.style.transform =
        `translate(${Math.random()*6-3}px, ${Math.random()*6-3}px)`;

    setTimeout(() => {
        img.style.transform = "translate(0,0)";
    }, 100);
}, 2000);