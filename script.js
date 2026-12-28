const engineSound = document.getElementById("engineSound");
const crashSound = document.getElementById("crashSound");
const passSound = document.getElementById("passSound");
//
const playerCar = document.getElementById("playerCar");

const road = document.getElementById("road");
const scoreValue = document.getElementById("scoreValue");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let score = 0;
let isPlaying = false;
let carX = (road.clientWidth - playerCar.offsetWidth) / 2;
let scoreInterval, obstacleInterval;

playerCar.style.left = carX + "px";


startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

leftBtn.addEventListener("click", () => moveCar("left"));
rightBtn.addEventListener("click", () => moveCar("right"));

document.addEventListener("keydown", function(e) {
    if (e.key === "ArrowLeft") {
        moveCar("left");
    }

    if (e.key === "ArrowRight") {
        moveCar("right");
    }
});

function startGame() {
    resetGame();

    startBtn.style.display = "none";
    restartBtn.style.display = "none";

    isPlaying = true;    //
    engineSound.currentTime = 0;
engineSound.play().catch(err => console.log("Engine sound error:", err)); //

    scoreInterval = setInterval(() => {
        score++;
        scoreValue.textContent = score;
    }, 200);

    obstacleInterval = setInterval(spawnObstacle, 1200);

    
}


function resetGame() {
    score = 0;
    scoreValue.textContent = 0;
   carX = (road.clientWidth - playerCar.offsetWidth) / 2;
playerCar.style.left = carX + "px";
    playerCar.classList.remove("crash");

    const oldEnemies = document.querySelectorAll(".obstacle");
    oldEnemies.forEach(e => e.remove());

    clearInterval(scoreInterval);
    clearInterval(obstacleInterval);
}

function moveCar(direction) {
    if (!isPlaying) return;

    const maxX = road.clientWidth - playerCar.offsetWidth;

    if (direction === "left") {
        carX = Math.max(0, carX - 25);
    }

    if (direction === "right") {
        carX = Math.min(maxX, carX + 25);
    }

    playerCar.style.left = carX + "px";
}


function spawnObstacle() {
    const enemy = document.createElement("div");
    enemy.classList.add("obstacle");
    enemy.style.left = Math.random() * 250 + "px";
    road.appendChild(enemy);

    let posY = -130;

    const fall = setInterval(() => {
        if (!isPlaying) return;

        posY += 5;
        enemy.style.top = posY + "px";

        if (detectCollision(enemy)) {
            handleCrash(enemy, fall);
        }

       if (posY > 700) {  //
    clearInterval(fall);

    passSound.currentTime = 0;
    passSound.play().catch(err => console.log("Pass sound error:", err));

    enemy.remove();
}
//
    }, 20);
}


function detectCollision(enemy) {
    const p = playerCar.getBoundingClientRect();
    const e = enemy.getBoundingClientRect();

    return !(
        p.bottom < e.top ||
        p.top > e.bottom ||
        p.right < e.left ||
        p.left > e.right
    );
}


function handleCrash(enemy, fall) {
    clearInterval(fall);

    playerCar.classList.add("crash");
    isPlaying = false;

    engineSound.pause();

crashSound.currentTime = 0; //
crashSound.play().catch(err => console.log("Crash sound error:", err)); //

    clearInterval(scoreInterval);
    clearInterval(obstacleInterval);

    setTimeout(() => {
        enemy.remove();
        restartBtn.style.display = "block";
    }, 500);
}
