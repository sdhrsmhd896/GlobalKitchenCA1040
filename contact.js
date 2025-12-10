document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

   
    let name = document.getElementById("name").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    
    let nameError = document.getElementById("nameError");
    let phoneError = document.getElementById("phoneError");
    let messageError = document.getElementById("messageError");
    let successMessage = document.getElementById("successMessage");

   
    nameError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let valid = true;

   
    if (name === "") {
        nameError.textContent = "Name is required.";
        valid = false;
    }

   
    if (!/^[0-9]{10}$/.test(phone)) {
        phoneError.textContent = "Phone number must be exactly 10 digits.";
        valid = false;
    }

 
    if (message === "") {
        messageError.textContent = "Please enter a message.";
        valid = false;
    }

    
    if (valid) {
        successMessage.textContent = "Thank you! Your message has been submitted.";
     
        document.getElementById("contactForm").reset();
    }
});
