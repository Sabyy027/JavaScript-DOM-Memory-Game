const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restartBtn");
const moveCountSpan = document.getElementById("moveCount");
const timerSpan = document.getElementById("timer");
const matchedCountSpan = document.getElementById("matchedCount");
const totalPairsSpan = document.getElementById("totalPairs");
let moves = 0;
let timer = 0;
let timerInterval = null;
let gameStarted = false;


// Emoji sets for different levels
const emojiSets = {
  '4x4': [
    "🍎","🍌","🍇","🍉","🍓","🍒","🍍","🥝"
  ], // 8 pairs
  '6x6': [
    "🍎","🍌","🍇","🍉","🍓","🍒","🍍","🥝",
    "🍋","🥭","🍑","🍐","🍊","🥥","🥕","🌽","🍆","🥦"
  ], // 18 pairs
  '8x8': [
    "🍎","🍌","🍇","🍉","🍓","🍒","🍍","🥝",
    "🍋","🥭","🍑","🍐","🍊","🥥","🥕","🌽","🍆","🥦",
    "🥒","🥬","🍄","🥔","🥜","🥯","🍞","🧀",
    "🍗","🍕","🍔","🍟","🌭","🥨"
  ] // 32 pairs
};

let currentLevel = '4x4';
let symbols = emojiSets[currentLevel];

let cards = [];
let flippedCards = [];
let matched = [];

// Shuffle helper
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Create board
function createBoard() {
  // Set grid columns based on level
  let gridSize = 4;
  if (currentLevel === '6x6') gridSize = 6;
  if (currentLevel === '8x8') gridSize = 8;
  gameBoard.style.gridTemplateColumns = `repeat(${gridSize}, 70px)`;

  // Set symbols for this level
  symbols = emojiSets[currentLevel];

  gameBoard.innerHTML = "";
  matched = [];
  flippedCards = [];
  moves = 0;
  timer = 0;
  gameStarted = false;
  moveCountSpan.textContent = "Moves: 0";
  timerSpan.textContent = "Time: 0s";
  matchedCountSpan.textContent = "0";
  totalPairsSpan.textContent = symbols.length.toString();
  if (timerInterval) clearInterval(timerInterval);

  // Prepare cards for the level
  let cardSymbols = [...symbols, ...symbols];
  // For odd grids (like 5x5), you could add an unmatched card, but for 4x4, 6x6, 8x8, all are pairs
  cards = shuffle(cardSymbols);

  // build grid
  cards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    // Emoji inside a span for animation/hiding
    const emojiSpan = document.createElement("span");
    emojiSpan.innerText = symbol;
    card.appendChild(emojiSpan);
    card.addEventListener("click", () => flipCard(card, symbol));
    gameBoard.appendChild(card);
  });
}

// Flip logic
function flipCard(card, symbol) {
  if (flippedCards.length < 2 && !card.classList.contains("flip")) {
    if (!gameStarted) {
      gameStarted = true;
      timerInterval = setInterval(() => {
        timer++;
        timerSpan.textContent = `Time: ${timer}s`;
      }, 1000);
    }
    card.classList.add("flip");
    flippedCards.push({ card, symbol });

    if (flippedCards.length === 2) {
      moves++;
      moveCountSpan.textContent = `Moves: ${moves}`;
      checkMatch();
    }
  }
}

// Check if two flipped cards match
function checkMatch() {
  const [first, second] = flippedCards;

  if (first.symbol === second.symbol) {
    matched.push(first.symbol);
    flippedCards = [];
    
    // Update debug info
    matchedCountSpan.textContent = matched.length.toString();
    
    console.log(`Matched pairs: ${matched.length}, Total symbols: ${symbols.length}`);

    // Win condition (all pairs matched)
    if (matched.length === symbols.length) {
      if (timerInterval) clearInterval(timerInterval);
      
      // Get level name for the message
      let levelName = '';
      if (currentLevel === '4x4') levelName = 'Level One';
      else if (currentLevel === '6x6') levelName = 'Level Two';
      else if (currentLevel === '8x8') levelName = 'Level Three';
      
      setTimeout(() => {
        alert(`🎉 You Completed ${levelName} with ${moves} Moves!`);
      }, 300);
    }
  } else {
    // flip back after delay
    setTimeout(() => {
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      flippedCards = [];
    }, 1000);
  }
}

// Level select
const levelSelect = document.getElementById("levelSelect");
levelSelect.addEventListener("change", (e) => {
  currentLevel = e.target.value;
  createBoard();
});

// Restart
restartBtn.addEventListener("click", createBoard);

// Start game
createBoard();
