function checkGuess() {
  const userValue = parseInt(document.getElementById("userInput").value);
  const randomNumber = Math.floor(Math.random() * 100) + 1; // 1–100

  if (isNaN(userValue) || userValue < 1 || userValue > 100) {
    alert("⚠️ Please enter a valid number between 1 and 100!");
    return;
  }

  if (userValue === randomNumber) {
    alert(`🎉 Congratulations! You guessed it right.\n(Random number was ${randomNumber})`);
  } else {
    alert(`❌ Try again next time!\n(Random number was ${randomNumber})`);
  }

  document.getElementById("userInput").value = ""; // clear input
}
