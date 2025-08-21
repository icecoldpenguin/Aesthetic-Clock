function updateClock() {
    const now = new Date();
    let hours = now.getHours().toString().padStart(2, 0);
    const minutes = now.getMinutes().toString().padStart(2, 0);
    const seconds = now.getSeconds().toString().padStart(2, 0);
    let timeString = `${hours}:${minutes}:${seconds}`;
    if (hours > 12){
        hours -= 12;
        hours = hours.toString().padStart(2, 0);
        timeString = `${hours}:${minutes}:${seconds} PM`
    }
    document.getElementById("clock").textContent = timeString
}

updateClock
setInterval(updateClock, 1000);