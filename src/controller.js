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
        switch (this.type) {
            case EnemyType.MOUSE:
                let direction = Direction[Math.floor(Math.random() * Direction.length)];
                switch (direction) {
                    case 'up':
                        this.setY(this.getY() - 50);
                        break;
                    case 'down':
                        this.setY(this.getY() + 50);
                        break;
                    case 'left':
                        this.setX(this.getX() - 50);
                        break;
                    case 'right':
                        this.setX(this.getX() + 50);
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
                return this.enemyX - gridDivision > 50 && !this.wallCollision('a');

            case Direction.RIGHT:
                return this.enemyX + gridDivision < mapSize - 50 && !this.wallCollision('d');

            case Direction.DOWN:
                return this.enemyY + gridDivision < mapSize - 50 && !this.wallCollision('s');

            case Direction.UP:
                return this.enemyY - gridDivision > 50 && !this.wallCollision('w');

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