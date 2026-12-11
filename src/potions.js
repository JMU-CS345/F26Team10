const FIRE = 0, ICE = 1, PSYCHIC = 2;
const potions = {
    'Pink_Potion.png': { name: 'Charm', info: 'Long stun', mana: 3, damage: 0, stun: 2000, boost: PSYCHIC },
    'Red_Potion.png': { name: 'Flame', info: 'Big damage', mana: 3, damage: 2, stun: 500, boost: FIRE },
    'Orange_Potion.png': { name: 'Ember', info: 'Hits around you', mana: 3, damage: 1.5, stun: 500, boost: FIRE },
    'Yellow_Potion.png': { name: 'Spark', info: 'Small damage', mana: 1, damage: 0.5, stun: 300 },
    'Green_Potion.png': { name: 'Heal', info: '+1 health, ONLY once', mana: 3, heal: true },
    'Blue_Potion.png': { name: 'Frost', info: 'Long freeze', mana: 3, damage: 0, stun: 2000, boost: ICE },
    'Purple_Potion.png': { name: 'Mind Hit', info: 'Damage and stun', mana: 3, damage: 1, stun: 1000, boost: PSYCHIC },
    'Black_Potion.png': { name: 'Black Ice', info: 'Damage and strong push', mana: 3, damage: 1, stun: 1000, boost: ICE },
};

let healUsed = false;
function resetPotions() {
    player.setMana(player.maxMana);
    healedUsed = false;
}

function selectedPotion() {
    return potions[items[itemImages.indexOf(selectedItem)]?.file];
}

function potionCanBeUsed(potion) {
    if (player.getMana() < potion.mana) return false;
    return !potion.heal || (!healUsed && player.getHealth() < player.maxHealth);
}

function potionPowers(potion) {
    if (potion.heal) return 1;
    if (potion.boost === undefined) return 1;
    return player.getClassID() === potion.boost ? 2 : 0.5;
}

function castPotion(controller, potion) {
    player.useMana(player.mana);
    let spellSound = potionSound;
    if (potion.heal) {
        player.setHealth(player.getHealth() + 1);
        healUsed = true;
    } else {
        const power = potionPowers(potion);
        for (const enemyController of enemyControllerArray) {
            const enemy = enemyController.enemy;
            if (enemy.isAlive()) continue;
            const near = Math.abs(enemy.getX() - player.getX()) <= gridDivision && Math.abs(enemy.getY() - player.getY()) <= gridDivision;
            const hit = potion.area ? near : controller.isEnemyInAttackRange(enemy);
            if (!hit) continue;
            enemy.takeDamage(player.getDamage() * potion.damage * power);
            if (enemy.isAlive()) {
                enemyController.stun(potion.stun * power);
                for (let i = 0; i < (potion.pushes || 1); i++) {
                    enemyController.knockback(player.getDirection());
                }
                if (spellSound != enemyDeath) spellSound = potionHitSound;
            } else {
                spellSound = enemyDeath;
            }
        }
    }
    spellSound.setVolume(6);
    spellSound.play();
}

function updateMana() {
    if (isRunning && !isSettingsOpen && !isInventoryOpen) {
        player.setMana(player.getMana() + deltaTime / 1000);
    }
}

function drawPotionInfo() {
    const col = Math.floor((mouseX - (panelX + gridX)) / cellW);
    const row = Math.floor((mouseY - (panelY + gridY)) / cellH);
    if (col < 0 || col > 3 || row < 0 || row > 3) return;
    const potion = potions[items[row * 4 + col]?.file];
    if (!potion) return;

    let description = `${potion.name}: ${potion.info} (${potion.mana} mana)`;
    if (potionPowers(potion) === 2) description += ' - 2x stronger for you!';
    if (potionPowers(potion) === 0.5) description += ' - weak for you';
    if (potion.heal && healUsed) description = 'Heal: already has been used';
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