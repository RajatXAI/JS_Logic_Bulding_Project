const board = document.querySelector(".board");
const startBtn = document.querySelector(".btn-start");  
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartBtn = document.querySelector(".btn-restart");

const highScoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

let highScore = parseInt(localStorage.getItem("highScore")) || 0;
let score = 0;
let time = `00-00`;
let timerIntervalId = null;

highScoreElement.textContent = highScore;


const blockHeight = 50;
const blockWidth = 50;


const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)};    
const blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  }, 
];

let direction = "left";


for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    console.log(i, j);
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${i}-${j}`] = block;
  }
}

function renderSnake() {

    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add("food");

    if(direction === "left"){
        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        };
    }else if(direction === "right"){
        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        };
    }else if(direction === "up"){
        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        };
    }else if(direction === "down"){
        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        };
    }else{
        head = {    
            x: snake[0].x,
            y: snake[0].y
        };
    }   

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){

        clearInterval(intervalId);

        modal.style.display = "flex";   
        startGameModal.style.display = "none";
        gameOverModal.style.display = "flex";
        return;
    }

    if(head.x === food.x && head.y === food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

        score += 10;
        scoreElement.textContent = score

        if(score > highScore){

            highScore = score;
            localStorage.setItem("highScore", highScore.toString());
            highScoreElement.textContent = highScore;

        }
    }

    snake.forEach((part) => {
        const block = blocks[`${part.x}-${part.y}`];
        block.classList.remove("fill");
    });

    snake.unshift(head);
    snake.pop();

    snake.forEach((part) => {
        const block = blocks[`${part.x}-${part.y}`];
        block.classList.add("fill");
    });
}



startBtn.addEventListener("click", () =>{

    modal.style.display = "none";

    intervalId = setInterval(() =>{
        renderSnake();
    }, 300);

    timerIntervalId = setInterval(() =>{
        let [min, sec] = time.split("-").map(Number);
        if(sec === 59){
            min+=1;
            sec = 0;
        }else{
            sec+=1;
        }

        time = `${min}-${sec}`
        timeElement.textContent = time;
    }, 1000)

})

restartBtn.addEventListener("click", restartGame);

function restartGame(){

    score = 0;
    time = `00-00`;

    scoreElement.textContent = score;
    timeElement.textContent = time; 
    highScoreElement.textContent = highScore;

    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((part) => {
        blocks[`${part.x}-${part.y}`].classList.remove("fill");
    });

    modal.style.display = "none";
    direction = "down";
    snake = [{x: 1,y: 3,},];
    food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)};
    intervalId = setInterval(() =>{renderSnake();}, 300);

}






addEventListener("keydown", (e) => {
    if(e.key === "ArrowLeft"){
        direction = "left";
    }else if(e.key === "ArrowRight"){
        direction = "right";
    }else if(e.key === "ArrowUp"){
        direction = "up";
    }else if(e.key === "ArrowDown"){
        direction = "down";
    }
});  