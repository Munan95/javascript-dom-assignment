function randomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

function generateGradient() {

    const color1 = randomColor();
    const color2 = randomColor();

    const gradient = `linear-gradient(45deg, ${color1}, ${color2})`;

    document.body.style.background = gradient;

    document.getElementById("cssCode").innerHTML =
        `background: ${gradient};`;
}