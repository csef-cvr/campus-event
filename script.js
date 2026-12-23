var button = document.getElementById("myButton");
var message = document.getElementById("message");

button.onclick = function () {
    message.textContent = "Welcome aboard! Let's set up your first campus event.";
    message.classList.add("is-visible");
};
