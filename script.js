// =====================================================
// Kuaad Brothers - script.js
// One file for every page. Each part first checks that
// its elements exist on the current page (not null).
// =====================================================


// ===== 1. MOBILE MENU TOGGLE (every page) =====

const menuButton = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuButton.addEventListener("click", function () {
    // add "open" if it is missing, remove it if it is there
    navMenu.classList.toggle("open");

    if (navMenu.classList.contains("open")) {
        menuButton.textContent = "✕ Close";
    } else {
        menuButton.textContent = "☰ Menu";
    }
});


// ===== 2. DARK / LIGHT MODE SWITCH (every page) =====

const themeButton = document.getElementById("theme-toggle");
const pageBody = document.querySelector("body");

themeButton.addEventListener("click", function () {
    pageBody.classList.toggle("dark");

    if (pageBody.classList.contains("dark")) {
        themeButton.textContent = "☀ Light";
    } else {
        themeButton.textContent = "☾ Dark";
    }
});


// ===== 3. IMAGE SLIDER (home page only) =====

const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");
let currentSlide = 0;

// Hides the current slide and shows the slide at newIndex
const showSlide = function (newIndex) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    // % makes the number wrap around: after the last slide comes slide 0,
    // and before slide 0 comes the last slide
    currentSlide = (newIndex + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
};

if (slides.length > 0) {
    const prevButton = document.getElementById("prev-btn");
    const nextButton = document.getElementById("next-btn");

    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });

    prevButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });

    // Each dot jumps to its own slide
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", function () {
            showSlide(i);
        });
    }

    // Move to the next slide every 4 seconds
    setInterval(function () {
        showSlide(currentSlide + 1);
    }, 4000);
}


// ===== 4. GALLERY FILTER (gallery page only) =====

const filterBox = document.getElementById("filter-buttons");

if (filterBox !== null) {
    // Event delegation: one listener on the box handles all its buttons
    filterBox.addEventListener("click", function (e) {
        const clickedButton = e.target;

        // Ignore clicks on the gaps between buttons
        if (!clickedButton.classList.contains("filter-btn")) {
            return;
        }

        // Move the gold "active" style to the clicked button
        for (const button of filterBox.children) {
            button.classList.remove("active");
        }
        clickedButton.classList.add("active");

        // The button's value is the category class to show, e.g. "rings"
        const category = clickedButton.getAttribute("value");
        const items = document.getElementsByClassName("gallery-item");

        for (const item of items) {
            if (category === "all" || item.classList.contains(category)) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        }
    });
}


// ===== 5. CONTACT FORM HINTS (contact page only) =====

const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const nameHint = document.getElementById("name-hint");
    const emailHint = document.getElementById("email-hint");
    const messageHint = document.getElementById("message-hint");
    const formStatus = document.getElementById("form-status");

    // Shows a hint in green (isOk = true) or red (isOk = false)
    const setHint = function (hint, isOk, text) {
        hint.textContent = text;
        if (isOk) {
            hint.classList.add("ok");
            hint.classList.remove("error");
        } else {
            hint.classList.add("error");
            hint.classList.remove("ok");
        }
    };

    const checkName = function () {
        const nameText = nameInput.value.trim();
        if (nameText.length >= 2) {
            setHint(nameHint, true, "✓ Looks good");
        } else {
            setHint(nameHint, false, "Name must be at least 2 letters");
        }
    };

    const checkEmail = function () {
        const emailText = emailInput.value.trim();
        const atPosition = emailText.indexOf("@");
        const dotPosition = emailText.indexOf(".", atPosition);

        // There must be text before "@", a "." after it, and text after the "."
        if (atPosition > 0 && dotPosition > atPosition + 1 && dotPosition < emailText.length - 1) {
            setHint(emailHint, true, "✓ Looks good");
        } else {
            setHint(emailHint, false, "Enter an email like name@example.com");
        }
    };

    const checkMessage = function () {
        const count = messageInput.value.trim().length;
        if (count >= 10) {
            setHint(messageHint, true, `✓ ${count} characters`);
        } else {
            setHint(messageHint, false, `Please write at least 10 characters (${count}/10)`);
        }
    };

    // keydown happens BEFORE the new letter appears in the box,
    // so we wait 10 milliseconds and then check the updated text
    nameInput.addEventListener("keydown", function () {
        setTimeout(checkName, 10);
    });

    emailInput.addEventListener("keydown", function () {
        setTimeout(checkEmail, 10);
    });

    messageInput.addEventListener("keydown", function () {
        setTimeout(checkMessage, 10);
    });

    // "submit" only fires after the browser's own checks pass
    // (required, minlength and type="email" in the HTML).
    contactForm.addEventListener("submit", function () {
        // Collect the ticked "Interested in" boxes into one piece of text
        const interestBoxes = document.getElementsByClassName("interest");
        let interestText = "";
        for (const box of interestBoxes) {
            if (box.checked) {
                if (interestText !== "") {
                    interestText += ", ";
                }
                interestText += box.value;
            }
        }
        if (interestText === "") {
            interestText = "Not specified";
        }

        // Only "subject" and "body" reach the email, so we put the name,
        // email and interests into the body field just before it is sent
        const originalMessage = messageInput.value;
        messageInput.value = `Name: ${nameInput.value.trim()} | Email: ${emailInput.value.trim()} | Interested in: ${interestText} | Message: ${originalMessage.trim()}`;

        formStatus.textContent = "Opening your email app... please press Send there.";

        // Put the visitor's own message back in the box after one second
        setTimeout(function () {
            messageInput.value = originalMessage;
        }, 1000);
    });
}
