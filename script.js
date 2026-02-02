"use strict";
let randomNumber = Math.trunc(Math.random() * 10) + 1;
let score = 20;
let highscore = 0;
const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};
const displayScore = function (value) {
  document.querySelector(".score").textContent = value;
};
document.querySelector(".check").addEventListener("click", function () {
  const guessValue = Number(document.querySelector(".guess").value);
  if (!guessValue) {
    displayMessage("🚫 No Number!");
  } else if (guessValue === randomNumber) {
    displayMessage("🥳 Correct Number!!");
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".number").style.width = "24rem";
    document.querySelector(".number").textContent = randomNumber;
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
  } else if (guessValue !== randomNumber) {
    if (score > 2) {
      displayMessage(
        guessValue > randomNumber ? "📈 Too high!" : "📉 Too low!"
      );
      score -= 2;
      displayScore(score);
    } else {
      displayMessage("😭 You lost !!!");
      displayScore(0);
    }
  }
});
document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  randomNumber = Math.trunc(Math.random() * 10) + 1;
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".number").textContent = "?";
  displayMessage("Start guessing...");
  displayScore(score);
  document.querySelector(".number").style.width = "15rem";
  document.querySelector(".guess").value = " ";
});
