let isSelecting = false;
let isRunning = false;
let loaded = false;
let spriteHeight;
let player;
let exitButton2;
let currentArea;
let door;
let pedestalArray;
let enemyArray;
let enemyControllerArray;
let wallArray;
let dyingSoundPlayed = false;
let dungeonLevel = 0;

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

    if (button) {
        button.remove();
    }
    button = createImg('src/art/PlayButton.png', 'Play');
    button.position(700, 450);
    button.size(200, 200);
    button.style('cursor', 'pointer');
    button.mouseClicked(startGame);
}


function startGame() {
    if (isSelecting) return;
    isSelecting = true;
    if (button) {
        button.remove();
        button = null;
    }

    for (let i = 0; i < characters.length; i++) {
        let b = createImg("src/art/" + characters[i].name + "_Text.png", 'Mage');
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
    backgroundMusic.setVolume(soundLevel());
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
        exitButton2 = createImg('src/art/Restart_Button.png', 'Restart');
        exitButton2.size(200, 75);
        exitButton2.position(700, 700);
        exitButton2.mousePressed(resetGame);
    }
}

function initializeGame() {
    currentArea = 'safe';

    // Create player
    player = new Player(50, 350, 6, 10);
    playerController = new PlayerController(player);

    //Create door
    door = new Door(1500, 350);

    //Create upgrade pedestals
    pedestalArray = [];

    // Reset timers
    lastDamageTime = -Infinity;
    lastTime = millis();

    // Starts at a safe zone
    wallArray = [];
    enemyArray = [];
    enemyControllerArray = [];
    dungeonLevel = 0;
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

function canEnterDoor() {
    if (!player || !door) {
        return false;
    }
    return player.getX() === door.getX() && player.getY() === door.getY();
}

function areaTransition() {
    if (currentArea === 'safe') {
        // Enter dungeon
        currentArea = 'dungeon';
        pedestalArray = [];
        // Increase level/difficulty
        dungeonLevel++;

        // Generate a fresh dungeon
        generateDungeon();

        // Move player to dungeon entrance
        playerController.setPosition(50, 350);
    }
    else if (currentArea === 'dungeon') {
        // Return to safe area
        currentArea = 'safe';

        // Remove the dungeon
        wallArray = [];
        enemyArray = [];
        enemyControllerArray = [];
        generateSafeArea();

        // Move player to safe area entrance
        playerController.setPosition(50, 350);
    }
}
function updateDoorState() {
    if (currentArea !== 'dungeon') return;

    // Check whether any enemies are still alive
    let enemiesRemaining = enemyArray.some(enemy => enemy.isAlive());

    // Door opens when no enemies remain
    door.setOpen(!enemiesRemaining);
}

function updatePedestals() {
    for (let pedestal of pedestalArray) {
        if (!pedestal.isAlive()) {
            player.upgrade(pedestal.getHeldItem());

            // Remove both pedestals
            pedestalArray = [];
            break;
        }
    }
}