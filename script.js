const container = document.querySelector(".container");

const gameBoard = (() => {
  return {
    grid: ["", "", "", "", "", "", "", "", ""],
  };
})();

// player factory
const player = (name, marker) => {
  return { name, marker };
};

// generate player with a name and a marker
const getPlayers = () => {
  const markers = ["X", "O"];
  const player1 = player("Player 1", "X");
  const player2 = player("Player 2", "O");
  return { player1, player2 };
};

const checkWinner = (board) => {
  console.log(board);
  // CHECK FOR WINNIG POSITIONS
  // All posible winning positions
  // (0, 3, 6 - 1, 4, 7 - 2, 5, 8); columns
  // (0, 1, 2 - 3, 4, 5 - 6, 7, 8); rows
  // (0, 4, 8 - 2, 4, 6); diagonals
  //  O  O  O
  //  0  0  0
  //  0  0  0
  // if (turn === 9) {
  //   // CHECK FOR TIES
  // }
  return;
};

// generate game board  ---- State
const generateBoard = (board, players) => {
  const { player1, player2 } = players();
  const boardGrid = board.grid;
  let activePlayer = player1;
  let turn = 1;
  let winner;
  const reactionMsg = document.querySelector(".reaction-msg");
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

  board.grid.forEach((item, index) => {
    const button = document.createElement("button");
    button.dataset.id = `${index}`;
    button.addEventListener("click", (e) => {
      if (boardGrid[e.target.dataset.id] === "") {
        boardGrid[e.target.dataset.id] = activePlayer.marker;
        button.innerText = activePlayer.marker;

        checkWinner(boardGrid); // ELABORATE THIS FUNCTION- needs to return winner

        activePlayer === player1
          ? (activePlayer = player2)
          : (activePlayer = player1);
      } else {
        return;
      }

      ++turn;
    });
    container.appendChild(button);
  });
};

const playGame = (players, board) => {
  generateBoard(board, players);
};

// event listeners

playGame(getPlayers, gameBoard);
