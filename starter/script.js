'use strict';
let number = Math.floor(Math.random() * 20) + 1;
let score = 20;
let gameEnded = false;
let highScore = 0;

console.log('NUMBER IS' + number);
// document.querySelector('.number').textContent = number;

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);
  if (!gameEnded === false) return;
  if (!guess) {
    document.querySelector('.message').textContent = 'NO GUESS';
  } else if (guess === number) {
    document.querySelector('.message').textContent = 'GREAT GUESS';
    document.querySelector('body').style.backgroundColor = 'green';
    document.querySelector('.number').style.width = '25rem';
    document.querySelector('.number').textContent = number;
    gameEnded = true;
    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
  } else if (guess > number && score > 1) {
    score--;
    document.querySelector('.message').textContent = 'TOO HIGH';
    document.querySelector('.score').textContent = score;
  } else if (guess < number && score > 1) {
    score--;
    document.querySelector('.message').textContent = 'TOO LOW';
    document.querySelector('.score').textContent = score;
  } else {
    document.querySelector('.score').textContent = 0;
    document.querySelector('.message').textContent = 'YOU LOSE';
    gameEnded = true;
  }
});

// CONDENSE CHECKING INTO A SINGLE FUNCTION
// BUILD RESET BUTTON
document.querySelector('.btn-again').addEventListener('click', function () {
  console.log('CLICKED AGAIN');
  number = Math.floor(Math.random() * 20) + 1;
  console.log('NUMBER IS' + number);
  score = 20;
  gameEnded = false;
  document.querySelector('body').style.backgroundColor = 'black';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('.number').textContent = '?';
  document.querySelector('.score').textContent = score;
});
