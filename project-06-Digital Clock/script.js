function showTime() {

    const now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    hour = String(hour).padStart(2, '0');
    minute = String(minute).padStart(2, '0');
    second = String(second).padStart(2, '0');

    document.getElementById("time").innerText =
        `${hour}:${minute}:${second}`;
}

showTime();

setInterval(showTime, 1000);