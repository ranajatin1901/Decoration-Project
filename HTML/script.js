function toggleMenu() {
    const navbar = document.getElementById("navbar");
    const menuButton = document.querySelector(".menu-btn");

    if (!navbar) {
        return;
    }

    const isOpen = navbar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

document.addEventListener("click", function (event) {
    const navbar = document.getElementById("navbar");
    const menuButton = document.querySelector(".menu-btn");

    if (!navbar || !navbar.classList.contains("open")) {
        return;
    }

    if (navbar.contains(event.target) || menuButton.contains(event.target)) {
        if (navbar.contains(event.target)) {
            navbar.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }
        return;
    }

    navbar.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
});

document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") {
        return;
    }

    const navbar = document.getElementById("navbar");
    const menuButton = document.querySelector(".menu-btn");

    if (navbar && navbar.classList.contains("open")) {
        navbar.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.focus();
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.getElementById("bookingForm");
    const dateInput = document.getElementById("date");

    if (dateInput) {
        const today = new Date();
        const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
            .toISOString()
            .split("T")[0];
        dateInput.min = localToday;
    }

    if (!bookingForm) {
        return;
    }

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        const name = document.getElementById("name").value.trim();
        const successMessage = document.createElement("p");
        successMessage.className = "form-note";
        successMessage.setAttribute("role", "status");
        successMessage.textContent = `Thank you, ${name}. Your enquiry has been received. We will contact you soon.`;
        successMessage.style.padding = "0.9rem";
        successMessage.style.border = "1px solid #b98545";
        successMessage.style.borderRadius = "4px";
        successMessage.style.color = "#29231f";
        successMessage.style.background = "#fffdf9";

        const existingMessage = bookingForm.querySelector('[role="status"]');
        if (existingMessage) {
            existingMessage.remove();
        }

        bookingForm.appendChild(successMessage);
        bookingForm.reset();
        successMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
});
