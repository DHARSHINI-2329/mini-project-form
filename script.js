const form = document.getElementById("Form");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value.trim();
    let message = document.getElementById("message");

    if (name === "" || email === "" || phone === "" || age === "") {
        message.style.color = "red";
        message.textContent = "All fields are required!";
        return;
    }

    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        message.style.color = "red";
        message.textContent = "Name should only contain alphabets!";
        return;
    }

    if (!email.includes("@")) {
        message.style.color = "red";
        message.textContent = "Email must contain @!";
        return;
    }

    if (phone.length !== 10) {
        message.style.color = "red";
        message.textContent = "Phone number must contain 10 digits!";
        return;
    }

    if (age <= 0) {
        message.style.color = "red";
        message.textContent = "Enter a valid age!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Form submitted successfully!";

    form.reset();
});

    
