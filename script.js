const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const music = document.getElementById("bgMusic");
const question = document.querySelector(".question");

// YES button
yesBtn.addEventListener("click", function () {
    music.play();

    question.innerHTML = "YAYYYY ❤️ You are officially mine forever 💍💕";

    yesBtn.style.display = "none";
    noBtn.style.display = "none";

    startRoses();
});

// Falling roses function
function startRoses() {
    setInterval(() => {
        const rose = document.createElement("div");
        rose.classList.add("rose");
        rose.innerHTML = "🌹";

        rose.style.left = Math.random() * 100 + "vw";
        rose.style.fontSize = (Math.random() * 20 + 20) + "px";

        document.body.appendChild(rose);

        setTimeout(() => {
            rose.remove();
        }, 5000);

    }, 300);
}

// Move NO button
function moveNoButton() {
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", function (e) {
    e.preventDefault();
    moveNoButton();
});
