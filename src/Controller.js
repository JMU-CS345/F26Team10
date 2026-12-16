class PlayerController {
    constructor(player) {
        this.player = player;
        this.playerX = player.getX();
        this.playerY = player.getY();
        this.class = player.getClassID();
        this.attackCooldown = 500;

        this.isAttacking = false;
        this.attackStartTime = 0;
        this.attackDuration = 200;
        this.lastAttackTime = -Infinity;
        this.moveCooldown = 150;
        this.lastMoveTime = 0;
    }

    move(key) {
        if (!loaded || !isRunning || isSettingsOpen || isInventoryOpen) {
            return;
        }

        // Calculate the next tile to the right
        if (!this.checkCollision(key) && !canEnterDoor()) {
            return;
        }

        let currentTime = millis();

        if (currentTime - this.lastMoveTime < this.moveCooldown) {
            return;
        }

        this.lastMoveTime = currentTime;

        switch (key) {
            case 'a':
                this.player.setX(this.playerX -= gridDivision)
                this.playerX = this.player.getX();
                this.player.setDirection('left')
                this.player.setSprite(characters[this.player.getClassID()].files[1]);
                break;
            case 'd':
                this.player.setDirection('right');
                this.player.setSprite(characters[this.class].files[3]);

                // Check whether the player is entering the door
                let nextX = this.playerX + gridDivision;
                let nextY = this.playerY;

                if (door && nextX === door.getX() + 50 && nextY === door.getY()) {
                    if (!door.getOpen()) {
                        return;
                    }
                    areaTransition();
                    this.playerX = this.player.getX();
                    this.playerY = this.player.getY();
                    return;
                }
                this.player.setX(this.playerX += gridDivision)
                this.playerX = this.player.getX();
                break;
            case 's':
                this.player.setY(this.playerY += gridDivision)
                this.playerY = this.player.getY();
                this.player.setDirection('down')
                this.player.setSprite(characters[this.player.getClassID()].files[0]);
                break;
            case 'w':
                this.player.setY(this.playerY -= gridDivision)
                this.playerY = this.player.getY();
                this.player.setDirection('up')
                this.player.setSprite(characters[this.player.getClassID()].files[2]);
                break;
        }
    }

    checkCollision(key) {
        switch (key) {
            case 'a':
                return this.playerX - gridDivision > 0 && !this.wallCollision('a');

            case 'd':
                return this.playerX + gridDivision < mapSize - 50 && !this.wallCollision('d') && !canEnterDoor();

            case 's':
                return this.playerY + gridDivision < (mapSize / 2) - 50 && !this.wallCollision('s');

            case 'w':
                return this.playerY - gridDivision > 0 && !this.wallCollision('w');

            default:
                return false;
        }
    }

    wallCollision(key) {
        let nextX = this.playerX;
        let nextY = this.playerY;

        switch (key) {
            case 'a':
                nextX -= gridDivision;
                break;

            case 'd':
                nextX += gridDivision;
                break;

            case 's':
                nextY += gridDivision;
                break;

            case 'w':
                nextY -= gridDivision;
                break;

            default:
                return false;
        }

        for (let wall of wallArray) {
            if (wall.getX() === nextX && wall.getY() === nextY) {
                return true;
            }
        }
        return false;
    }

    attack() {
        //checks if able to attack
        if (!loaded || !isRunning || isSettingsOpen || isInventoryOpen) return;

        const currentTime = millis();
        if (currentTime - this.lastAttackTime < this.attackCooldown) return;

        const potion = selectedPotion();
        if (potion && this.hitPedestals(potion.area)) {
            this.lastAttackTime = currentTime;
            this.isAttacking = true;
            this.attackStartTime = currentTime;
            playSoundEffects(enemySlash);
            return;
        }

        if (potion && !potionCanBeUsed(potion)) return;

        this.lastAttackTime = currentTime;
        this.isAttacking = true;
        this.attackStartTime = currentTime;

        if (potion) {
            castPotion(this, potion);
            return;
        }

        let attackSound = swordSound;

        for (const controller of enemyControllerArray) {
            const enemy = controller.enemy;
            if (!enemy.isAlive() || !this.isEnemyInAttackRange(enemy)) continue;

            enemy.takeDamage(this.player.getDamage());
            if (enemy.isAlive()) {
                controller.stun(1000);
                controller.knockback(this.player.getDirection());
                if (attackSound !== enemyDeath) attackSound = enemySlash;
            } else {
                attackSound = enemyDeath;
            }
        }
        attackSound.setVolume(0.2);
        attackSound.play();

        // Attack walls
        for (const wall of wallArray) {
            if (!wall.isAlive()) continue;

            if (this.isEnemyInAttackRange(wall)) {
                wall.takeDamage(this.player.getDamage());
            }
        }

        // Attack pedestals
        this.hitPedestals(false);

        playSoundEffects(attackSound);
    }

        killAllEnemies() {
        if (!loaded || !isRunning || isSettingsOpen || isInventoryOpen) return;

        let killedAny = false;
        for (const controller of enemyControllerArray) {
            const enemy = controller.enemy;
            if (!enemy.isAlive()) continue;

            enemy.takeDamage(Infinity); // overkill so it always dies
            killedAny = true;
        }

        if (killedAny) {
            enemyDeath.setVolume(0.2);
            enemyDeath.play(); // one sound instead of one per enemy
        }
    }
    
    hitPedestals(area) {
        let hitAny = false;
        for (const pedestal of pedestalArray) {
            if (!pedestal.isAlive()) continue;

            const near = Math.abs(pedestal.getX() - this.player.getX()) <= gridDivision &&
                Math.abs(pedestal.getY() - this.player.getY()) <= gridDivision;
            const inRange = area ? near : this.isEnemyInAttackRange(pedestal);

            if (inRange) {
                pedestal.takeDamage(this.player.getDamage());
                updatePedestals();
                hitAny = true;
            }
        }
        return hitAny;
    }

    isEnemyInAttackRange(enemy) {
        let dx = enemy.getX() - this.player.getX();
        let dy = enemy.getY() - this.player.getY();

        switch (this.player.getDirection()) {
            case Direction.UP:
                return dy === -gridDivision &&
                    Math.abs(dx) <= gridDivision;

            case Direction.DOWN:
                return dy === gridDivision &&
                    Math.abs(dx) <= gridDivision;

            case Direction.LEFT:
                return dx === -gridDivision &&
                    Math.abs(dy) <= gridDivision;

            case Direction.RIGHT:
                return dx === gridDivision &&
                    Math.abs(dy) <= gridDivision;

            default:
                return false;
        }
    }

    drawAttack() {
        if (!this.isAttacking) return;

        if (millis() - this.attackStartTime > this.attackDuration) {
            this.isAttacking = false;
            return;
        }

        const index = itemImages.indexOf(selectedItem);
        const weaponSprite = index === -1 ? attackImages[13] : attackImages[index];

        let angle = 0;
        let offsetX = 0;
        let offsetY = 0;

        switch (this.player.getDirection()) {
            case Direction.UP:
                offsetY = -playerSize;
                break;

            case Direction.DOWN:
                offsetY = playerSize;
                angle = PI;
                break;

            case Direction.LEFT:
                offsetX = -playerSize;
                break;

            case Direction.RIGHT:
                offsetX = playerSize;
                break;
        }

        push();
        imageMode(CENTER);
        translate(
            this.player.getX() + playerSize / 2 + offsetX,
            this.player.getY() + playerSize / 2 + offsetY
        );
        rotate(angle);
        if (this.player.getDirection() === Direction.LEFT) scale(-1, 1);
        image(weaponSprite, 0, 0, 50, 50);
        pop();
    }

    setPosition(x, y) {
        this.player.setX(x);
        this.player.setY(y);

        this.playerX = x;
        this.playerY = y;
    }
}

