const timeText = document.getElementById("timeText")

setInterval(() => {
    var currentTime = new Date().toLocaleString()
    timeText.innerText=currentTime
}, 1000)

document.querySelectorAll(".window").forEach((element) => {
  dragElement(element)
})

function dragElement(element) {
  var initialX = 0, initialY = 0, currentX = 0, currentY = 0

  const header = element.querySelector(".windowHeader")


  if (header) {
    header.onmousedown = dragMouseDown
  } else {
    element.onmousedown = dragMouseDown
  }

  function dragMouseDown(e) {
    e = e || window.event

    if (e.target && e.target.closest(".windowCloseBtn")) {
      return
    }

    e.preventDefault()
    initialX = e.clientX
    initialY = e.clientY

    document.onmouseup = stopDragging
    document.onmousemove = dragElement
  }

  function dragElement(e) {
    e = e || window.event
    e.preventDefault()

    currentX = initialX-e.clientX
    currentY = initialY-e.clientY

    initialX = e.clientX
    initialY = e.clientY

    element.style.top = (element.offsetTop - currentY) + "px"
    element.style.left = (element.offsetLeft - currentX) + "px"
  }

  function stopDragging() {
    document.onmouseup = null
    document.onmousemove = null
  }
}

document.body.addEventListener("click", (event) => {
  const closeBtn = event.target.closest(".windowCloseBtn")

  if (!closeBtn) return
  
  const parentWindow = closeBtn.closest(".window")

  if (parentWindow) {
    parentWindow.style.display = "none"
  }
})