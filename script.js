// Character sets
const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet = "abcdefghijklmnopqrstuvwxyz";
const numberSet = "0123456789";
const symbolSet = "!@#$%^&*()_+=-{}[]<>?/|";

// DOM elements
const passwordEl = document.getElementById("password");
const copyIcon = document.getElementById("copyIcon");
const generateBtn = document.getElementById("generateBtn");
const notification = document.getElementById("notification");

// Function to get random character
function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

// Function to generate password
function generatePassword() {
  const allChars = upperSet + lowerSet + numberSet + symbolSet;
  let password = "";
  const length = 12; // fixed length like in the reference video

  for (let i = 0; i < length; i++) {
    password += getRandomChar(allChars);
  }

  passwordEl.value = password;
}

// Function to copy password
function copyPassword() {
  const password = passwordEl.value;
  if (!password) return;

  navigator.clipboard.writeText(password);
  notification.style.display = "block";

  setTimeout(() => {
    notification.style.display = "none";
  }, 2000);
}

// Event listeners
generateBtn.addEventListener("click", generatePassword);
copyIcon.addEventListener("click", copyPassword);
