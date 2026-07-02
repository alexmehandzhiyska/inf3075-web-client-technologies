// Function that manages slides - will be called on load (I've used differ in the HTML)
function displaySlides() {
    // Get access to img element in order to modify it later
    const slideImgEl = document.getElementById('slide-image');

    // Set up counter for the current image shown
    let counter = 0;
    
    // Add event listener - when user clicks on the image, the click handler is executed
    slideImgEl.addEventListener('click', clickHandler);

    // Click handler - changes the image with the next one and then runs a repeated timer (interval) where image changes every 1 second
    function clickHandler() {
        changeImage();

        setInterval(() => {
            changeImage()
        }, 1000);
    }

    // Change image - calculate new counter for the image number and show the corresponding image
    function changeImage() {
        // Increment the counter with 1 and do modulus division with 5 in order to make the slides repeatable (cycle)
        counter = (counter + 1) % 5;

        // Update src with the new image path
        slideImgEl.src = `./images/image${counter}.jpg`;
    }
}

displaySlides();