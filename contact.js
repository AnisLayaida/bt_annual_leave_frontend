let form = document.getElementById("contactForm");
let name = document.querySelector("[name=name]");
let age = document.querySelector("[name=age]");
let message = document.querySelector("[name=message]");

form.addEventListener('submit', e => {
    e.preventDefault();

    console.log("Form Submitted");
    console.log("name", name.value);
    console.log("age", age.value);
    console.log("message", message.value);
})