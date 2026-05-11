const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");

let playerO = "";
let playerX = "";
let scoreO = 0;
let scoreX = 0;
let turnO = true;
let gameOver = false;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

const scoreBoard = document.createElement("h2");
scoreBoard.style.color = "white";
scoreBoard.style.marginTop = "15px";
document.body.appendChild(scoreBoard);

const turnMsg = document.createElement("h3");
turnMsg.style.color = "#dcdcdc";
turnMsg.style.marginTop = "12px";
turnMsg.style.fontWeight = "400";
document.body.appendChild(turnMsg);

const winnerMsg = document.createElement("h1");
winnerMsg.style.color = "yellow";
winnerMsg.style.marginTop = "20px";
document.body.appendChild(winnerMsg);

const newGameBtn = document.createElement("button");
newGameBtn.innerText = "New Game";
newGameBtn.style.padding = "0.8rem";
newGameBtn.style.fontSize = "15px";
newGameBtn.style.borderRadius = "1rem";
newGameBtn.style.border = "none";
newGameBtn.style.backgroundColor = "green";
newGameBtn.style.color = "white";
newGameBtn.style.marginLeft = "10px";
document.body.appendChild(newGameBtn);

const askPlayerNames = () => {
  playerO = prompt("Enter Player O Name") || "Player O";
  playerX = prompt("Enter Player X Name") || "Player X";
};

const updateScore = () => {
  scoreBoard.innerText = `${playerO} (O): ${scoreO}  |  ${playerX} (X): ${scoreX}`;
};

const updateTurnMessage = () => {
  if (gameOver) {
    turnMsg.innerText = "";
    return;
  }
  turnMsg.innerText = `Turn: ${turnO ? playerO + " (O)" : playerX + " (X)"}`;
};

const resetBoard = () => {
  turnO = true;
  gameOver = false;
  winnerMsg.innerText = "";
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  updateTurnMessage();
};

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    const valA = boxes[a].innerText;
    const valB = boxes[b].innerText;
    const valC = boxes[c].innerText;

    if (valA && valA === valB && valB === valC) {
      gameOver = true;
      if (valA === "O") {
        scoreO++;
        winnerMsg.innerText = `🎉 Winner is ${playerO} 🎉`;
      } else {
        scoreX++;
        winnerMsg.innerText = `🎉 Winner is ${playerX} 🎉`;
      }
      updateScore();
      disableBoxes();
      return;
    }
  }

  const allFilled = [...boxes].every((box) => box.innerText !== "");
  if (allFilled) {
    gameOver = true;
    winnerMsg.innerText = "It's a draw!";
    disableBoxes();
    turnMsg.innerText = "";
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameOver || box.innerText !== "") return;

    box.innerText = turnO ? "O" : "X";
    turnO = !turnO;
    checkWinner();
    updateTurnMessage();
  });
});

resetBtn.addEventListener("click", resetBoard);

newGameBtn.addEventListener("click", () => {
  askPlayerNames();
  scoreO = 0;
  scoreX = 0;
  updateScore();
  resetBoard();
});

askPlayerNames();
updateScore();
resetBoard();
