const message = `
❤️ My Dearest Shameen ❤️

You are my heart,
my happiness,
and my forever.

Every moment with you
is a beautiful memory.

Thank you for filling my life
with love and joy.

I promise to love you,
today,
tomorrow,
and forever.

💖 I LOVE YOU 💖
`;

function showMessage() {
    const text = document.getElementById("loveText");
    text.innerHTML = "";

    let i = 0;

    const typing = setInterval(() => {
        if (i < message.length) {
            if (message.charAt(i) === "\n") {
                text.innerHTML += "<br>";
            } else {
                text.innerHTML += message.charAt(i);
            }
            i++;
        } else {
            clearInterval(typing);
        }
    }, 40);

    createBurst();
}

// Floating Hearts
function floatingHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤";
    heart.className = "heart";

    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(floatingHeart, 300);

// Heart Burst
function createBurst() {

    for (let i = 0; i < 30; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "55%";
        heart.style.fontSize = (15 + Math.random() * 20) + "px";
        heart.style.pointerEvents = "none";

        const x = (Math.random() - 0.5) * 600;
        const y = (Math.random() - 0.5) * 600;

        heart.animate([
            {
                transform: "translate(0,0) scale(1)",
                opacity: 1
            },
            {
                transform: `translate(${x}px, ${y}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 2000,
            easing: "ease-out"
        });

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}