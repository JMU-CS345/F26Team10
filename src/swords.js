function drawSwordInfo() {
    const col = Math.floor((mouseX - (panelX + gridX)) / cellW);
    const row = Math.floor((mouseY - (panelY + gridY)) / cellH);
    if (col < 0 || col > 3 || row < 0 || row > 3) return;
    const item = items[row * 4 + col];
    if (!item || item.type !== 'sword') return;
    const name = item.file.replace('.png', '').replace('_', ' ');
    const description = `${name}: ${rounded(player.getDamage())} damage | no mana`;

    push();
    textSize(14);
    textAlign(LEFT, CENTER);
    const w = textWidth(description) + 16;
    const x = Math.min(mouseX + 12, width - w - 5);
    noStroke();
    fill(20, 20, 30, 230);
    rect(x, mouseY + 12, w, 28, 6);
    fill(255);
    text(description, x + 8, mouseY + 26);
    pop();
}

