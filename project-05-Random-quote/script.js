const quotes = [
    "Success is not final, failure is not fatal.",
    "Dream big and dare to fail.",
    "Never give up.",
    "Believe in yourself.",
    "Hard work beats talent when talent doesn't work hard."
];

function showQuote() {

    const randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerText = quotes[randomIndex];

}