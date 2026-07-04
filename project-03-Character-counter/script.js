const textarea = document.getElementById("text");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");

textarea.addEventListener("input", () => {
    const text = textarea.value;
    charCount.textContent = text.length;

    let words = 0;
    if(text.trim() === ""){
        words = 0;
    }else{
        words = text.trim().split(/\s+/).length;
    }

    wordCount.textContent = words;
});