
// ==================================
// TECHNOVA COMPUTERS
// Contact form validation
// ==================================

const contactForm = document.getElementById("contact-form");

const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const message = document.getElementById("message");
const privacyConfirm = document.getElementById("privacy-confirm");

const formStatus = document.getElementById("form-status");

const fields = [

    {
        element: fullName,
        errorId: "name-error"
    },

    {
        element: email,
        errorId: "email-error"
    },

    {
        element: topic,
        errorId: "topic-error"
    },

    {
        element: message,
        errorId: "message-error"
    },

    {
        element: privacyConfirm,
        errorId: "privacy-error"
    }

];


// Display validation error

function showError(field, errorId, errorMessage) {

    document.getElementById(errorId).textContent =
        errorMessage;

    field.setAttribute("aria-invalid", "true");

}


// Remove validation error

function clearError(field, errorId) {

    document.getElementById(errorId).textContent = "";

    field.removeAttribute("aria-invalid");

}


// Validate individual fields

function validateField(field, errorId) {

    let errorMessage = "";

    if (field.id === "full-name" &&
        field.value.trim().length < 2) {

        errorMessage =
            "Please enter a name with at least two characters.";

    } else if (field.id === "email" &&
               (!field.value.trim() ||
                field.validity.typeMismatch)) {

        errorMessage =
            "Please enter a valid email address.";

    } else if (field.id === "topic" &&
               field.value === "") {

        errorMessage =
            "Please select an enquiry topic.";

    } else if (field.id === "message" &&
               field.value.trim().length < 10) {

        errorMessage =
            "Please enter a message of at least 10 characters.";

    } else if (field.id === "privacy-confirm" &&
               !field.checked) {

        errorMessage =
            "Please confirm the privacy notice.";

    } else if (!field.validity.valid) {

        errorMessage =
            "Please check the information entered.";

    }

    if (errorMessage !== "") {

        showError(field, errorId, errorMessage);

        return false;

    }

    clearError(field, errorId);

    return true;

}


// Handle form submission

contactForm.addEventListener("submit", function (event) {

    // Prevent actual transmission of information

    event.preventDefault();

    let formIsValid = true;

    let firstInvalidField = null;

    fields.forEach(function (field) {

        const valid = validateField(
            field.element,
            field.errorId
        );

        if (!valid) {

            formIsValid = false;

            if (!firstInvalidField) {

                firstInvalidField = field.element;

            }

        }

    });


    // Display error summary

    if (!formIsValid) {

        formStatus.className = "error";

        formStatus.textContent =
            "Please correct the highlighted fields before submitting.";

        firstInvalidField.focus();

        return;

    }


    // Display successful demonstration feedback

    formStatus.className = "success";

    formStatus.textContent =
        "Demonstration successful! Your form has been validated. No information was sent or stored.";


    // Clear form information

    contactForm.reset();

});


// Update previously invalid fields while typing

fields.forEach(function (field) {

    field.element.addEventListener("input", function () {

        if (field.element.hasAttribute("aria-invalid")) {

            validateField(
                field.element,
                field.errorId
            );

        }

        formStatus.textContent = "";

        formStatus.className = "";

    });

});


// Enable custom validation and submission
// only after JavaScript validation is ready

contactForm.noValidate = true;

document.getElementById("submit-enquiry").disabled = false;
