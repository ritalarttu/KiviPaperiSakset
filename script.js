const choiceBtns = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');
const resultText = document.getElementById('result-text');
const playerChoiceDisplay = document.getElementById('player-choice');
const computerChoiceDisplay = document.getElementById('computer-choice');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');

let playerScore = 0;
let computerScore = 0;

const choices = ['kivi', 'paperi', 'sakset'];

const choiceTexts = {
    kivi: 'Kivi',
    paperi: 'Paperi',
    sakset: 'Sakset'
};

// Game logic
function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    if (
        (playerChoice === 'kivi' && computerChoice === 'sakset') ||
        (playerChoice === 'paperi' && computerChoice === 'kivi') ||
        (playerChoice === 'sakset' && computerChoice === 'paperi')
    ) {
        return 'player';
    }

    return 'computer';
}

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const winner = determineWinner(playerChoice, computerChoice);

    // Update displays
    playerChoiceDisplay.textContent = choiceTexts[playerChoice];
    computerChoiceDisplay.textContent = choiceTexts[computerChoice];

    // Determine result text
    if (winner === 'tie') {
        resultText.textContent = 'Tasapeli!';
        resultText.style.color = '#764ba2';
    } else if (winner === 'player') {
        resultText.textContent = 'Voitit tämän kierroksen!';
        resultText.style.color = '#28a745';
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
    } else {
        resultText.textContent = 'Tietokone voitti tämän kierroksen!';
        resultText.style.color = '#dc3545';
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = '0';
    computerScoreDisplay.textContent = '0';
    resultText.textContent = 'Valitse kivi, paperi tai sakset!';
    resultText.style.color = '#764ba2';
    playerChoiceDisplay.textContent = '-';
    computerChoiceDisplay.textContent = '-';
}

// Event listeners
choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const playerChoice = btn.getAttribute('data-choice');
        playRound(playerChoice);
    });
});

resetBtn.addEventListener('click', resetGame);