class EnemyController {
    constructor(enemy, player) {
        this.enemy = enemy;
        this.player = player;
        this.enemyX = enemy.getX();
        this.enemyY = enemy.getY();

        this.stunnedUntil = 0;
        this.moveCooldown = enemy.getType() === EnemyType.SNAIL ? 1000 : 500;
        this.lastMoveTime = 0;
    }

    move() {
        if (!loaded || !this.enemy.isAlive()) return;

        let currentTime = millis();

        if (currentTime < this.stunnedUntil) return;

        if (currentTime - this.lastMoveTime < this.moveCooldown) return;

        this.lastMoveTime = currentTime;

        switch (this.enemy.getType()) {
            case EnemyType.MOUSE:
                this.moveMouse();
                break;
            case EnemyType.SPIDER:
                this.moveSpider();
                break;
            case EnemyType.SNAKE:
                this.moveSnake();
                break;
            case EnemyType.MOLE:
                this.moveMole();
                break;
            case EnemyType.SNAIL:
                this.moveSpider();
                break;
        }
    }

    moveInDirection(direction) {
        switch (direction) {
            case Direction.UP:
                this.enemyY -= gridDivision;
                break;

            case Direction.DOWN:
                this.enemyY += gridDivision;
                break;

            case Direction.LEFT:
                this.enemyX -= gridDivision;
                break;

            case Direction.RIGHT:
                this.enemyX += gridDivision;
                break;
        }

        this.enemy.setX(this.enemyX);
        this.enemy.setY(this.enemyY);
    }

    moveMouse() {
        let directions = Object.values(Direction);
        let availableDirections = [];

        // Find every direction the mouse can legally move
        for (let direction of directions) {
            if (this.checkCollision(direction)) {
                availableDirections.push(direction);
            }
        }

        // If no directions are available, the mouse cannot move
        if (availableDirections.length === 0) {
            return;
        }

        // Randomly choose from the available directions
        let randomIndex = Math.floor(Math.random() * availableDirections.length);

        let chosenDirection = availableDirections[randomIndex];

        this.moveInDirection(chosenDirection);
    }

