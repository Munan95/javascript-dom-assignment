let randomNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    let guess = Number(document.getElementById("guess").value);
    let result = document.getElementById("result");

    if (guess < 1 || guess > 100) {
        result.innerHTML = "❌ Please enter a number between 1 and 100.";
    }
    else if (guess === randomNumber) {
        result.innerHTML = "🎉 Correct! You guessed the number.";

        randomNumber = Math.floor(Math.random() * 100) + 1;
    }
    else if (guess < randomNumber) {
        result.innerHTML = "📉 Too Low!";
    }
    else {
        result.innerHTML = "📈 Too High!";
    }
}