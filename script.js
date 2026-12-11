const timeText = document.getElementById("timeText")

var selectedIcon = undefined

var biggestIndex = 1

const menubar = document.getElementById("menubar")

window.addEventListener("DOMContentLoaded", () => {
  openWindow(document.getElementById("aboutApp"))
})

function updateClock() {
  const now = new Date()

  const weekday = now.toLocaleDateString("en-GB", {weekday: "short"})
  const day = now.toLocaleDateString("en-GB", {day: "numeric"})
  const month = now.toLocaleDateString("en-GB", {month: "short"})
  const time = now.toLocaleTimeString("en-SG", {
    hour: "numeric",
    minute: "2-digit"
  }).toUpperCase()
  
  timeText.innerText = `${weekday} ${day} ${month} ${time}`
}
updateClock()
setInterval(updateClock, 1000)

document.querySelectorAll(".window").forEach((element) => {
  dragElement(element)
  addWindowTapHandling(element)
})

function addWindowTapHandling(element) {
  element.addEventListener("mousedown", () => {
    handleWindowTap(element)
  })
}

function handleWindowTap(element) {
  biggestIndex++
  element.style.zIndex = biggestIndex
  menubar.style.zIndex = biggestIndex + 1
  deselectIcon(selectedIcon)
}

document.querySelectorAll(".desktopApp").forEach((icon) => {
  const appWindow = document.getElementById(icon.dataset.windowTarget)

  icon.addEventListener("click", (e) => {
    e.stopPropagation()
    handleIconTap(icon, appWindow)
  })
})

function selectIcon(element) {
  deselectIcon(selectedIcon)
  element.classList.add("selected")
  selectedIcon=element
}

function deselectIcon(element) {
  if (!element) return

  element.classList.remove("selected");
  selectedIcon = undefined
}

function openWindow(element) {
  element.hidden = false

  element.animate(
    [
      {scale: 0.94},
      {scale: 1}
    ],
    {
      duration: 170,
      easing: "cubic-bezier(.2, .8, .2, 1)"
    }
  )

  biggestIndex++  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex
  menubar.style.zIndex = biggestIndex+1
}

function closeWindow(element) {
  const animation = element.animate(
    [
      {scale: 1},
      {scale: 0.94}
    ],
    {
      duration: 140,
      easing: "cubic-bezier(.4, 0, 1, 1)"
    }
  )

  animation.finished.then(() => {
    element.hidden = true
  })
}

function handleIconTap(element, appWindow) {
  if (element.classList.contains("selected")) {
    deselectIcon(element)
    openWindow(appWindow)
  } else {
    selectIcon(element)
  }
}

function dragElement(element) {
  var initialX = 0, initialY = 0, currentX = 0, currentY = 0

  const header = element.querySelector(".windowHeader")


  if (header) {
    header.onmousedown = dragMouseDown
  } else {
    element.onmousedown = dragMouseDown
  }

  function dragMouseDown(e) {
    if (e.button !== 0) return
    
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

    const topEdge = element.getBoundingClientRect().top
    const limit = menubar.getBoundingClientRect().bottom
    const movement = Math.max(-currentY, limit - topEdge)

    element.style.top = (element.offsetTop + movement) + "px"
    element.style.left = (element.offsetLeft - currentX) + "px"
  }

  function stopDragging() {
    document.onmouseup = null
    document.onmousemove = null
  }
}

document.body.addEventListener("click", (event) => {
  const closeBtn = event.target.closest(".windowCloseBtn")

  if (closeBtn) {
    const parentWindow = closeBtn.closest(".window")
    if (parentWindow) {
      closeWindow(parentWindow)
    }
  } else if (!event.target.closest(".desktopApp")) {
    deselectIcon(selectedIcon)
  }
})

window.addEventListener("resize", () => {
  document.querySelectorAll(".window").forEach(window => {
    window.style.top = ""
    window.style.left = ""
  })
})
