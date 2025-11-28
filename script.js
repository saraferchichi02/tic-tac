var cells = document.querySelectorAll(".cell");
var currentPlayer = "X";
var board = Array(9).fill("");
var isGameActive = true;
var winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

alert("Game Starts! X's turn.");

cells.forEach(function (cell) {
  cell.addEventListener("click", handleCellClick);
});

function handleCellClick(event) {
  var cellIndex = parseInt(event.target.getAttribute("data-index"));
  if (board[cellIndex] !== "" || !isGameActive) {
    return;
  }

  board[cellIndex] = currentPlayer;
  event.target.textContent = currentPlayer;

  if (checkResult()) {
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkResult() {
  for (var i = 0; i < winningConditions.length; i++) {
    var condition = winningConditions[i];
    var a = condition[0];
    var b = condition[1];
    var c = condition[2];

    if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
      isGameActive = false;
      alert(currentPlayer + " wins!");
      resetGame();
      return true;
    }
  }

  if (!board.includes("")) {
    isGameActive = false;
    alert("It's a draw!");
    resetGame();
    return true;
  }

  return false;
}

function resetGame() {
  board.fill("");
  cells.forEach(function (cell) {
    cell.textContent = "";
  });
  currentPlayer = "X";
  isGameActive = true;
}


console.log(handleCellClick);
console.log(resetGame);
console.log(checkResult);
