let settingsButton;
let closeButton;
let isSettingsOpen = false;
let volume = 50;
let volDown;
let volUp;
let exitButton;
let backgroundMusic;

const x = 600;
const y = 200;
const w = 400;
const h = 400;
const volStep = 5;

function createSettingsButton() {
  settingsButton = createButton('SETTINGS');
  settingsButton.size(80, 30);
  settingsButton.position(mapSize - 90, 10);
  settingsButton.mouseClicked(openSettings);
}

function openSettings() {
  if (isSettingsOpen || isInventoryOpen) return;
  isSettingsOpen = true;
  settingsButton.hide();

  closeButton = createButton('X');
  closeButton.size(30, 30);
  closeButton.position(x + w - 50, y - 10);
  closeButton.mouseClicked(closeSettings);

  volDown = createButton('▼');
  volDown.size(40, 40);
  volDown.position(720, 340);
  volDown.attribute('aria-label', 'Decrease volume');
  volDown.mouseClicked(() => changeVolume(-volStep));

  volUp = createButton('▲');
  volUp.size(40, 40);
  volUp.position(840, 340);
  volUp.attribute('aria-label', 'Increase volume');
  volUp.mouseClicked(() => changeVolume(volStep));

  exitButton = createButton('RESTART');
  exitButton.size(200, 40);
  exitButton.position(700, 500);
  exitButton.mouseClicked(exitToStart);

  closeButton.elt.focus();
}

function closeSettings() {
    isSettingsOpen = false;

    if (closeButton) {
        closeButton.remove();
        closeButton = null;
    }

    if (volDown) {
        volDown.remove();
        volDown = null;
    }

    if (volUp) {
        volUp.remove();
        volUp = null;
    }

    if (exitButton) {
        exitButton.remove();
        exitButton = null;
    }

    if (settingsButton && isRunning) {
        settingsButton.show();
    }
}

function toggleSettings() {
  if (isSettingsOpen) {
    closeSettings();
  } else {
    openSettings();
  }
}

function changeVolume(amount) {
  volume = constrain(volume + amount, 0, 100);
  if (backgroundMusic) backgroundMusic.setVolume(volume / 100);
}

function exitToStart() {
  isRunning = false;
  isSelecting = true;
  isSettingsOpen = false;
  isInventoryOpen = false;

  selectedItem = null;

  showStartScreen();
  if (isSettingsOpen) closeSettings();
  isInventoryOpen = false;
  selectedItem = null;

  if (settingsButton) {
    settingsButton.remove();
    settingsButton = null;
  }

  resetGame();
  if (button) button.elt.focus();
}

function drawSettings() {
  if (!isSettingsOpen) return;

  push();
  fill(255);
  stroke(0);
  strokeWeight(2);
  image(settings_background, x + 10, y - 20);

  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(30);
  text('SETTINGS', x + w / 2, y + 40);

  textSize(24);
  text('VOLUME', x + w / 2, 300);

  textSize(30);
  text(volume, x + w / 2, 360);
  pop();
}