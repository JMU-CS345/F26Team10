let inventoryBackground;
let itemImages = [];
let attackImages = [];
let selectedItem = null;
const panelX = 400;
const panelY = 175;
const gridX = 446;
const gridY = 98;
const cellW = 76;
const cellH = 72;
const boxX = 288;
const boxY = 204;
const boxW = 78;
const boxH = 76;
const inventoryButtonW = 80;
const inventoryButtonH = 80;
const closeSize = 36;
const items = [
    { file: 'Pink_Potion.png', attack: 'Pink_Potion_A.png', type: 'potion' },
    { file: 'Red_Potion.png', attack: 'Red_Potion_A.png', type: 'potion' },
    { file: 'Orange_Potion.png', attack: 'Orange_Potion_A.png', type: 'potion' },
    { file: 'Yellow_Potion.png', attack: 'Yellow_Potion_A.png', type: 'potion' },
    { file: 'Green_Potion.png', attack: 'Green_Potion_A.png', type: 'potion' },
    { file: 'Blue_Potion.png', attack: 'Blue_Potion_A.png', type: 'potion' },
    { file: 'Purple_Potion.png', attack: 'Purple_Potion_A.png', type: 'potion' },
    { file: 'Black_Potion.png', attack: 'Black_Potion_A.png', type: 'potion' },
    { file: 'Pink_Sword.png', attack: 'Pink_Sword_A.png', type: 'sword' },
    { file: 'Red_Sword.png', attack: 'Red_Sword_A.png', type: 'sword' },
    { file: 'Orange_Sword.png', attack: 'Orange_Sword_A.png', type: 'sword' },
    { file: 'Yellow_Sword.png', attack: 'Yellow_Sword_A.png', type: 'sword' },
    { file: 'Green_Sword.png', attack: 'Green_Sword_A.png', type: 'sword' },
    { file: 'Blue_Sword.png', attack: 'Blue_Sword_A.png', type: 'sword' },
    { file: 'Purple_Sword.png', attack: 'Purple_Sword_A.png', type: 'sword' },
    { file: 'Black_Sword.png', attack: 'Black_Sword_A.png', type: 'sword' },
];

function inventoryButtonX() {
    return width / 2 - inventoryButtonW / 2;
}

function inventoryButtonY() {
    return height - inventoryButtonH - 20;
}

function closeButtonX() {
    return panelX + 800 - closeSize - 20;
}

function closeButtonY() {
    return panelY + 20;
}

function closeInventory() {
    isInventoryOpen = false;
}


function loadInventoryImages() {
    inventoryBackground = loadImage('src/art/Inventory_Background.png');
    itemImages = items.map(item => loadImage('src/art/' + item.file));
    attackImages = items.map(item => loadImage('src/art/' + item.attack));
}

function drawInventory() {
    if (!isInventoryOpen) return;
    image(inventoryBackground, panelX, panelY, 800, 450);

    let character = characters[player.getClassID()];
    let sprite;

    switch (player.getDirection()) {
        case 'down':
            sprite = character.down;
            break;
        case 'up':
            sprite = character.up;
            break;
        case 'left':
            sprite = character.left;
            break;
        case 'right':
            sprite = character.right;
            break;
    }

    image(sprite, panelX + 60, panelY + 80, 180, 270);

    for (let i = 0; i < itemImages.length; i++) {
        let x = panelX + gridX + (i % 4) * cellW;
        let y = panelY + gridY + Math.floor(i / 4) * cellH;
        image(itemImages[i], x + 4, y + 4, cellW - 8, cellH - 8);
        if (itemImages[i] === selectedItem) {
            noFill();
            stroke(255, 215, 0);
            strokeWeight(1);
            rect(x + 2, y + 2, cellW - 4, cellH - 4);
            noStroke();
        }
    }
    if (selectedItem) {
        image(selectedItem, panelX + boxX, panelY + boxY, boxW, boxH);
    }
    drawInvCloseButton();
    drawPotionInfo();
    drawSwordInfo();
}

function drawInventoryButton() {
    push();
    fill(179, 179, 210);
    stroke(150, 150, 190);
    strokeWeight(4);
    rect(inventoryButtonX(), inventoryButtonY(), inventoryButtonW, inventoryButtonH, 8);
    noStroke();
    if (selectedItem) {
        image(selectedItem, inventoryButtonX() + 6, inventoryButtonY() + 6, inventoryButtonW - 12, inventoryButtonH - 12);
    } else {
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(16);
        text('ITEMS', inventoryButtonX() + inventoryButtonW / 2, inventoryButtonY() + inventoryButtonH / 2);
    }
    pop();
}

function drawInvCloseButton() {
    push();
    fill(200, 200, 200);
    stroke(150, 50, 50);
    strokeWeight(3);
    rect(closeButtonX(), closeButtonY(), closeSize, closeSize, 6);
    stroke(255);
    strokeWeight(4);
    let padding = 10;
    line(closeButtonX() + padding, closeButtonY() + padding,
        closeButtonX() + closeSize - padding, closeButtonY() + closeSize - padding);
    line(closeButtonX() + closeSize - padding, closeButtonY() + padding,
        closeButtonX() + padding, closeButtonY() + closeSize - padding);
    pop();
}

function inventoryClick() {
    if (!isRunning) return;
    if (mouseX >= inventoryButtonX() && mouseX <= inventoryButtonX() + inventoryButtonW &&
        mouseY >= inventoryButtonY() && mouseY <= inventoryButtonY() + inventoryButtonH) {
        isInventoryOpen = !isInventoryOpen;
        return;
    }
    if (!isInventoryOpen) return;
    if (mouseX >= closeButtonX() && mouseX <= closeButtonX() + closeSize &&
        mouseY >= closeButtonY() && mouseY <= closeButtonY() + closeSize) {
        isInventoryOpen = false;
        return;
    }
    let col = Math.floor((mouseX - (panelX + gridX)) / cellW);
    let row = Math.floor((mouseY - (panelY + gridY)) / cellH);
    let index = row * 4 + col;
    if (col >= 0 && col < 4 && row >= 0 && row < 4 && index < itemImages.length) {
        selectedItem = itemImages[index];
    }
}

function selectDefaultItem() {
    const i = items.findIndex(item => item.file === 'Blue_Sword.png');
    selectedItem = itemImages[i];
}

