const displayNumber = 0;

const displayDiv = document.getElementById("display");
displayDiv.textContent = displayNumber;

function incrementNumber() {
    displayDiv.textContent = parseInt(displayDiv.textContent) + 1;
}
function decrementNumber() {
    displayDiv.textContent = displayDiv.textContent - 1;
}
function resetNumber() {
    displayDiv.textContent = 0;
}