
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

    // Generate enemies
    const enemyTypes = Object.values(EnemyType);
    const enemyCount = 8;

    for (let i = 0; i < enemyCount; i++) {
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

        // Randomly select an enemy type
        let randomType = enemyTypes[
            Math.floor(Math.random() * enemyTypes.length)
        ];

        let enemy = new Enemy(x, y, randomType);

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
