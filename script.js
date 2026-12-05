
// Dynamic copyright year
document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            `© ${new Date().getFullYear()} Harish | Analytics Portfolio`;
    }

    // Welcome message
    console.log("Welcome to Harish's Analytics Portfolio!");

});
