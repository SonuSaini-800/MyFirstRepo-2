const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");

let currentPlayer = "X";
let gameOver = false;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        if (cell.textContent !== "" || gameOver) {
            return;
        }

        cell.textContent = currentPlayer;

        checkWinner();

        if (!gameOver) {
            currentPlayer =
                currentPlayer === "X" ? "O" : "X";

            message.textContent =
                `Player ${currentPlayer}'s Turn`;
        }
    });
});

function checkWinner() {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent
        ) {
            message.textContent =
                `Player ${cells[a].textContent} Wins!`;

            gameOver = true;
            return;
        }
    }

    const draw = [...cells].every(
        cell => cell.textContent !== ""
    );

    if (draw) {
        message.textContent = "It's a Draw!";
        gameOver = true;
    }
}

function restartGame() {

    cells.forEach(cell => {
        cell.textContent = "";
    });

    currentPlayer = "X";
    gameOver = false;

    message.textContent = "Player X's Turn";
}