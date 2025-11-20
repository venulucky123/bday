// Play music
function playMusic() {
    const music = document.getElementById("bgMusic");
    music.play().catch(() => {});
}

// Floating hearts generator
setInterval(() => {
    const heart = document.createElement("div");
    heart.innerHTML = "💗";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animation = "floatUp 5s linear";
    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}, 400);

// CSS for hearts float
const style = document.createElement("style");
style.innerHTML = `
@keyframes floatUp {
    0% {transform: translateY(50vh); opacity: 1;}
    100% {transform: translateY(-100vh); opacity: 0;}
}`;
document.head.appendChild(style);


// Sparkles
setInterval(() => {
    const spark = document.createElement("div");
    spark.innerHTML = "✨";
    spark.style.position = "absolute";
    spark.style.left = Math.random() * window.innerWidth + "px";
    spark.style.top = Math.random() * window.innerHeight + "px";
    spark.style.fontSize = "18px";
    spark.style.opacity = "0";
    spark.style.animation = "sparkle 1.5s ease";
    document.getElementById("sparks").appendChild(spark);

    setTimeout(() => spark.remove(), 1500);
}, 300);

const style2 = document.createElement("style");
style2.innerHTML = `
@keyframes sparkle {
    0% {opacity: 0;}
    50% {opacity: 1;}
    100% {opacity: 0;}
}`;
document.head.appendChild(style2);


// Balloons
setInterval(() => {
    const balloon = document.createElement("div");
    balloon.innerHTML = "🎈";
    balloon.style.position = "absolute";
    balloon.style.left = Math.random() * window.innerWidth + "px";
    balloon.style.bottom = "-50px";
    balloon.style.fontSize = (40 + Math.random() * 30) + "px";
    balloon.style.animation = "rise 6s linear";
    document.getElementById("balloons").appendChild(balloon);

    setTimeout(() => balloon.remove(), 6000);
}, 700);

const style3 = document.createElement("style");
style3.innerHTML = `
@keyframes rise {
    0% {transform: translateY(0);}
    100% {transform: translateY(-120vh);}
}`;
document.head.appendChild(style3);


// GIFT OPENING FLOW
function openGift(num) {
    playMusic();

    if (num === 1) {
        alert("Gift 1: You are special to me 💖");
        document.getElementById("gift2").classList.remove("hidden");
    } 
    else if (num === 2) {
        alert("Gift 2: Thank you for being the best sister 💕");
        document.getElementById("gift3").classList.remove("hidden");
    } 
    else if (num === 3) {
    alert("Gift 3: Final Surprise is Loading… 🎉");

    // Hide gift container
    document.getElementById("giftContainer").classList.add("hidden");

    // Show wait page
    document.getElementById("waitPage").classList.remove("hidden");

    // Start 5-second timer
    let timeLeft = 5;
    const timerDisplay = document.getElementById("timer");

    const countdown = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdown);

            // Hide wait page
            document.getElementById("waitPage").classList.add("hidden");

        // Set the sister photo
       setPhoto();   // <<< ADD THIS

            // Show final page
document.getElementById("finalPage").classList.remove("hidden");

// Confetti blast
//confettiBlast();

// Start hearts around photo
floatingHearts();
        }
    }, 1000);
}
}
function confettiBlast() {
    for (let i = 0; i < 80; i++) {
        let conf = document.createElement("div");
        conf.innerHTML = "🎉";
        conf.style.position = "fixed";
        conf.style.left = Math.random() * window.innerWidth + "px";
        conf.style.top = "-20px";
        conf.style.fontSize = (20 + Math.random() * 20) + "px";
        conf.style.animation = "fall 2s linear forwards";
        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 2000);
    }
}

const confettiCSS = document.createElement("style");
confettiCSS.innerHTML = `
@keyframes fall {
    0% { transform: translateY(0); opacity: 1; }
    100% { transform: translateY(100vh); opacity: 0; }
}`;
document.head.appendChild(confettiCSS);
// Set sister photo for the final surprise page
function setPhoto(url) {
    document.getElementById("sisterPic").src = "bday1.jpg";
}





function floatingHearts() {
    const container = document.createElement("div");
    container.classList.add("love-hearts");

    document.getElementById("finalPage").appendChild(container);

    setInterval(() => {
        let h = document.createElement("span");
        h.innerHTML = "💗";
        h.style.left = Math.random() * 180 + "px";
        h.style.top = Math.random() * 220 + "px";

        container.appendChild(h);
        setTimeout(() => h.remove(), 3000);
    }, 400);
}



function openLetter() {
    document.getElementById("letterCard").classList.remove("hidden");
}

function closeLetter() {
    document.getElementById("letterCard").classList.add("hidden");
}
