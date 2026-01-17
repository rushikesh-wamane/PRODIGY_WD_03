const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");
const winningLine = document.getElementById("winning-line");


let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
  { combo: [0, 1, 2], type: "row", index: 0 },
  { combo: [3, 4, 5], type: "row", index: 1 },
  { combo: [6, 7, 8], type: "row", index: 2 },

  { combo: [0, 3, 6], type: "col", index: 0 },
  { combo: [1, 4, 7], type: "col", index: 1 },
  { combo: [2, 5, 8], type: "col", index: 2 },

  { combo: [0, 4, 8], type: "diag", index: 0 },
  { combo: [2, 4, 6], type: "diag", index: 1 }
];



function handleCellClick() {
  const index = this.getAttribute("data-index");

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  this.innerText = currentPlayer;
  this.classList.add(currentPlayer.toLowerCase());

  checkResult();
}

function checkResult() {
  for (let item of winningCombinations) {
    const [a, b, c] = item.combo;

    if (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[b] === board[c]
    ) {
      statusText.innerText = `Player ${currentPlayer} wins!`;
      gameActive = false;

      drawWinningLine(item);
      return;
    }
  }

  if (!board.includes("")) {
    statusText.innerText = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer}'s turn`;
}
function drawWinningLine(win) {
  winningLine.style.display = "block";

  if (win.type === "row") {
    winningLine.style.top = `${(win.index * 33.33) + 16.66}%`;
    winningLine.style.left = "0";
    winningLine.style.transform = "rotate(0deg)";
  }

  if (win.type === "col") {
    winningLine.style.top = "0";
    winningLine.style.left = `${(win.index * 33.33) + 16.66}%`;
    winningLine.style.height = "100%";
    winningLine.style.width = "4px";
    winningLine.style.transform = "rotate(0deg)";
  }

  if (win.type === "diag") {
    winningLine.style.top = "50%";
    winningLine.style.left = "0";
    winningLine.style.width = "100%";
    winningLine.style.height = "4px";

    winningLine.style.transform =
      win.index === 0 ? "rotate(45deg)" : "rotate(-45deg)";
  }
}


function restartGame() {
  currentPlayer = "X";
  gameActive = true;
  board = ["", "", "", "", "", "", "", "", ""];
  statusText.innerText = "Player X's turn";

  cells.forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("x", "o");
  });
  winningLine.style.display = "none";
winningLine.style.display = "none";
winningLine.style.width = "100%";
winningLine.style.height = "4px";
winningLine.style.left = "0";
winningLine.style.top = "50%";
winningLine.style.transform = "rotate(0deg)";

}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
