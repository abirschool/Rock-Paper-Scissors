const rockBtn = document.querySelector('.rock');
const paperBtn = document.querySelector('.paper');
const scissorsBtn = document.querySelector('.scissors');

const playerChoice = document.querySelector('.player-choice');
const computerChoice = document.querySelector('.computer-choice');
const feedback = document.querySelector('.feedback');

const playerScore = document.querySelector('.player-score');
const computerScore = document.querySelector('.computer-score');

const resetBtn = document.querySelector('.reset');

let playerScoreValue = 0;
let computerScoreValue = 0;

let roundPlaying = false;
let animTimer;
let shootTimer;
let resultTimer;
let resetTimer;


function UpdateScores() {
  playerScore.textContent = `Player: ${playerScoreValue}`;
  computerScore.textContent = `Computer: ${computerScoreValue}`;
}

UpdateScores();

function randomComputerPick() {
  const picks = ['Rock.png', 'Paper.png', 'Scissors.png'];
  return picks[Math.floor(Math.random() * picks.length)];
}

function determineWinner(playerSrc, computerSrc) {
  if (playerSrc === computerSrc) return "It's a tie!";
  if (playerSrc === 'Rock.png' && computerSrc === 'Scissors.png') {
    playerScoreValue++;
    return 'You win!';
  }
  if (playerSrc === 'Paper.png' && computerSrc === 'Rock.png') {
    playerScoreValue++;
    return 'You win!';
  }
  if (playerSrc === 'Scissors.png' && computerSrc === 'Paper.png') {
    playerScoreValue++;
    return 'You win!';
  }
  computerScoreValue++;
  return 'You lose!';
  
}

function playChoiceAnimation(finalPlayerSrc, finalComputerSrc) {
  roundPlaying = true;

  playerChoice.src = 'Rock.png';
  computerChoice.src = 'Rock.png';

  playerChoice.style.animation = 'none';
  computerChoice.style.animation = 'none';
  void playerChoice.offsetWidth;
  void computerChoice.offsetWidth;

  feedback.textContent = 'Rock... Paper... Scissors...';
  playerChoice.style.animation = 'playerBob 0.3s ease-in-out infinite alternate';
  computerChoice.style.animation = 'computerBob 0.3s ease-in-out infinite alternate';

  clearTimeout(animTimer);
  clearTimeout(shootTimer);
  clearTimeout(resultTimer);
  clearTimeout(resetTimer);

  // after 3s: stop animation, reveal picks, say SHOOT!
  animTimer = setTimeout(() => {
    playerChoice.style.animation = 'none';
    computerChoice.style.animation = 'none';

    playerChoice.src = finalPlayerSrc;
    computerChoice.src = finalComputerSrc;

    feedback.textContent = 'SHOOT!';

    // after +1s: show winner text
    resultTimer = setTimeout(() => {
      feedback.textContent = determineWinner(finalPlayerSrc, finalComputerSrc);

      UpdateScores();

      // after +1s: reset message and unlock round
      resetTimer = setTimeout(() => {
        feedback.textContent = 'Make your move.';
        playerChoice.src = 'Rock.png';
        computerChoice.src = 'Rock.png';
        roundPlaying = false;
      }, 3000);
    }, 1000);
  }, 2000);


}

rockBtn.addEventListener('click', () => {
  if (roundPlaying) return;
  playChoiceAnimation('Rock.png', randomComputerPick());
});

paperBtn.addEventListener('click', () => {
  if (roundPlaying) return;
  playChoiceAnimation('Paper.png', randomComputerPick());
});

scissorsBtn.addEventListener('click', () => {
  if (roundPlaying) return;
  playChoiceAnimation('Scissors.png', randomComputerPick());
});

feedback.textContent = 'Make your move.';

resetBtn.addEventListener('click', () => {

    playerScoreValue = 0;
    computerScoreValue = 0;
    UpdateScores();

});