let index = 0;

const messages = [
    "Sigurado ka?",
    "tunay??",
    "pumayag kana, please...",
    "pumayag ka nalang",
    "If you don't, I will be really sad...",
    "I will be very very very sad...",
    "Just kidding, pumayag ka nalang!",
    " "
];

function noClicked() {
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const container = document.querySelector(".button-container");

    container.appendChild(noBtn);

    if (index < messages.length - 1) {
        noBtn.innerText = messages[index];
        index++;

        yesBtn.style.transform = `scale(${1 + index * 0.25})`;
        noBtn.style.zIndex = "999";
    } else {
        yesBtn.style.transition = "0.5s ease-in-out";
        yesBtn.style.transform = "scale(4)";
        noBtn.style.display = "none";

        yesBtn.onclick = () => {
            window.location.href = "yes.html";
        };
    }
}

function handleYes() {
    window.location.href = "yes.html";
}