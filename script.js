const imagecarrousel = document.querySelectorAll(".image-carrousel-slide");
const carrouseldots = document.querySelectorAll(".image-carrousel-dot");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

nextImage.addEventListener("click", function() {

    for (let i = 0; i < imagecarrousel.length; i++) {
        imagecarrousel[i].style.opacity = "0";
        carrouseldots[i].style.opacity = "0.5";
    }

    currentImage = (currentImage + 1) % imagecarrousel.length;

    imagecarrousel[currentImage].style.opacity = "1";
    carrouseldots[currentImage].style.opacity = "1";

});

previousImage.addEventListener("click", function() {

    for (let i = 0; i < imagecarrousel.length; i++) {
        imagecarrousel[i].style.opacity = "0";
        carrouseldots[i].style.opacity = "0.5";
    }

    currentImage = (currentImage - 1 + imagecarrousel.length) % imagecarrousel.length;

    imagecarrousel[currentImage].style.opacity = "1";
    carrouseldots[currentImage].style.opacity = "1";

});

for (let i = 0; i < carrouseldots.length; i++) {

    carrouseldots[i].addEventListener("click", function() {

        for (let j = 0; j < imagecarrousel.length; j++) {
            imagecarrousel[j].style.opacity = "0";
            carrouseldots[j].style.opacity = "0.5";
        }

        currentImage = i;

        imagecarrousel[currentImage].style.opacity = "1";
        carrouseldots[currentImage].style.opacity = "1";

    });

}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

const links = document.querySelectorAll(".nav-links a");

for (let i = 0; i < links.length; i++) {

    links[i].addEventListener("click", function() {
        navLinks.classList.remove("active");
    });

}

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();

});