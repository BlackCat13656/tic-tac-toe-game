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

// generate game board
const generateBoard = (board, players) => {
  const { player1, player2 } = players();
  const boardGrid = board.grid;
  let activePlayer = player1;
  let turn = 1;

  board.grid.forEach((item, index) => {
    const button = document.createElement("button");
    button.dataset.id = `${index}`;
    button.addEventListener("click", (e) => {
      if (boardGrid[e.target.dataset.id] === "") {
        boardGrid[e.target.dataset.id] = activePlayer.marker;
        button.innerText = activePlayer.marker;
      }
    });
    container.appendChild(button);
  });
};

const playGame = (players, board) => {
  generateBoard(board, players);

  // activePlayer selects space in grid in UI
  // check if space is available in gridArray[index]
  // if(gridArray[index] !== "") return
  //  else populate gridArray[index] in UI with activePlayer marker
  // end activePlayer turn
  // switch the active player
  // turn ++
};

// event listeners

playGame(getPlayers, gameBoard);

//  O  O  O
//  0  0  0
//  0  0  0

// All posible winning positions
// (0, 3, 6 - 1, 4, 7 - 2, 5, 8); columns
// (0, 1, 2 - 3, 4, 5 - 6, 7, 8); rows
// (0, 4, 8 - 2, 4, 6); diagonals
