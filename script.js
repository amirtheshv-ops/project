
/* ================= DARK MODE TOGGLE ================= */

function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    const btn = document.getElementById("themeBtn");

    if(document.body.classList.contains("dark-mode")){
        btn.innerHTML = "Light Mode";
    }
    else{
        btn.innerHTML = "Dark Mode";
    }
}



function validateForm(){

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let messageError = document.getElementById("messageError");

    let isValid = true;

    // Reset errors
    nameError.innerHTML = "";
    emailError.innerHTML = "";
    messageError.innerHTML = "";

    // Name validation
    if(name.value.trim() === ""){
        nameError.innerHTML = "Name is required";
        isValid = false;
    }

    // Email validation
    if(email.value.trim() === ""){
        emailError.innerHTML = "Email is required";
        isValid = false;
    }
    else if(!email.value.includes("@") || !email.value.includes(".")){
        emailError.innerHTML = "Enter valid email";
        isValid = false;
    }

    // Message validation
    if(message.value.trim() === ""){
        messageError.innerHTML = "Message is required";
        isValid = false;
    }

    if(isValid){
        alert("Message sent successfully!");
        document.getElementById("contactForm").reset();
    }

    return false;
}