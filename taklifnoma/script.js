// ==============================
// Убираем экран загрузки
// ==============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        }, 700);

    }, 1200);

});

// ==============================
// Таймер свадьбы
// ==============================

const weddingDate = new Date("2026-07-28T19:00:00").getTime();

function countdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance < 0) {

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        return;

    }

    document.getElementById("days").innerHTML =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerHTML =
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById("minutes").innerHTML =
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("seconds").innerHTML =
        Math.floor((distance % (1000 * 60)) / 1000);

}

setInterval(countdown, 1000);

countdown();


// ==============================
// Кнопка музыки
// ==============================

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.onclick = () => {

    if (playing) {

        music.pause();

        musicBtn.innerHTML =
            '<i class="fa-solid fa-music"></i>';

    } else {

        music.play();

        musicBtn.innerHTML =
            '<i class="fa-solid fa-volume-high"></i>';

    }

    playing = !playing;

};


// ==============================
// Падающие лепестки
// ==============================

const petals = document.getElementById("petals");

function createPetal() {

    const petal = document.createElement("div");

    petal.innerHTML = "🌸";

    petal.style.position = "fixed";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.top = "-30px";

    petal.style.fontSize = (18 + Math.random() * 18) + "px";

    petal.style.opacity = Math.random();

    petal.style.zIndex = "999";

    petal.style.pointerEvents = "none";

    petals.appendChild(petal);

    let y = -20;

    let x = Math.random() * window.innerWidth;

    const speed = 1 + Math.random() * 2;

    const swing = Math.random() * 2;

    function animate() {

        y += speed;

        x += Math.sin(y / 50) * swing;

        petal.style.top = y + "px";

        petal.style.left = x + "px";

        if (y < window.innerHeight + 40) {

            requestAnimationFrame(animate);

        } else {

            petal.remove();

        }

    }

    animate();

}

setInterval(createPetal, 350);


// ==============================
// Плавное появление блоков
// ==============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";

    section.style.transform = "translateY(80px)";

    section.style.transition = "1s";

    observer.observe(section);

});