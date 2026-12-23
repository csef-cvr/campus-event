var button = document.getElementById("myButton");
var message = document.getElementById("message");

button.onclick = function () {
    message.textContent = "dengey ra puka";
    message.classList.add("is-visible");
};
