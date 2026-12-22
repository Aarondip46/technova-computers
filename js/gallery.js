
// ==================================
// TECHNOVA COMPUTERS
// Interactive Image Gallery
// ==================================

const galleryButtons = document.querySelectorAll(".gallery-button");

const galleryDialog = document.getElementById("gallery-dialog");

const largeImage = document.getElementById("large-gallery-image");

const galleryTitle = document.getElementById("gallery-title");

const galleryCaption = document.getElementById("gallery-caption");

const galleryCounter = document.getElementById("gallery-counter");

let currentImage = 0;


// Display selected image

function displayImage(index) {

    currentImage =
        (index + galleryButtons.length) % galleryButtons.length;

    const selectedButton = galleryButtons[currentImage];

    const selectedImage = selectedButton.querySelector("img");

    largeImage.src = selectedImage.getAttribute("src");

    largeImage.alt = selectedImage.alt;

    galleryTitle.textContent = selectedButton.dataset.title;

    galleryCaption.textContent = selectedButton.dataset.caption;

    galleryCounter.textContent =
        "Image " + (currentImage + 1) +
        " of " + galleryButtons.length;

}


// Open an enlarged image

galleryButtons.forEach(function (button, index) {

    button.addEventListener("click", function () {

        displayImage(index);

        galleryDialog.showModal();

    });

});


// Close the gallery

document.getElementById("close-gallery")
    .addEventListener("click", function () {

        galleryDialog.close();

    });


// Display next image

document.getElementById("next-image")
    .addEventListener("click", function () {

        displayImage(currentImage + 1);

    });


// Display previous image

document.getElementById("previous-image")
    .addEventListener("click", function () {

        displayImage(currentImage - 1);

    });


// Keyboard navigation

galleryDialog.addEventListener("keydown", function (event) {

    if (event.key === "ArrowRight") {

        event.preventDefault();

        displayImage(currentImage + 1);

    }

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        displayImage(currentImage - 1);

    }

});
