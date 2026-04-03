const words = [
    "apple",
    "banana",
    "cherry",
    "grape",
    "orange",
    "tiger",
    "elephant",
    "rabbit",
    "pencil",
    "school",
    "teacher",
    "window",
    "garden",
    "library",
    "computer",
    "planet",
    "rocket",
    "guitar",
    "football",
    "camera",
    "blanket",
    "mountain",
    "river",
    "sunshine",
    "friendship"
];
// This selects a random word from the array.
let chosenWord = words[Math.floor(Math.random() * words.length)];

let guessedLetters = [];
let wrongGuesses = 0;
const maxWrong = 6;

const wordDiv = document.getElementById("word");
const lettersDiv = document.getElementById("letters");
const wrongDiv = document.getElementById("wrong-guesses");
const resultDiv = document.getElementById("result");
const resetButton = document.getElementById("reset-button");
const bodyParts = document.querySelectorAll(".part");

// Display the current word, showing guessed letters and underscores.
function displayWord() {
    let display = "";

    for (const letter of chosenWord) {
        if (guessedLetters.includes(letter)) {
            display += letter;
        } else {
            display += "_";
        }
    }

    wordDiv.innerText = display.split("").join(" ");
}

// Create A-Z buttons.
function createButtons() {
    for (let i = 97; i <= 122; i++) {
        const letter = String.fromCharCode(i);
        const btn = document.createElement("button");

        btn.innerText = letter;
        btn.onclick = () => handleGuess(letter, btn);

        lettersDiv.appendChild(btn);
    }
}

// Handle a guessed letter.
function handleGuess(letter, btn) {
    btn.disabled = true;

    if (chosenWord.includes(letter)) {
        guessedLetters.push(letter);
    } else {
        wrongGuesses++;
    }

    updateGame();
}

// Update the UI and check the game result.
function updateGame() {
    displayWord();
    wrongDiv.innerText = "Wrong guesses: " + wrongGuesses;
    updateHangman();

    if (!wordDiv.innerText.includes("_")) {
        resultDiv.innerText = "You Win!";
        disableAll();
    }

    if (wrongGuesses >= maxWrong) {
        resultDiv.innerText = "Game Over! Word: " + chosenWord;
        disableAll();
    }
}

// Reveal one hangman body part for each wrong guess.
function updateHangman() {
    bodyParts.forEach((part, index) => {
        part.classList.toggle("show", index < wrongGuesses);
    });
}

// Disable all letter buttons.
function disableAll() {
    const buttons = lettersDiv.querySelectorAll("button");
    buttons.forEach((btn) => {
        btn.disabled = true;
    });
}

// Reset the game to a fresh state.
function resetGame() {
    chosenWord = words[Math.floor(Math.random() * words.length)];
    guessedLetters = [];
    wrongGuesses = 0;
    resultDiv.innerText = "";

    const buttons = lettersDiv.querySelectorAll("button");
    buttons.forEach((btn) => {
        btn.disabled = false;
    });

    displayWord();
    wrongDiv.innerText = "Wrong guesses: 0";
    updateHangman();
}

// Start game.
createButtons();
displayWord();
wrongDiv.innerText = "Wrong guesses: 0";
updateHangman();
resetButton.onclick = resetGame;
