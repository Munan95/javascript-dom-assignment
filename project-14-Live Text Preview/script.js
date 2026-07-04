const input = document.getElementById("input");
const output = document.getElementById("output");

input.addEventListener("input", function () {
    if (input.value.trim() === "") {
        output.innerText = "Type Something...";
    } else {
        output.innerText = input.value;
    }
});