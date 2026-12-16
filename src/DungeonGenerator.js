const dangerPerDungeon = 5;
const MAX_DANGER = 50;
const statBoostPerDungeon = 0.1;

function generateDungeon() {
    // Start with empty dungeon entity arrays
    wallArray = [];
    enemyArray = [];
    enemyControllerArray = [];

    // Generate random interior walls
    for (let x = 100; x <= 1450; x += gridDivision) {
        for (let y = 50; y <= 700; y += gridDivision) {

            // Keep the entrance-to-exit corridor clear
            if (y === 350) continue;

            // Random chance of creating a wall
            if (Math.random() < 0.20) {
                wallArray.push(new Wall(x, y));
            }
        }
    }
    spawnEnemies();
}

function chooseEnemies(level) {
    const dangerAllowed = Math.min(level * dangerPerDungeon, MAX_DANGER);
    const choices = Object.values(EnemyType).map(type => {
        const danger = new Enemy(0, 0, type).getDangerValue();
        return { type, units: danger * 2 };
    });
    const strongest = Math.max(...choices.map(c => c.units));
    const total = dangerAllowed * 2;
    const accessible = [true];
    for (let n = 1; n <= total; n++) {
        accessible[n] = choices.some(c => accessible[n - c.units]);
    }
    const capLevel = MAX_DANGER / dangerPerDungeon;
    const progress = Math.min((level - 1) / (capLevel - 1), 1);
    const types = [];
    let left = total;
    while (left > 0) {
        const options = choices.filter(c => accessible[left - c.units]);
        if (options.length === 0) break;
        const weight = options.map(c => Math.pow(c.units / strongest, progress));

        let roll = Math.random() * weight.reduce((sum, w) => sum + w, 0);
        let i = 0;
        while (i < options.length - 1 && roll >= weight[i]) {
            roll -= weight[i];
            i++;
        }
        types.push(options[i].type);
        left -= options[i].units;
    }
    return types;
}

function spawnEnemies() {
    const capLevel = MAX_DANGER / dangerPerDungeon;
    const statMultiplier = 1 + Math.max(0, dungeonLevel - capLevel) * statBoostPerDungeon;

    for (const type of chooseEnemies(dungeonLevel)) {
        let x;
        let y;
        let validPosition = false;
        // Find an unoccupied position
        while (!validPosition) {
            x = Math.floor(Math.random() * 30) * gridDivision + 50;
            y = Math.floor(Math.random() * 14) * gridDivision + 50;

            validPosition =
                // Don't spawn on the player entrance
                !(x === 50 && y === 350) &&

                // Don't spawn on the exit
                !(x === 1500 && y === 350) &&

                // Don't spawn on the clear corridor
                y !== 350 &&

                // Don't spawn inside a wall
                !wallArray.some(wall =>
                    wall.getX() === x && wall.getY() === y
                ) &&

                // Don't spawn on another enemy
                !enemyArray.some(enemy =>
                    enemy.getX() === x && enemy.getY() === y
                );
        }

        const enemy = new Enemy(x, y, type);

        enemy.setHealth(Math.round(enemy.getHealth() * statMultiplier));
        enemy.setDamage(Math.round(enemy.getDamage() * statMultiplier));

        enemyArray.push(enemy);
        enemyControllerArray.push(
            new EnemyController(enemy, player)
        );
    }
}

function generateSafeArea() {
    let pedestalA = new Pedestal(300, 150);
    let pedestalB = new Pedestal(900, 650);
    pedestalArray[0] = pedestalA;
    pedestalArray[1] = pedestalB;
}


