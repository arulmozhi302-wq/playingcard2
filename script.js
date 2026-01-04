var gameBoard = document.getElementById("gameBoard");
var restartBtn = document.getElementById("restartBtn");

var icons = ["🍎", "🍇", "🍓", "🍍"];

var cards = [];
var firstCard = null;
var secondCard = null;
var lockBoard = false;

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

/* Create game board */
function createBoard() {
  gameBoard.innerHTML = "";

  // Duplicate and shuffle cards
  cards = shuffle(icons.concat(icons));

  for (var i = 0; i < cards.length; i++) {
    var card = document.createElement("div");
    card.className = "card";
    card.setAttribute("data-icon", cards[i]);

    card.innerHTML =
      '<div class="front">?</div>' +
      '<div class="back">' + cards[i] + "</div>";

    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  }
}

/* Flip card */
function flipCard() {
//   if (lockBoard === true) return;
//   if (this === firstCard) return;

  this.classList.add("flip");

  if (firstCard === null) {
    firstCard = this;
    return;
  }

  secondCard = this;
  checkMatch();
}

/* Check if cards match */
function checkMatch() {
  var isMatch =
    firstCard.getAttribute("data-icon") ===
    secondCard.getAttribute("data-icon");

  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

/* Disable matched cards */
function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  resetBoard();
}

/* Flip cards back if not matched */
function unflipCards() {
  lockBoard = true;

  setTimeout(function () {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 500);
}

/* Reset selection */
function resetBoard() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

/* Restart game */
restartBtn.addEventListener("click", function () {
  resetBoard();
  createBoard();
});

/* Start game on load */
createBoard();
