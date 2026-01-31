const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = true;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", cellClick));

function cellClick() {
    const index = this.dataset.index;

    if(board[index] !== "" || !running) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();
}

function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

function checkWinner() {
    let won = false;

    for(let pattern of winPatterns){
        const [a,b,c] = pattern;
        if(board[a] && board[a] === board[b] && board[a] === board[c]){
            won = true;
            break;
        }
    }

    if(won){
        statusText.textContent = `🎉 Player ${currentPlayer} Wins`;
        running = false;
    }
    else if(!board.includes("")){
        statusText.textContent = "Draw 🤝";
        running = false;
    }
    else{
        changePlayer();
    }
}

function restartGame(){
    board = ["", "", "", "", "", "", "", "", ""];
    running = true;
    currentPlayer = "X";
    statusText.textContent = `Player X Turn`;
    cells.forEach(cell => cell.textContent = "");
}
