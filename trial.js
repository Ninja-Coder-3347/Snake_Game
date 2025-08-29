let inputDir = { x: 0, y: 0 };
const foodSound = new Audio("eating_sound.mp3");
const gameOverSound = new Audio("game_over.mp3");
const moveSound = new Audio("direction.mp3");
const musicSound = new Audio("bgmusic.mp3");

musicSound.loop = true;
musicSound.volume = 0.3;

let speed = 6;
let lastPaintTime = 0;
let score = 0;
let snakeArr = [{ x: 13, y: 15 }];
let food = { x: 6, y: 7 };

const scoreSpan = document.getElementById("score");
let gameRunning = false;

// Autoplay handling
musicSound.play().catch(() => {
  document.addEventListener("keydown", () => {
    musicSound.play();
  }, { once: true });
});

//core game loop function
function main(ctime) {
  window.requestAnimationFrame(main);
  if ((ctime - lastPaintTime) / 1000 < 1 / speed) return;
  lastPaintTime = ctime;
  gameEngine();
}


//collision detection
function isCollide(sarr) {
  for (let i = 1; i < sarr.length; i++) {
    if (sarr[i].x === sarr[0].x && sarr[i].y === sarr[0].y) return true;
  }
  return (
    sarr[0].x <= 0 || sarr[0].x > 18 ||
    sarr[0].y <= 0 || sarr[0].y > 18
  );
}

function gameOver() {
  gameOverSound.play();
  musicSound.pause();
  gameRunning = false;
  alert(`Game Over! Score: ${score}. Press any key to restart.`);
}

function resetGame() {
  snakeArr = [{ x: 13, y: 15 }];
  inputDir = { x: 0, y: 0 };
  food = { x: 6, y: 7 };
  score = 0;
  scoreSpan.textContent = 0;// Updates the displayed score to zero.
  musicSound.currentTime = 0;//Resets the background music to the beginning.
  musicSound.play();
  gameRunning = true;//Sets the gameRunning flag to true, indicating the game is now active.
}

function gameEngine() {
  if (!gameRunning && (inputDir.x !== 0 || inputDir.y !== 0)) {
    resetGame();
    //If the game isn't running and the player presses an arrow key (meaning inputDir changes), it calls resetGame() to start a new game.
  }

  if (gameRunning && isCollide(snakeArr)) {
    gameOver();
    return;
    //If the game is running and the snake collides, call gameOver() and stop processing this frame.
  }

  if (gameRunning && snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
    //Checks if the snake's head is on the same spot as the food.
    foodSound.play();
    score++;
    scoreSpan.textContent = score;//Updates the score displayed on the screen.
    snakeArr.unshift({
      //This line of code runs right after your snake's head (snakeArr[0]) touches a food item. Its job is to make the snake grow longer at the spot where it just ate the food.
      x: snakeArr[0].x + inputDir.x,
      y: snakeArr[0].y + inputDir.y,
    });
    //This line runs right after the snake eats a food item. Its job is to place a new food item randomly somewhere on your game board.
    const a = 2, b = 17;
    food = {
      x: Math.round(a + (b - a) * Math.random()),
      y: Math.round(a + (b - a) * Math.random()),
    };
  }

  if (gameRunning) {//This block only runs if the game is active.
    for (let i = snakeArr.length - 2; i >= 0; i--) {
      snakeArr[i + 1] = { ...snakeArr[i] };
      //This loop moves all snake body segments forward. Each segment takes the position of the segment in front of it.
    }
    //Moves the snake's head in the current inputDir direction.
    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;
  }

  const board = document.getElementById("board");
  board.innerHTML = "";
  snakeArr.forEach((seg, idx) => {
    const div = document.createElement("div");
    div.style.gridRowStart = seg.y;//it shows the right adrrress where new element get created
    div.style.gridColumnStart = seg.x;
    div.classList.add(idx === 0 ? "head" : "snake");//it chech it is head or snakebody according to thme it will css class property to them
    board.appendChild(div);
  });

  const foodEl = document.createElement("div");
  foodEl.style.gridRowStart = food.y;
  foodEl.style.gridColumnStart = food.x;//both lin rtells the exact address of the food
  foodEl.classList.add("food");//this methood is used forr apply css prperty on js
  board.appendChild(foodEl);
}

window.addEventListener("keydown", (e) => {
  const prev = { ...inputDir };
  switch (e.key) {
    case "ArrowUp":
      if (prev.y !== 1) inputDir = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (prev.y !== -1) inputDir = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (prev.x !== 1) inputDir = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (prev.x !== -1) inputDir = { x: 1, y: 0 };
      break;
    default:
      return;
  }
  moveSound.play();
});

window.requestAnimationFrame(main);
