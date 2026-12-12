const FIRE = 0, ICE = 1, PSYCHIC = 2;

// Potions cost more mana as you increase levels
const manaGrowthPerDungeon = 0.25;

// The maximum mana a potion will cost throughout the game
const MAX_COST = 8;
const potions = {
    'Pink_Potion.png': { name: 'Charm', info: 'Long stun', mana: 2, damage: 0, stun: 2000, boost: PSYCHIC },
    'Red_Potion.png': { name: 'Flame', info: 'Big damage', mana: 2, damage: 2, stun: 500, boost: FIRE },
    'Orange_Potion.png': { name: 'Ember', info: 'Hits around you', mana: 2, damage: 1.5, stun: 500, boost: FIRE, area: true },
    'Yellow_Potion.png': { name: 'Spark', info: 'Small damage', mana: 0.5, damage: 0.5, stun: 300 },
    'Green_Potion.png': { name: 'Heal', info: '+1 health, ONLY once', mana: 2, heal: true },
    'Blue_Potion.png': { name: 'Frost', info: 'Long freeze', mana: 2, damage: 0, stun: 2000, boost: ICE },
    'Purple_Potion.png': { name: 'Mind Hit', info: 'Damage and stun', mana: 2, damage: 1, stun: 1000, boost: PSYCHIC },
    'Black_Potion.png': { name: 'Black Ice', info: 'Damage and strong push', mana: 2, damage: 1, stun: 1000, boost: ICE, pushes: 2 },
};

// If the heal potion (green potion) has been used in this game yet
let healUsed = false;

// Helper function so numbers aren't decimals
function rounded(n) {
    return Math.round(n * 10) / 10;
}

// How much this potion costs in the current dungeon difficulty/level
function potionCost(potion) {
    const extra = Math.max(0, dungeonLevel - 1) * manaGrowthPerDungeon;
    const cost = Math.round((potion.mana + extra) * 2) / 2;
    return Math.min(cost, MAX_COST);
}

// When a new game starts, call this to reset the potions
function resetPotions() {
    player.setMana(player.maxMana);
    healUsed = false;
}

// The current potion or undefined for a sword
function selectedPotion() {
    return potions[items[itemImages.indexOf(selectedItem)]?.file];
}

// If the player has enough mana to use the potion
function potionCanBeUsed(potion) {
    if (player.getMana() < potionCost.mana) return false;
    return !potion.heal || (!healUsed && player.getHealth() < player.maxHealth);
}

// How strong the potion is for the specific mage that is selected
function potionPowers(potion) {
    if (potion.heal) return 1;
    if (potion.boost === undefined) return 1;
    return player.getClassID() === potion.boost ? 2 : 0.5;
}

// Use potion
function castPotion(controller, potion) {
    player.useMana(potionCost(potion));
    let spellSound = potionSound;
    if (potion.heal) {
        player.setHealth(player.getHealth() + 1);
        healUsed = true;
    } else {
        const power = potionPowers(potion);
        for (const enemyController of enemyControllerArray) {
            const enemy = enemyController.enemy;
            if (!enemy.isAlive()) continue;
            const near = Math.abs(enemy.getX() - player.getX()) <= gridDivision && Math.abs(enemy.getY() - player.getY()) <= gridDivision;
            const hit = potion.area ? near : controller.isEnemyInAttackRange(enemy);
            if (!hit) continue;
            enemy.takeDamage(player.getDamage() * potion.damage * power);
            if (enemy.isAlive()) {
                enemyController.stun(potion.stun * power);
                for (let i = 0; i < (potion.pushes || 1); i++) {
                    enemyController.knockback(player.getDirection());
                }
                if (spellSound !== enemyDeath) spellSound = potionHitSound;
            } else {
                spellSound = enemyDeath;
            }
        }
    }
    spellSound.setVolume(0.2);
    spellSound.play();
}

// Every 1 second, 1 mana is restored
function updateMana() {
    if (isRunning && !isSettingsOpen && !isInventoryOpen) {
        player.setMana(player.getMana() + deltaTime / 1000);
    }
}

// Shows details about a potion when your mouse hovers over it in the inventory
function drawPotionInfo() {
    const col = Math.floor((mouseX - (panelX + gridX)) / cellW);
    const row = Math.floor((mouseY - (panelY + gridY)) / cellH);
    if (col < 0 || col > 3 || row < 0 || row > 3) return;
    const potion = potions[items[row * 4 + col]?.file];
    if (!potion) return;

    const power = potionPowers(potion);
    const damage = rounded(player.getDamage() * (potion.damage || 0) * power);
    const stun = rounded((potion.stun || 0) * power / 1000);

    let description = `${potion.name}: ${potion.info} (${potionCost(potion)} mana)`;
    if (!potion.heal && damage > 0) description += ` | ${damage} damage`;
    if (!potion.heal && stun > 0) description += ` | ${stun}s stun`;
    if (power === 2) description += ' - 2x stronger for you!';
    if (power === 0.5) description += ' - weak for you';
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