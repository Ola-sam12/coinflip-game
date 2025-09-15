let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0
};

updateUI();

function playGame(playerChoice) {
  const coin = document.getElementById('coin');
  const randomNumber = Math.random();
  const computerChoice = randomNumber < 0.5 ? 'heads' : 'tails';

  // Animate coin flip
  coin.classList.add("flip");
  setTimeout(() => {
    coin.src = computerChoice === 'heads'
      ? "images/coin-head.png"
      : "images/coin-tail.png";
    coin.classList.remove("flip");
  }, 600);

  let result = '';
  if (playerChoice === computerChoice) {
    result = '🎉 You win!';
    score.wins++;
  } else {
    result = '😢 You lose!';
    score.losses++;
  }

  // Update DOM
  document.querySelector('.js-options').innerHTML =
    `You chose: <b>${playerChoice}</b> | Coin: <b>${computerChoice}</b>`;
  document.querySelector('.js-result').innerHTML = result;

  updateUI();
  localStorage.setItem('score', JSON.stringify(score));
}

function updateUI() {
  document.querySelector('.js-score').innerHTML =
    `✅ Wins: ${score.wins} | ❌ Losses: ${score.losses}`;
}

function resetGame() {
  score.wins = 0;
  score.losses = 0;
  localStorage.removeItem('score');
  updateUI();
  document.querySelector('.js-result').innerHTML = '';
  document.querySelector('.js-options').innerHTML = '';
  document.getElementById('coin').src = "images/coin-head.png";
}
