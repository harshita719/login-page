const form = document.getElementById("loginform");

form.addEventListener("submit", function(e){
    e.preventDefault();

const user = document.getElementById("username");
const email = document.getElementById("email");
const number = document.getElementById("number");
const password = document.getElementById("password");
let valid = true;

//for username
if(user.value.trim() === ""){
    showError(user, "Username is required");
    valid = false;
} else{
    clearError(user);
}

//for email
if(email.value.trim() === ""){
    showError(email, "Email is required");
    valid = false;
} else{
    clearError(email);
}

//for phone number
if(number.value.trim() === ""){
    showError(number, "Phone number is required");
    valid=false;
} else if(number.value.length<10){
    showError(number, "Phone Number must be atleast 10 digits");
    valid = false;
} else if(number.value.length>10){
    showError(number, "Phone Number must be 10 digits only");
    valid = false;
} else{
    clearError(number);
}

//for password
if(password.value.trim() === ""){
    showError(password, "Password is required");
    valid = false;
} else if(password.value.length<6){
    showError(password, "Password must be alteast of 6 characters");
    valid = false;
} else{
    clearError(password);
}

//successful login
if(valid){
    alert("Login Successful!");
}
});


//function to show error
function showError(input, message){
    const parent = input.parentElement;
    const error = parent.querySelector(".error");
    error.textContent = message;
}

//function to clear error
function clearError(input){
    const parent = input.parentElement;
    const error = parent.querySelector(".error");
    error.textContent = "";
}

const inputs = document.querySelectorAll("input");

inputs.forEach(input => {
    input.addEventListener("input", function() {
        const parent = input.parentElement;
        const error = parent.querySelector(".error");

        if(input.value.trim() !==""){
            error.innerText = "";
        }
    });
});