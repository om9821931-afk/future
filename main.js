const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;

    const whatsappNumber = "201027313219";

    const whatsappMessage =
        `Hello, I would like to contact you.%0A%0A` +
        `Name: ${name}%0A` +
        `Phone: ${phone}%0A%0A` +
        `Message:%0A${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");

});