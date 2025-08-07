const words = [ "stranger", "garden", "pleasure","laundry","between", "recognition", "tomorrow","autumn", "monkey","spring", "winter", "classification", "typewriter", "success", "difference", "acoustics", "astronomy", "agreement", "sorrow", "christmas", "silver","birthday",  "friend", "comfortable", "diffusion", "murder", "policeman", "science","desert","basketball", "blood", "funeral", "silence", "garment","merchant", "spirit", "punishment", "measurement", "ocean", "illusion", "tyrant", "castle", "passion", "magician","remedy","knowledge","threshold","number", "vision", "expectation", "absence", "mystery", "morning", "device", "thoughts", "future","mountain",  "treasure", "machine", "whispering","eternity","reflection","occupation","achievement",
];

const word = words[Math.floor(Math.random() * words.length)].toLowerCase();

const parts = [
  document.querySelector(".hangman_head"),
  document.querySelector(".hangman_body"),
  document.querySelector(".hangman_leftArm"),
  document.querySelector(".hangman_rightArm"),
  document.querySelector(".hangman_leftFoot"),
  document.querySelector(".hangman_rightFoot"),
];

let guessedLetters = [];
let wrongGuesses = 0;

let timeLeft = 30; 
let timerInterval;

function startTimer() {
  const timerDisplay = document.getElementById("timer");
  timerDisplay.textContent = `Time Left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endGame(false);
    }
  }, 1000);
}

function updateWordDisplay() {
  const display = word
    .split("")
    .map((letter) => (guessedLetters.includes(letter) ? letter : "_"))
    .join(" ");
  document.getElementById("wordDisplay").textContent = display;

  if (!display.includes("_")) {
    alert("You win!");
    disableAllLetters();
  }
}

function updateTriesLeft() {
  const remaining = parts.length - wrongGuesses;
  document.getElementById("triesLeft").textContent = `Tries left: ${remaining}`;
}

function handleWrongGuess() {
  if (wrongGuesses < parts.length) {
    parts[wrongGuesses].style.display = "block";
    wrongGuesses++;
    updateTriesLeft();
  }

  if (wrongGuesses === parts.length) {
    alert(`You lost! The word was "${word}"`);
    disableAllLetters();
  }
}

function disableAllLetters() {
  document.querySelectorAll(".letters").forEach((letter) => {
    letter.style.pointerEvents = "none";
    letter.style.backgroundColor = "#ddd";
  });
}

document.querySelectorAll(".letters").forEach((letter) => {
  letter.addEventListener("click", () => {
    const char = letter.textContent.toLowerCase();
    if (guessedLetters.includes(char)) return;

    guessedLetters.push(char);
    letter.style.pointerEvents = "none";
    letter.style.backgroundColor = "#bbb";

    if (word.includes(char)) {
      updateWordDisplay();
    } else {
      handleWrongGuess();
    }
  });
});

updateWordDisplay();
updateTriesLeft();
startTimer();
