const container = document.querySelector(".container");
const playerTurn = document.querySelector(".player-turn");
const reactionMsg = document.querySelector(".reaction-msg");
const restartBtn = document.querySelector(".restart-btn");

const winPositions = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const reactions = [
  "Nice move!!!",
  "Wow, you didn't see that coming!",
  "Great choice!",
  "Smart move!",
  "Boom! Right there!",
  "Oh, that's clever!",
  "Whoa, bold move!",
  "Now that's a good one!",
  "Did you see that coming?",
  "Perfect spot!",
  "Impressive!",
  "That was sneaky!",
  "Well played!",
  "Ooh, risky move!",
  "The crowd goes wild!",
  "You got game!",
  "Wow, nice one!",
  "Brilliant!",
  "That's how it's done!",
  "Oh no, what a move!",
];

const gameBoard = (() => {
  return {
    grid: ["", "", "", "", "", "", "", "", ""],
  };
})();

// player factory
const player = (name, marker) => {
  return { name, marker };
};

const getPlayers = () => {
  const player1 = player("Player 1", "X");
  const player2 = player("Player 2", "O");
  return { player1, player2 };
};

// returns true if the marker has 3 in a row
const checkWinner = (board, marker) => {
  for (let i = 0; i < winPositions.length; i++) {
    const line = winPositions[i];
    const a = line[0];
    const b = line[1];
    const c = line[2];

    if (board[a] === marker && board[b] === marker && board[c] === marker) {
      return true;
    }
  }
  return false;
};

const generateBoard = (board, players) => {
  const { player1, player2 } = players();
  const boardGrid = board.grid;
  const buttons = [];
  let activePlayer = player1;
  let turn = 1;
  let gameOver = false;

  const showTurn = () => {
    playerTurn.textContent = `${activePlayer.name}'s Turn`;
  };

  const showReaction = () => {
    const random = Math.floor(Math.random() * reactions.length);
    reactionMsg.textContent = reactions[random];
  };

  const playMove = (index, button) => {
    // stop if the game is over or the square is full
    if (gameOver || boardGrid[index] !== "") {
      return;
    }

    boardGrid[index] = activePlayer.marker;
    button.textContent = activePlayer.marker;

    // check for a winner first
    if (checkWinner(boardGrid, activePlayer.marker)) {
      playerTurn.textContent = `${activePlayer.name} wins!`;
      reactionMsg.textContent = "Congratulations!";
      gameOver = true;
      return;
    }

    // then check for a tie
    if (turn === 9) {
      playerTurn.textContent = "It's a tie!";
      reactionMsg.textContent = "Nobody wins this time.";
      gameOver = true;
      return;
    }

    // 3. next turn
    activePlayer = activePlayer === player1 ? player2 : player1;
    turn++;
    showTurn();
    showReaction();
  };

  const restartGame = () => {
    boardGrid.fill("");
    buttons.forEach((button) => {
      button.textContent = "";
    });
    activePlayer = player1;
    turn = 1;
    gameOver = false;
    showTurn();
    reactionMsg.textContent = "Let's play!";
  };

  boardGrid.forEach((item, index) => {
    const button = document.createElement("button");
    button.dataset.id = index;
    button.addEventListener("click", () => playMove(index, button));
    container.appendChild(button);
    buttons.push(button);
  });

  restartBtn.addEventListener("click", restartGame);

  showTurn();
  reactionMsg.textContent = "Let's play!";
};

const playGame = (players, board) => {
  generateBoard(board, players);
};

playGame(getPlayers, gameBoard);
