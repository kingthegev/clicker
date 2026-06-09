let level = document.getElementById("level");

let hp = document.getElementById("hp");

let attack = document.getElementById("attack");

let reset = document.getElementById("reset");


let gameData = {
    level: 1,
    currentHp: 100,
    maxHp: 100
};


let saveData = localStorage.getItem("bossSaveGame")

if (saveData != null) {
    gameData = JSON.parse(saveData)
    
    level.textContent = gameData.level;

    hp.textContent = gameData.currentHp;
}


function minus() {
    gameData.currentHp--;
    if (gameData.currentHp <= 0) {
        gameData.level++;
        gameData.maxHp += 50;
        gameData.currentHp = gameData.maxHp;
    }
    level.textContent = gameData.level;
    hp.textContent = gameData.currentHp;
    localStorage.setItem("bossSaveGame", JSON.stringify(gameData))
}

attack.addEventListener("click", minus);

function restart() {
    gameData.level = 1;
    gameData.maxHp = 100;
    gameData.currentHp = 100;

    level.textContent = gameData.level;

    hp.textContent = gameData.currentHp;

    localStorage.removeItem("bossSaveGame");
}

reset.addEventListener("click", restart);