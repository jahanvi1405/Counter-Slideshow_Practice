const images = [
    "image1.png",
    "image2.png",
    "image3.png",
    "image4.jpg",
    "image5.jpg",
    "image6.jpg",
    "image7.jpg",
    "image8.jpeg",
    "image9.jpg",
    "image10.jpg"
];

let index = 0;
let slideshow; // store interval id

function nextImage() {
    const slide = document.getElementById("slide");

    index++;

    if (index >= images.length) {
        index = 0;
    }

    slide.src = images[index];
}

function startTimer() {
    document.getElementById("startBtn").disabled = true;
    let time = 10;
    const timer = document.getElementById("timer");

    timer.textContent = time;

    // Prevent multiple intervals if button is clicked again
    clearInterval(slideshow);
    slideshow = setInterval(nextImage, 1000);

    const countdown = setInterval(() => {
        time--;
        timer.textContent = time;

        if (time <= 0) {
            clearInterval(countdown);
            clearInterval(slideshow); // Stop slideshow
            timer.textContent = "Time's Up!";
        }
    }, 1000);
}