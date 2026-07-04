function togglePassword() {
    let password = document.getElementById("password");
    let btn = document.getElementById("btn");

    if (password.type === "password") {
        password.type = "text";
        btn.innerText = "Hide Password";
    } else {
        password.type = "password";
        btn.innerText = "Show Password";
    }
}