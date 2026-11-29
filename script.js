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
const generateBoard = (board) => {
  board.forEach((item, index) => {
    const button = document.createElement("button");
    button.dataset.id = `${index}`;
    button.addEventListener("click", (e) => {
      console.log(e.target);
    });
    container.appendChild(button);
  });
};

const playGame = (players, board) => {
  getPlayers();
  generateBoard(board.grid);

  const { player1, player2 } = players();
  let activePlayer;
  let turn = 1;

  activePlayer = player1;

  if (turn === 10) {
    return;
  } else {
    // activePlayer selects space in grid in UI
    // check if space is available in gridArray[index]
    // if(gridArray[index] !== "") return
    //  else populate gridArray[index] in UI with activePlayer marker
    // end activePlayer turn
    // switch the active player
    // turn ++
  }

  ////////////////// CODE TO GET REFACTORED //////////////////////////////

  // check turn
  //if turn === 10; return
  // else
  //player 1 === active player
  // player 1 selects space in grid in UI
  // check if space is available in gridArray[index]
  // if(gridArray[index] !== "") return
  //  else populate gridArray[index] in UI with player1 marker
  // end player1 turn ---player1 === inactivePlayer
  // turn ++
  // if turn === 10; return
  // else
  // player 2 === active player
  // player 2 selects space in grid in UI
  // check if space is available in gridArray[index]
  // if(gridArray[index] !== "") return
  //  else populate gridArray[index] in UI with player2 marker
  // end player2 turn ---player2 === inactivePlayer
  // end turn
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
