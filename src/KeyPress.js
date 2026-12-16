let attackKeyHeld = false;

function keyPressed() {
  if (keyCode === ESCAPE) {
    if (isRunning) toggleSettings();
    return;
  }



  if (isRunning && isSettingsOpen) {
    if (keyCode === UP_ARROW) {
      changeVolume(volStep);
    } else if (keyCode === DOWN_ARROW) {
      changeVolume(-volStep);
    }
    return false;
  }

  if (key === 'e' || key === 'E') {
    if (isRunning) isInventoryOpen = !isInventoryOpen;
    return;
  }
  if (isInventoryOpen) return;
}

function keyReleased() {
  if (key === ' ') {
    attackKeyHeld = false;
    playerController.attack()
  }
}

function handleMovement() {
    if (!isRunning || isSettingsOpen || isInventoryOpen) {
        return;
    }

    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
        playerController.move('a');
    }
    else if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
        playerController.move('d');
    }
    else if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
        playerController.move('w');
    }
    else if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
        playerController.move('s');
    }

    if (key === 'k' || key === 'K') {
        playerController.killAllEnemies(); // use whatever your instance is called
    }
}