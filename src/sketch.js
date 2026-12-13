const mapSize = 1600;
const gridDivision = 50;
let button;

let charButtons = [];
let settings;

let lastTime = 0;
const interval = 500;

let lastDamageTime = -Infinity;
const invulnerabilityDuration = 2000; // 3 seconds

const playerSize = 50;
const spriteWidth = 40;

let isInventoryOpen = false;


async function setup() {
  createCanvas(mapSize, mapSize / 2);
  initializeGame();
  showStartScreen();

  loaded = true;
}

function draw() {
  if (isSelecting) {
    background(220);
    drawSelect();
  }
  if (isRunning) {
    if (loaded) {
      if (!player.isAlive()) {
        if (!dyingSoundPlayed) {
          dyingSoundPlayed = true;
          backgroundMusic.stop();
          playSoundEffects(dyingSound);
          isInventoryOpen = false;
          closeSettings();
          if (settingsButton) settingsButton.hide();
        }
        gameOver();
        return;
      }
      handleMovement();
      drawBackground();
      drawGrid();
      drawPlayer();
      drawWalls();
      playerController.drawAttack();

      if (currentArea === 'dungeon') {
        updateDoorState();
      }

      if (currentArea === 'safe') {
        drawPedestals();
        updatePedestals();
      }

      if (door.getOpen()) {
        drawDoor();
      }

      entitiesAlive();
      drawEnemies();

      enemyCollision();
      if (millis() - lastTime >= interval) {
        lastTime = millis();
        updateEnemies();
      }

      drawSettings();
      drawInventoryButton();
      if (isRunning) updateMana();
      drawInventory();
      drawStatusBackground();
      drawStars(player);
      drawHearts(player);

      // Shows the player which dungeon they are in
      drawDungeonLevel();
    }
  }
}

function drawSelect() {
  image(basicBackgroundSprite, 0, 0);
  image(chooseCharacterSprite, 400, 100);

  if (loaded) {
    for (let i = 0; i < characters.length; i++) {
      let img = characters[i].down;
      let w = 80;
      let h = w * img.height / img.width;
      image(img, 600 + i * 200 - w / 2, 350, w, h);
    }
  }
}

/* Iterates through the X and Y coords to create a line every 50 spaces */
function drawGrid() {
  stroke(1);

  /* Vertical lines*/
  for (let i = 0; i < mapSize + 1; i += gridDivision) {
    line(i, 0, i, mapSize);
  }

  /* Horizontal lines */
  for (let i = 0; i < mapSize + 1; i += gridDivision) {
    line(0, i, mapSize, i);
  }
}

function drawPlayer() {

  let currentTime = millis();

  // Check if the player is currently invulnerable
  let isInvulnerable =
    currentTime - lastDamageTime < invulnerabilityDuration;

  // Blink every 150 milliseconds
  let isVisible = Math.floor(currentTime / 150) % 2 === 0;

  // Don't draw the player during the invisible part of the blink
  if (isInvulnerable && !isVisible) {
    return;
  }

  let direction;
  switch (player.getDirection()) {
    case 'down':
      direction = down;
      break;
    case 'up':
      direction = up;
      break;
    case 'left':
      direction = left;
      break;
    case 'right':
      direction = right;
      break;
  }
  image(direction, player.getX(), player.getY(), spriteWidth, spriteHeight);
}

function drawWalls() {
  for (wall of wallArray) {
    image(wall.getSprite(), wall.getX(), wall.getY());
  }
}

function drawBackground() {
  if (currentArea === 'safe') image(backgroundSprite.safe, 0, 0);
  else if (currentArea === 'dungeon') image(backgroundSprite.dungeon, 0, 0);
}

function drawEnemies() {
  for (const controller of enemyControllerArray) {
    let enemy = controller.enemy;

    if (!enemy.isAlive()) {
      image(
        enemy.deathSprite,
        enemy.getX(),
        enemy.getY()
      );
      continue;
    }
    if (controller.shouldFlash()) continue;

    image(
      enemy.getSprite(),
      enemy.getX(),
      enemy.getY(),
    );
  }
}

