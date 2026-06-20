/* HERO SLIDESHOW */

const heroSlides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function changeSlide() {

    heroSlides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= heroSlides.length) {
        currentSlide = 0;
    }

    heroSlides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 4000);


/* CONFETTI SURPRISE */

function celebrate() {

    const surprise =
        document.getElementById("surpriseMessage");

    surprise.style.display = "block";

    for (let i = 0; i < 150; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.background =
            `hsl(${Math.random() * 360},100%,50%)`;

        confetti.style.width =
            Math.random() * 10 + 5 + "px";

        confetti.style.height =
            Math.random() * 10 + 5 + "px";

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}


/* SCROLL ANIMATION */

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform =
                "translateY(0)";
        }
    });

},
{
    threshold: 0.1
}

);

const sections =
document.querySelectorAll(
".card, .gallery img, .letter"
);

sections.forEach((item) => {

    item.style.opacity = "0";

    item.style.transform =
        "translateY(40px)";

    item.style.transition =
        "all 0.8s ease";

    observer.observe(item);

});


/* MEMORY PHOTO CLICK EFFECT */

const galleryImages =
document.querySelectorAll(".gallery img");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        img.style.transform =
            "scale(1.1)";

        setTimeout(() => {

            img.style.transform =
                "scale(1)";

        }, 300);

    });

});