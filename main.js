const music = document.getElementById("music");

function enterCard() {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("card").classList.remove("hidden");
    music.play();
    startFireworks();
}

/* Fireworks */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

function startFireworks() {
    setInterval(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < 80; i++) {
            ctx.beginPath();
            ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height / 2, 2, 0, Math.PI * 2);
            ctx.fillStyle = "gold";
            ctx.fill();
        }
    }, 300);
}
