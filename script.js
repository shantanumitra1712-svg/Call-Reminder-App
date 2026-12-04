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
// let textInputs = [imageUrlInput, fullNameInput, homeTownInput, purposeInput]

// textInputs.forEach((input) => {
//   input.addEventListener("input", () => input.setCustomValidity(""))
// })
// categoryInputs.forEach((input) => {
//   input.addEventListener("change", () => input.setCustomValidity(""))
// })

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

  //   let emptyInput = textInputs.find((input) => input.value.trim() === "")
  //   if (emptyInput) {
  //     emptyInput.setCustomValidity("Please fill out this field.")
  //     emptyInput.reportValidity()
  //     return
  //   }

  //   try {
  //     let imageUrl = new URL(imageUrlInput.value.trim())
  //     if (imageUrl.protocol !== "http:" && imageUrl.protocol !== "https:") {
  //       throw new Error("Unsupported image URL protocol")
  //     }
  //   } catch {
  //     imageUrlInput.setCustomValidity("Please enter a valid image URL.")
  //     imageUrlInput.reportValidity()
  //     return
  //   }

  //   if (!Array.from(categoryInputs).some((input) => input.checked)) {
  //     categoryInputs[0].setCustomValidity("Please select a category.")
  //     categoryInputs[0].reportValidity()
  //   }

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
  }
})
