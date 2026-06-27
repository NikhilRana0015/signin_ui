
const passwordEyeIcon = document.getElementById("t1");
passwordEyeIcon.onclick = function() {
    const passwordInput = document.getElementById("password");
    
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
};

const confirmEyeIcon = document.getElementById("t2");
confirmEyeIcon.onclick = function() {
    const confirmInput = document.getElementById("confirm");
    
    if (confirmInput.type === "password") {
        confirmInput.type = "text";
    } else {
        confirmInput.type = "password";
    }
};



function showErrorMessage(inputId, messageText) {
    const inputElement = document.getElementById(inputId);
    const parentContainer = inputElement.parentElement;
    const smallErrorTag = parentContainer.querySelector("small");
    
    smallErrorTag.textContent = messageText;
}


function clearAllErrors() {
    const allSmallTags = document.querySelectorAll("small");
    
    for (let i = 0; i < allSmallTags.length; i++) {
        allSmallTags[i].textContent = "";
    }
}



const signupForm = document.getElementById("form");

signupForm.onsubmit = function(event) {
 
    event.preventDefault();
    
    clearAllErrors();

    let isFormValid = true;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    const selectedGender = document.querySelector('input[name="gender"]:checked');

    const nameValue = document.getElementById("name").value.trim();
    if (nameValue === "") {
        showErrorMessage("name", "Name required");
        isFormValid = false;
    }

    const emailValue = document.getElementById("email").value;
    if (emailPattern.test(emailValue) === false) {
        showErrorMessage("email", "Invalid email");
        isFormValid = false;
    }

    const phoneValue = document.getElementById("phone").value;
    if (phonePattern.test(phoneValue) === false) {
        showErrorMessage("phone", "Enter 10-digit phone");
        isFormValid = false;
    }

    const passwordValue = document.getElementById("password").value;
    if (passwordPattern.test(passwordValue) === false) {
        showErrorMessage("password", "Min 8 chars incl. upper, lower, number & symbol");
        isFormValid = false;
    }

    const confirmValue = document.getElementById("confirm").value;
    if (confirmValue !== passwordValue) {
        showErrorMessage("confirm", "Passwords do not match");
        isFormValid = false;
    }

    if (selectedGender === null) {
        document.getElementById("genderError").textContent = "Please select your gender.";
        isFormValid = false;
    }

    const termsCheckbox = document.getElementById("agree");
    if (termsCheckbox.checked === false) {
        document.getElementById("agreeErr").textContent = "You must accept the terms.";
        isFormValid = false;
    }

    if (isFormValid === true) {
        alert("Account created successfully!");
    }
};