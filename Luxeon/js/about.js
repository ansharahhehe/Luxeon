const slides = document.querySelectorAll(".slide");
const textElements = document.querySelectorAll(".slide-text");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let index = 0;

function updateSlider() {
    document.querySelector(".slider").style.transform = `translateX(-${index * 100}%)`;
    
    // Remove animation from all text
    textElements.forEach(text => text.classList.remove("active-text"));
    
    // Add animation to current text
    setTimeout(() => {
        textElements[index].classList.add("active-text");
    }, 300); // Delaying to sync with slide transition
}

prevBtn.addEventListener("click", () => {
    index = index > 0 ? index - 1 : slides.length - 1;
    updateSlider();
});

nextBtn.addEventListener("click", () => {
    index = index < slides.length - 1 ? index + 1 : 0;
    updateSlider();
});

// Auto slide every 5 seconds
setInterval(() => {
    index = index < slides.length - 1 ? index + 1 : 0;
    updateSlider();
}, 5000);

updateSlider();

document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image1");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show1");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});


  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image2");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show2");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});


  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image3");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show3");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});

  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image4");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show4");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});

  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image5");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show5");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});

  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image6");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show6");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});

  document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".hidden-image7");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show7");
            }
        });
    }, { threshold: 0.5 }); 

    images.forEach((img) => observer.observe(img));
});

