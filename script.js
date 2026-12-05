// new cards create karna hai, data local storage main save karna hai
// localStorage se hee card ko show karna hai
// buttons ko handle karna hai
// filters ko handle karna hai

let addNote = document.getElementById("add-note")
let formContainer = document.querySelector(".form-container")
let closeForm = document.querySelector(".closeForm")

let form = document.querySelector(".form-container form")
let imageUrlInput = form.querySelector('[name="image"]')
let fullNameInput = form.querySelector('[name="name"]')
let homeTownInput = form.querySelector('[name="town"]')
let purposeInput = form.querySelector('[name="purpose"]')
let categoryInputs = form.querySelectorAll('input[name="category"]')
const submitBtn = document.querySelector(".submit-btn")

const stack = document.querySelector(".stack")
const upBtn = document.querySelector("#upBtn")
const downBtn = document.querySelector("#downBtn")

function saveToLocalStorage(obj) {
  // puraane localStorage data nikalo
  if (localStorage.getItem("tasks") === null) {
    let oldTasks = []
    oldTasks.push(obj)
    JSON.stringify(oldTasks)
    localStorage.setItem("tasks", JSON.stringify(oldTasks))
  } else {
    let oldTasks = localStorage.getItem("tasks")
    oldTasks = JSON.parse(oldTasks)
    oldTasks.push(obj)
    localStorage.setItem("tasks", JSON.stringify(oldTasks))
  }
}

addNote.addEventListener("click", () => {
  formContainer.style.display = "initial"
})

closeForm.addEventListener("click", () => {
  formContainer.style.display = "none"
})

form.addEventListener("submit", (evt) => {
  evt.preventDefault()
  const imageUrl = imageUrlInput.value.trim()
  const fullName = fullNameInput.value.trim()
  const homeTown = homeTownInput.value.trim()
  const purpose = purposeInput.value.trim()

  let selected = false
  categoryInputs.forEach((catg) => {
    // console.dir(catg)
    if (catg.checked) {
      selected = catg.value
    }
  })

  if (imageUrl === "") {
    alert("Please enter an Image URL.")
    return
  }

  if (fullName === "") {
    alert("Please enter your Full Name.")
    return
  }

  if (homeTown === "") {
    alert("Please enter your Home Town.")
    return
  }

  if (purpose === "") {
    alert("Please enter the Purpose.")
    return
  }

  if (!selected) {
    alert("Please select a category")
    return
  }

  saveToLocalStorage({
    imageUrl,
    fullName,
    purpose,
    homeTown,
    selected,
  })

  form.reset()
  formContainer.style.display = "none"
  showCards()
})

function showCards() {
  stack.innerHTML = ""

  let allTasks = JSON.parse(localStorage.getItem("tasks") || "[]")

  allTasks.forEach((task) => {
    // Create card container
    const card = document.createElement("div")
    card.classList.add("card")

    // Avatar image
    const avatar = document.createElement("img")
    avatar.src = task.imageUrl
    avatar.alt = "profile"
    avatar.classList.add("avatar")
    card.appendChild(avatar)

    // Name
    const name = document.createElement("h2")
    name.textContent = task.fullName
    card.appendChild(name)

    // Info: Home town
    const hometownInfo = document.createElement("div")
    hometownInfo.classList.add("info")

    const hometownLabel = document.createElement("span")
    hometownLabel.textContent = "Home town"
    const hometownValue = document.createElement("span")
    hometownValue.textContent = task.homeTown

    hometownInfo.appendChild(hometownLabel)
    hometownInfo.appendChild(hometownValue)
    card.appendChild(hometownInfo)

    // Info: Bookings
    const bookingsInfo = document.createElement("div")
    bookingsInfo.classList.add("info")

    const bookingsLabel = document.createElement("span")
    bookingsLabel.textContent = "Purpose"
    const bookingsValue = document.createElement("span")
    bookingsValue.textContent = task.purpose

    bookingsInfo.appendChild(bookingsLabel)
    bookingsInfo.appendChild(bookingsValue)
    card.appendChild(bookingsInfo)

    // Buttons container
    const buttonsDiv = document.createElement("div")
    buttonsDiv.classList.add("buttons")

    // Call button
    const callBtn = document.createElement("button")
    callBtn.classList.add("call")
    callBtn.innerHTML = '<i class="ri-phone-line"></i> Call'

    // Message button
    const msgBtn = document.createElement("button")
    msgBtn.classList.add("msg")
    msgBtn.textContent = "Message"

    // Append buttons
    buttonsDiv.appendChild(callBtn)
    buttonsDiv.appendChild(msgBtn)

    // Append buttonsDiv to card
    card.appendChild(buttonsDiv)

    // Finally, add the card to the DOM (for example, inside a container)
    document.querySelector(".stack").appendChild(card) // or any container of your choice
  })
}

function updateStack() {
  const cards = document.querySelectorAll(".stack .card")

  // cards.forEach((card, index) => {
  //   card.style.zIndex = 3 - index
  //   card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`
  //   card.style.opacity = `${1 - index * 0.02}`
  // })

  for (let i = 0; i < 3; i++) {
    card.style.zIndex = 3 - i
    card.style.transform = `translateY(${i * 10}px) scale(${1 - i * 0.02})`
    card.style.opacity = `${1 - i * 0.02}`
  }
}

upBtn.addEventListener("click", () => {
  let lastChild = stack.lastElementChild
  if (lastChild) {
    stack.insertBefore(lastChild, stack.firstElementChild)
    // update
    updateStack()
  }
})

downBtn.addEventListener("click", () => {
  const firstChild = stack.firstElementChild
  if (firstChild) {
    stack.appendChild(firstChild)
    // update
    updateStack()
  }
})

showCards()
