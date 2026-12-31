//COUNTER STARTS HERE

const display = document.getElementById("count-display");
const addButton = document.getElementById("add");
const subtractButton = document.getElementById("subtract");
const resetButton = document.getElementById("reset");

let count = 0;

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function subtractOne() {
  count = count - 1;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

//COUNTER ENDS HERE

//WELCOME MESSAGE STARTS HERE

const previewNameInput = document.getElementById("name-input");
const greetingPreview = document.getElementById("greeting-preview");

function updateGreeting() {
  const name = previewNameInput.value.trim();
  if (name === "") {
    greetingPreview.textContent = "Hello, stranger!";
  } else {
    greetingPreview.textContent = `Hello, ${name}!`;
  }
}

previewNameInput.addEventListener("input", updateGreeting);

//WELCOME MESSAGE END HERE

//FORM STARTS HERE

const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("form-message");

function handleFormSubmit(event) {
  event.preventDefault();

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();

  formMessage.classList.remove("success", "error");

    if (nameValue === "" || !emailValue.includes("@")) {

    formMessage.textContent = "Please enter your name and a valid email containing '@'.";
    formMessage.classList.add("error");
  } else {
    
    formMessage.textContent = `Success! Thanks for signing up, ${nameValue}.`;
    formMessage.classList.add("success");

    
    form.reset();
  }
}

form.addEventListener("submit", handleFormSubmit);

//FORM ENDS HERE