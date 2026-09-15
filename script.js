const timeText = document.getElementById("timeText")

setInterval(() => {
    var currentTime = new Date().toLocaleString()
    timeText.innerText=currentTime
}, 1000)