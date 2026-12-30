
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

// Close mobile menu after clicking a link

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});


// ANIMATED CONSTELLATION BACKGROUND

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let width;
let height;

const STAR_COUNT = 100;
const CONNECTION_DISTANCE = 125;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
}

class Star {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.radius = Math.random() * 1.2 + 0.4;

        this.speedX = (Math.random() - 0.5) * 0.25;
        this.speedY = (Math.random() - 0.5) * 0.25;

        this.opacity = Math.random() * 0.7 + 0.3;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;

        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }

    draw() {
        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(120, 150, 255, ${this.opacity})`;

        ctx.fill();
    }
}

function createStars() {
    stars = [];

    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push(new Star());
    }
}

function connectStars() {
    for (let i = 0; i < stars.length; i++) {

        for (let j = i + 1; j < stars.length; j++) {

            const dx = stars[i].x - stars[j].x;
            const dy = stars[i].y - stars[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < CONNECTION_DISTANCE) {

                const opacity = 1 - distance / CONNECTION_DISTANCE;

                ctx.beginPath();

                ctx.moveTo(stars[i].x, stars[i].y);
                ctx.lineTo(stars[j].x, stars[j].y);

                ctx.strokeStyle =
                    `rgba(85, 115, 255, ${opacity * 0.35})`;

                ctx.lineWidth = 0.7;

                ctx.stroke();
            }
        }
    }
}

function animate() {

    ctx.clearRect(0, 0, width, height);

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    connectStars();

    requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animate();
