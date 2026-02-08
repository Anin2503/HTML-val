//elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn"); // simpler selector

const title = document.getElementById("letter-title");
const monkeyImg = document.getElementById("letter-monkey"); // renamed to match usage
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
// click envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open")

    },50)
})
noBtn.addEventListener("mouseover", () => {
    const min = 70;
    const max = 70;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// for yes btn to grow

// let yesScale = 1;

// yesBtn.style.position = "relative";
// yesBtn.style.transformOrigin = "center center";
// yesBtn.style.transition = "transform 0.3s ease";

// noBtn.addEventListener("click", () => {
//     yesScale += 2;
//         if (getComputedStyle(yesBtn).position !== 'fixed') {
//         yesBtn.style.position = "fixed";
//         yesBtn.style.top = "50%";
//         yesBtn.style.left = "50%";
//     }
//     yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
// });

// yes gets clicked

yesBtn.addEventListener("click", () => {
    title.textContent = "Glad you picked the only correct option!";

    monkeyImg.src = "monkeyarrest.gif";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});