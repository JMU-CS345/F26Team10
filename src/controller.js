class PlayerController {
    constructor(player) {
        this.player = player;
        this.playerX = player.getX();
        this.playerY = player.getY();
        this.class = player.getClassID();
    }

    move(key) {
        if (!this.checkCollision(key) || !loaded) {
            return;
        }
        switch (key) {
            case 'a':
                this.player.setX(this.playerX -= gridDivision)
                this.playerX = this.player.getX();
                this.player.setDirection('left')
                this.player.setSprite(characters[this.class].files[1]);
                break;
            case 'd':
                this.player.setX(this.playerX += gridDivision)
                this.playerX = this.player.getX();
                this.player.setDirection('right')
                this.player.setSprite(characters[this.class].files[3]);
                break;
            case 's':
                this.player.setY(this.playerY += gridDivision)
                this.playerY = this.player.getY();
                this.player.setDirection('down')
                this.player.setSprite(characters[this.class].files[0]);
                break;
            case 'w':
                this.player.setY(this.playerY -= gridDivision)
                this.playerY = this.player.getY();
                this.player.setDirection('up')
                this.player.setSprite(characters[this.class].files[2]);
                break;
        }
    }

    checkCollision(key) {
        switch (key) {
            case 'a':
                return this.playerX - gridDivision > 0 && !this.wallCollision('a');

            case 'd':
                return this.playerX + gridDivision < mapSize - 50 && !this.wallCollision('d');

            case 's':
                return this.playerY + gridDivision < (mapSize / 2) -  50 && !this.wallCollision('s');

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
}

class EnemyController {
    constructor(enemy) {
        this.enemy = enemy;
        this.enemyX = enemy.getX();
        this.enemyY = enemy.getY();
    }

    move() {
        console.log();
        switch (this.enemy.getType()) {
            case EnemyType.MOUSE:
                let directions = Object.values(Direction);
                let direction = directions[Math.floor(Math.random() * directions.length)];
                
                if (!this.checkCollision(direction) || !loaded) {
                    return;
                }
                switch (direction) {
                    case 'up':
                        this.enemy.setY(this.enemyY -= gridDivision)
                        this.enemyY = this.enemy.getY();
                        break;
                    case 'down':
                        this.enemy.setY(this.enemyY += gridDivision)
                        this.enemyY = this.enemy.getY();
                        break;
                    case 'left':
                        this.enemy.setX(this.enemyX -= gridDivision)
                        this.enemyX = this.enemy.getX();
                        break;
                    case 'right':
                        this.enemy.setX(this.enemyX += gridDivision)
                        this.enemyX = this.enemy.getX();
                        break;
                }
                break;
            case EnemyType.SPIDER:
                break;
            case EnemyType.SNAKE:
                break;
        }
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
}