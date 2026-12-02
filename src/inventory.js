let inventoryButton;
let invCloseButton;
let isInventoryOpen = false;

const invX = 400;
const invY = 250;
const invW = 800;
const invH = 450;

function createInvButton() {
    inventoryButton = createButton('INVENTORY');
    inventoryButton.size(120, 40);
    inventoryButton.position(mapSize / 2 - 60, height - 60);
    inventoryButton.mouseClicked(openInventory);
}

function openInventory() {
    if (isInventoryOpen || isSettingsOpen) return;
    isInventoryOpen = true;
    inventoryButton.hide();
    invCloseButton = createButton('X');
    invCloseButton.size(30, 30);
    invCloseButton.position(invX + invW - 40, invY + 10);
    invCloseButton.mouseClicked(closeInventory);
}

function closeInventory() {
    if (!isInventoryOpen) return;
    isInventoryOpen = false;
    invCloseButton.remove();
    inventoryButton.show();
}

function toggleInventory() {
    if (isInventoryOpen) {
        closeInventory();
    } else {
        openInventory();
    }
}

function drawInventory() {
    if (!isInventoryOpen) return;
    push();
    fill(255);
    stroke(0);
    strokeWeight(2);
    rect(invX, invY, invW, invH);
    line(invX + invW / 2, invY, invX + invW / 2, invY + invH);
    const invSprite = player.getSprite();
    const invSpriteW = 200;
    const invSpriteH = invSpriteW * invSprite.height / invSprite.width;
    imageMode(CENTER);
    image(invSprite, invX + invW / 4, invY + invH / 2, invSpriteW, invSpriteH);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(30);
    text('INVENTORY', invX + (invW * 3) / 4, invY + 40);
    pop();
}