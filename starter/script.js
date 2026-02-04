'use strict';
let number = Math.floor(Math.random() * 20) + 1;
let score = 20;
let gameEnded = false;
let highScore = 0;
console.log(number);
function displayMesssage(message) {
  document.querySelector('.message').textContent = message;
}

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);
  if (!gameEnded === false) return;
  if (!guess) {
    displayMesssage('NO GUESS');
  } else if (guess === number) {
    displayMesssage('GREAT GUESS');
    document.querySelector('body').style.backgroundColor = 'green';
    document.querySelector('.number').style.width = '25rem';
    document.querySelector('.number').textContent = number;
    gameEnded = true;
    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
  } else if (guess !== number) {
    if (score > 1) {
      document.querySelector('.message').textContent =
        guess > number ? 'Too high' : 'Too Low';
      score--;
      document.querySelector('.score').textContent = score;
    }
  } else {
    document.querySelector('.score').textContent = 0;
    displayMesssage('You lose');
    gameEnded = true;
  }
});

document.querySelector('.btn-again').addEventListener('click', function () {
  number = Math.floor(Math.random() * 20) + 1;
  score = 20;
  gameEnded = false;
  document.querySelector('body').style.backgroundColor = 'black';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.score').textContent = score;
});
