let isSelecting = false;
let isRunning = false;
let loaded = false;
let spriteHeight;
let player;
let exitButton2;
let enemyControllerArray = [];
let dyingSoundPlayed = false;

function showStartScreen() {
    if (button) button.remove();
    for (let b of charButtons) b.remove();
    charButtons = [];
    clear();
    image(start_background, 0, 0);
    image(start_logo, 0, 0);

    textSize(70);
    textAlign(CENTER, CENTER);
    fill(255);
    button = createImg('src/art/PlayButton.png', 'Play');
    button.position(700, 450);
    button.size(200, 200);
    button.style('cursor', 'pointer');
    button.mouseClicked(startGame);
}


function startGame() {
    if (isSelecting) return;
    isSelecting = true;
    button.remove();

    for (let i = 0; i < characters.length; i++) {
        let b = createImg("src/art/" + characters[i].name +"_Text.png")
        b.size(120, 40);
        b.position(540 + i * 200, 500);
        b.mouseClicked(() => chooseCharacter(i));
        charButtons.push(b);
    }
}

function chooseCharacter(i) {
    if (!loaded) return;

    down = characters[i].down;
    left = characters[i].left;
    up = characters[i].up;
    right = characters[i].right;
    player.setSprite(down);
    player.setClassID(i)
    resetPotions();
    selectDefaultItem();

    for (let b of charButtons) b.remove();
    charButtons = [];

    isSelecting = false;
    isRunning = true;
    spriteHeight = spriteWidth * player.getSprite().height / player.getSprite().width;

    createSettingsButton();
    drawInventoryButton();
    backgroundMusic.loop();
}

function entitiesAlive() {
    wallArray = wallArray.filter(wall => wall.isAlive());
    enemyArray = enemyArray.filter(enemy =>
        enemy.isAlive() || !enemy.isDeathAnimationFinished()
    );

    enemyControllerArray = enemyControllerArray.filter(controller =>
        controller.enemy.isAlive() ||
        !controller.enemy.isDeathAnimationFinished()
    );
}

function gameOver() {
    image(death_screen, 0, 0);

    if (!exitButton2) {
        exitButton2 = createButton('RESTART');
        exitButton2.size(200, 40);
        exitButton2.position(700, 700);
        exitButton2.mousePressed(resetGame);
    }
}

function initializeGame() {
    // Create player
    player = new Player(400, 400, 6, 10);
    playerController = new PlayerController(player);

    // Create walls
    wallArray = [];
    for (let i = 0; i < 5; i++) {
        wallArray.push(new Wall(50 * i, 50 * i));
    }

    // Create enemies and their controllers
    enemyArray = [];
    enemyControllerArray = [];

    let enemyTypes = Object.values(EnemyType);

    for (let i = 0; i < 3; i++) {
        let enemy = new Enemy(
            50 + (50 * i),
            100 + (50 * i),
            enemyTypes[i]
        );

        enemyArray.push(enemy);
        enemyControllerArray.push(
            new EnemyController(enemy, player)
        );
    }

    // Reset timers
    lastDamageTime = -Infinity;
    lastTime = millis();
}

function resetGame() {
    isRunning = false;
    isSelecting = false;
    isSettingsOpen = false;
    dyingSoundPlayed = false;
    isInventoryOpen = false;
    selectedItem = null;
    resetPotions();

    closeSettings();
    if (settingsButton) {
        settingsButton.remove();
        settingsButton = null;
    }

    if (exitButton2) {
        exitButton2.remove();
        exitButton2 = null;
    }

    if (backgroundMusic && backgroundMusic.isPlaying()) {
        backgroundMusic.stop();
    }
    // Reset game entities
    initializeGame();

    lastDamageTime = -Infinity;
    lastTime = millis();

    showStartScreen();
}