    moveSpider() {
        let directions = [];

        let dx = this.player.getX() - this.enemyX;
        let dy = this.player.getY() - this.enemyY;

        if (dx < 0) directions.push(Direction.LEFT);
        if (dx > 0) directions.push(Direction.RIGHT);
        if (dy < 0) directions.push(Direction.UP);
        if (dy > 0) directions.push(Direction.DOWN);

        // Try the available directions in random order.
        directions.sort(() => Math.random() - 0.5);

        for (let direction of directions) {
            if (this.checkCollision(direction)) {
                this.moveInDirection(direction);
                return;
            }
        }
    }

    moveSnake() {
        // Predict where the player is heading
        let targetX = this.player.getX();
        let targetY = this.player.getY();

        switch (this.player.getDirection()) {
            case Direction.UP:
                targetY -= gridDivision;
                break;
            case Direction.DOWN:
                targetY += gridDivision;
                break;
            case Direction.LEFT:
                targetX -= gridDivision;
                break;
            case Direction.RIGHT:
                targetX += gridDivision;
                break;
        }

        // Determine which directions move closer to the target
        let directions = Object.values(Direction);

        directions.sort((a, b) => {
            return this.getDistance(a, targetX, targetY) - this.getDistance(b, targetX, targetY);
        });

        // Move in the best available direction
        for (let direction of directions) {
            if (this.checkCollision(direction)) {
                this.moveInDirection(direction);
                return;
            }
        }
    }

    moveMole() {
        let dx = this.player.getX() - this.enemy.getX();
        let dy = this.player.getY() - this.enemy.getY();

        let directions = [];

        // Determine which direction gets the mole closer
        if (dx !== 0) {
            directions.push({
                x: Math.sign(dx) * gridDivision,
                y: 0
            });
        }

        if (dy !== 0) {
            directions.push({
                x: 0,
                y: Math.sign(dy) * gridDivision
            });
        }

        // Randomize which direction the mole tries first
        directions.sort(() => Math.random() - 0.5);

        for (let direction of directions) {
            let nextX = this.enemy.getX() + direction.x;
            let nextY = this.enemy.getY() + direction.y;

            // Check map boundaries
            if (
                nextX < 0 ||
                nextX > mapSize - gridDivision ||
                nextY < 0 ||
                nextY > (mapSize / 2) - gridDivision
            ) {
                continue;
            }

            // Check other enemies, but deliberately ignore walls
            let occupied = enemyArray.some(other =>
                other !== this.enemy &&
                other.isAlive() &&
                other.getX() === nextX &&
                other.getY() === nextY
            );

            if (occupied) {
                continue;
            }

            this.enemyX = nextX;
            this.enemyY = nextY;

            this.enemy.setX(this.enemyX);
            this.enemy.setY(this.enemyY);
            return;
        }
    }

    getDistance(direction, targetX, targetY) {
        let nextX = this.enemyX;
        let nextY = this.enemyY;

        switch (direction) {
            case Direction.UP:
                nextY -= gridDivision;
                break;
            case Direction.DOWN:
                nextY += gridDivision;
                break;
            case Direction.LEFT:
                nextX -= gridDivision;
                break;
            case Direction.RIGHT:
                nextX += gridDivision;
                break;
        }

        // Manhattan distance
        return Math.abs(targetX - nextX) +
            Math.abs(targetY - nextY);
    }

    checkCollision(direction) {
        switch (direction) {
            case Direction.LEFT:
                return this.enemyX - gridDivision > 0 && !this.wallEnemyCollision(Direction.LEFT);

            case Direction.RIGHT:
                return this.enemyX + gridDivision < mapSize - 50 && !this.wallEnemyCollision(Direction.RIGHT);

            case Direction.DOWN:
                return this.enemyY + gridDivision < (mapSize / 2) - 50 && !this.wallEnemyCollision(Direction.DOWN);

            case Direction.UP:
                return this.enemyY - gridDivision > 0 && !this.wallEnemyCollision(Direction.UP);

            default:
                return false;
        }
    }

    wallEnemyCollision(direction) {
        let nextX = this.enemyX;
        let nextY = this.enemyY;

        switch (direction) {
            case Direction.LEFT:
                nextX -= gridDivision;
                break;

            case Direction.RIGHT:
                nextX += gridDivision;
                break;

            case Direction.DOWN:
                nextY += gridDivision;
                break;

            case Direction.UP:
                nextY -= gridDivision;
                break;

            default:
                return false;
        }

        for (let wall of wallArray) {
            if (wall.getX() === nextX && wall.getY() === nextY) {
                return true;
            }
        }

        for (let enemy of enemyArray) {
            if (enemy.getX() === nextX && enemy.getY() === nextY) {
                return true;
            }
        }
        return false;
    }

    stun(duration) {
        this.stunnedUntil = millis() + duration;
    }

    knockback(direction) {
        if (!this.checkCollision(direction)) {
            return;
        }

        this.moveInDirection(direction);
    }

    isStunned() {
        return millis() < this.stunnedUntil;
    }

    shouldFlash() {
        if (!this.isStunned()) return false;

        return Math.floor(millis() / 100) % 2 === 0;
    }
}
