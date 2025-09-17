function greet() {
alert("Welcome to my website!");
}

window.onload = greet();
const year = document.getElementById("year")
year.innerHTML = new Date().getFullYear();

function availability(id){
    let check = document.getElementById(id).textContent;
    if (check.includes('In Stock')){
        alert("Item is in stock");

    } else {
        alert("item is out of Stock");
    }
    
    
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "") {
        alert("Please enter your name.");
        return false;
    }

    if (email === "") {
        alert("Please enter your email.");
        return false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return false;
    }

    if (message === "") {
        alert("Please enter your message.");
        return false;
    }
    alert("Form submitted successfully!");
    document.querySelector("form").reset();
    return false;
}