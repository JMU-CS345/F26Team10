let inventoryBackground;
let itemImages = [];
let selectedItem = null;
const panelX = 0;
const panelY = 25;
const gridX = 446;
const gridY = 98;
const cellW = 76;
const cellH = 72;
const boxX = 288;
const boxY = 204;
const boxW = 78;
const boxH = 76;

function loadInventoryImages() {
    inventoryBackground = loadImage('src/art/Inventory_Background.png');
    let itemFiles = ['Potion.png', 'Sword.png'];
    for (let file of itemFiles) {
        itemImages.push(loadImage('src/art/' + file));
    }
}

function drawInventory() {
    if (!isInventoryOpen) return;
    image(inventoryBackground, panelX, panelY, 800, 450);
    image(player.getSprite(), panelX + 60, panelY + 80, 180, 270);

    for (let i = 0; i < itemImages.length; i++) {
        let x = panelX + gridX + (i % 4) * cellW;
        let y = panelY + gridY + Math.floor(i / 4) * cellH;
        image(itemImages[i], x + 4, y + 4, cellW - 8, cellH - 8);
        if (itemImages[i] === selectedItem) 
        {
            noFill();
            stroke(255, 215, 0);
            strokeWeight(3);
            rect(x + 2, y + 2, cellW - 4, cellH - 4);
            noStroke();
        }    
    }
    if (selectedItem) {
        image(selectedItem, panelX + boxX, panelY + boxY, boxW, boxH);
    }
}

function inventoryClick() {
    if (!isInventoryOpen) return;
    let col = Math.floor((mouseX - (panelX + gridX)) / cellW);
    let row = Math.floor((mouseY - (panelY + gridY)) / cellH);
    let index = row * 4 + col;
    if (col >= 0 && col < 4 && row >= 0 && row < 4 && index < itemImages.length) {
        selectedItem = itemImages[index];
    }
}

