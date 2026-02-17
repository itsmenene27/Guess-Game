// Country lists by letter
const countryListsByLetter = {
  'A': ['Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia', 'Azerbaijan', 'Austria'],
  'B': ['Bahamas', 'Bahrain', 'Bangladesh', 'Belgium', 'Bhutan', 'Bolivia', 'Botswana', 'Brazil', 'Brunei', 'Bulgaria'],
  'C': ['Cambodia', 'Canada', 'Chad', 'Chile', 'China', 'Colombia', 'Costa Rica', 'Croatia', 'Cuba', 'Czech Republic']
};

// Current game state
let currentLetter = 'A';
let countriesList = countryListsByLetter[currentLetter];
let attempts = 5;
let guessedCountries = [];
let correctCountry = countriesList[Math.floor(Math.random() * countriesList.length)];
let gameOver = false;

// F12 to open console
function logSecretWord() {
  console.clear();
  console.log('%c COUNTRY GUESSING GAME ', 'color: #5c509c; font-size: 14px; font-weight: bold;');
  console.log('%cSecret Word:', 'color: #155724; font-size: 12px; font-weight: bold;');
  console.log('%c' + correctCountry.toUpperCase(), 'color: #28a745; font-size: 16px; font-weight: bold; background-color: #f0f0f0; padding: 8px; border-radius: 4px;');
}

const resultDisplay = document.getElementById("resultDisplay");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");


// Feedback message
function showFeedback(message, type) {
  const feedbackElement = document.getElementById('feedbackMessage');
  if (!feedbackElement) return;
  
  feedbackElement.textContent = message;
  feedbackElement.className = `feedback-message show ${type}`;
  
}

// Game result with statistics
function displayGameResult(isWon) {
  const resultDisplay = document.getElementById('resultDisplay');
  const resultTitle = document.getElementById('resultTitle');
  const resultMessage = document.getElementById('resultMessage');
  const resultCountry = document.getElementById('resultCountry');
  const attemptCount = document.getElementById('attemptCount');
  const guessCount = document.getElementById('guessCount');
  
  if (!resultDisplay) return;
  
  const attemptsUsed = 5 - attempts;
  
  const letters = Object.keys(countryListsByLetter);
  const nextIndex = (letters.indexOf(currentLetter) + 1) % letters.length;
  const nextLetter = nextIndex < letters.length ? letters[nextIndex] : 'Complete!';
  
  resultCountry.textContent = correctCountry.toUpperCase();
  attemptCount.textContent = attemptsUsed + ' / 5';
  guessCount.textContent = guessedCountries.length;
  
  setTimeout(() => {
    resultDisplay.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 100);
}

// Normalize user input
function normalizeInput(input) {
  return input.trim().replace(/\s+/g, ' ').toLowerCase();
}

// Submit the user's guess
function submitGuess() {
  if (gameOver) {
    showFeedback('Game is over! Click Play Again to restart.', 'info');
    return;
  }

  const input = document.getElementById('guessInput');
  const userInput = input.value;
  const normalizedGuess = normalizeInput(userInput);

  if (normalizedGuess === '') {
    attempts--;
    updateAttempts();

    if (attempts === 0) {
      showFeedback(`Incorrect guess. You have 0 attempts left. Try again!`, 'incorrect');
      gameOver = true;
      disableInput();
      setTimeout(() => {
        displayGameResult(false);
      }, 500);
    } else {
      showFeedback(`Incorrect guess. You have ${attempts} attempts left. Try again!`, 'incorrect');
      console.log('%c💭 Hint: Empty input treated as invalid - ' + attempts + ' attempts left', 'color: #b7c2c6; font-weight: bold;');
    }

    input.value = '';
    input.focus();
    return;
  }

  // Check for duplicate guesses
  if (guessedCountries.includes(normalizedGuess)) {
    showFeedback(`You already guessed "${userInput}"! Try another country.`, 'info');
    input.value = '';
    input.focus();
    return;
  }

  guessedCountries.push(normalizedGuess);
  attempts--;

  displayGuess(userInput);

  // Check if correct guess
  if (normalizedGuess === normalizeInput(correctCountry)) {
    showFeedback(`✓ Congratulations! The country is ${correctCountry}!`, 'correct');
    gameOver = true;
    disableInput();
    setTimeout(() => {
      displayGameResult(true);
    }, 500);
  } else if (attempts === 0) {
    showFeedback(`✗ Maximum attempts exceeded! The secret word was ${correctCountry}.`, 'incorrect');
    gameOver = true;
    disableInput();
    setTimeout(() => {
      displayGameResult(false);
    }, 500);
  } else {
    const remaining = attempts === 1 ? '1 attempt' : `${attempts} attempts`;
    showFeedback(`✗ Incorrect guess! You have ${remaining} left. Try again!`, 'incorrect');
    updateAttempts();

    console.log('%c💭 Hint: The country starts with "' + currentLetter + '" - ' + attempts + ' attempts left', 'color: #b7c2c6; font-weight: bold;');
  }

  input.value = '';
  input.focus();
}

// Display the guess in the list
function displayGuess(guess) {
  const guessesList = document.getElementById('guessesList');
  const li = document.createElement('li');
  li.className = 'guess-item';
  
  const isCorrect = normalizeInput(guess) === normalizeInput(correctCountry);
  if (isCorrect) {
    li.classList.add('correct');
    li.textContent = `✓ ${guess} (Correct!)`;
  } else {
    li.classList.add('incorrect');
    li.textContent = `✗ ${guess}`;
  }
  
  guessesList.appendChild(li);
}

// Update the attempts counter display
function updateAttempts() {
  const attemptsElement = document.querySelector('.attempts');
  attemptsElement.textContent = `${attempts} Attempt${attempts !== 1 ? 's' : ''} Remaining`;
}

function disableInput() {
  const input = document.getElementById('guessInput');
  const submitBtn = document.querySelector('.submit-btn');
  input.disabled = true;
  submitBtn.disabled = true;
}

// Loops back to 'A' after 'C'
function restartGame() {
  attempts = 5;
  guessedCountries = [];
  gameOver = false;
  
  // Progress to next letter
  const letters = Object.keys(countryListsByLetter);
  const currentIndex = letters.indexOf(currentLetter);
  const nextIndex = (currentIndex + 1) % letters.length;
  currentLetter = letters[nextIndex];
  
  // Update hint display
  const hintElement = document.querySelector('.hint');
  if (hintElement) {
    hintElement.textContent = `The word starts with '${currentLetter}'`;
  }

  countriesList = countryListsByLetter[currentLetter];
  correctCountry = countriesList[Math.floor(Math.random() * countriesList.length)];
  
  logSecretWord();
  
  const resultDisplay = document.getElementById('resultDisplay');
  if (resultDisplay) resultDisplay.classList.add('hidden');
  document.body.classList.remove('blur-background');
  
  const guessesList = document.getElementById('guessesList');
  guessesList.innerHTML = '';
  
  const feedbackElement = document.getElementById('feedbackMessage');
  if (feedbackElement) {
    feedbackElement.className = 'feedback-message';
    feedbackElement.textContent = '';
  }
  
  const input = document.getElementById('guessInput');
  const submitBtn = document.querySelector('.submit-btn');
  input.value = '';
  input.disabled = false;
  submitBtn.disabled = false;
  updateAttempts();
  
  input.focus();
  showFeedback('Game restarted! Good luck!', 'info');
}

document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('guessInput');
  
  input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitGuess();
    }
  });
  
  updateAttempts();
  
  logSecretWord();
});