function updateEnemies() {
  if (isSettingsOpen || isInventoryOpen) return;

  for (enemy of enemyControllerArray) {
    enemy.move();
  }
}

function enemyCollision() {
  if (isSettingsOpen || isInventoryOpen) return;

  let currentTime = millis();

  // Check whether the player is still invulnerable
  if (currentTime - lastDamageTime < invulnerabilityDuration) {
    return;
  }

  for (const enemy of enemyArray) {
    if (!enemy.isAlive()) {
      continue;
    }

    // Check whether the player and enemy occupy the same tile
    if (enemy.getX() === player.getX() && enemy.getY() === player.getY()) {

      player.takeDamage(enemy.getDamage());

      // Start the invulnerability period
      lastDamageTime = currentTime;

      // Only take damage from one enemy per collision check
      break;
    }
  }
}

function mouseClicked() {
  inventoryClick();
}

function drawHearts(player) {
  const size = 24;
  for (let i = 0; i < player.maxHealth / 2; i++) {
    const remaining = player.getHealth() - i * 2;
    const image_ = remaining >= 2 ? heartImages.full
      : remaining === 1 ? heartImages.half
        : heartImages.empty;
    image(image_, 10 + i * (size + 4), 60, size, size);
  }
}

function drawStars(player) {
  const size = 24;
  for (let i = 0; i < player.maxMana / 2; i++) {
    const remaining = player.getMana() - i * 2;
    const image_ = remaining >= 2 ? starImages.full
      : remaining >= 1 ? starImages.half
        : starImages.empty;
    image(image_, 10 + i * (size + 4), 10, size, size);
  }
}

function drawDoor() {
  if (currentArea === 'dungeon') {
    updateDoorState();
  }
  push();

  translate(1598, 312);
  scale(-1, 1);

  image(door.getSprite(), 0, 0);

  pop();
}

function drawPedestals() {
  for (let pedestal of pedestalArray) {
    image(pedestal.getSprite(), pedestal.getX(), pedestal.getY(), 50, 50);
    drawUpgrades(pedestal.getHeldItem(), pedestal);
  }
}

function drawUpgrades(upgrade, pedestal) {
  switch (upgrade) {
    case Upgrades.HEAL:
      image(heartImages.full, pedestal.getX() + 10, pedestal.getY() - 10)
      break;
    case Upgrades.MAXHEALTH:
      image(heartImages.empty, pedestal.getX() + 10, pedestal.getY() - 10)
      break;
    case Upgrades.MANA:
      image(starImages.full, pedestal.getX() + 10, pedestal.getY() - 10)
      break;
    case Upgrades.MAXMANA:
      image(starImages.empty, pedestal.getX() + 10, pedestal.getY() - 10)
      break;
    case Upgrades.DAMAGE:
      image(attackSprite, pedestal.getX() + 10, pedestal.getY() - 10)
      break;
  }
}

function drawStatusBackground() {
  const size = 32;
  const padding = 8;
  const barHeight = 50 - 10 + size + padding * 2;
  push();
  noStroke();
  fill(255, 127);
  rect(0, 0, width, barHeight + (10 - padding));
  pop();
}

// Lets the player know which level they are on
function drawDungeonLevel() {
  push();
  if (currentArea === 'safe') {
    image(safeZoneSprite, width / 2 - 200 / 2, 0, 200, 50);
  } else {
    const label = String(dungeonLevel);
    const gap = 10;
    fill(0);
    textSize(30);
    textAlign(LEFT, CENTER);
    const total = 150 + gap + textWidth(label);
    const startX = width / 2 - total / 2;

    image(dungeonLevelSprite, startX, 0, 150, 50);
    text(label, startX + 150 + gap, 28);
  }
  pop();
}
