const EnemyType = Object.freeze({
  MOUSE: 'mouse',
  SPIDER: 'spider',
  SNAKE: 'snake',
});

let enemyArray = [];

class Enemy extends Entity {
    constructor(x, y, type) {
        super(x, y, null); 
        this.type = type;
        switch(this.type) {
            case EnemyType.MOUSE:
                this.health = 1;
                this.damage = 1;
                this.dangerValue = 1;
                this.setSprite(mouseSprite);
                break;
            case EnemyType.SPIDER:
                this.health = 2;
                this.damage = 1;
                this.dangerValue = 1.5;
                this.setSprite(spiderSprite);
                break;
            case EnemyType.SNAKE:
                this.health = 2;
                this.damage = 2;
                this.dangerValue = 2;
                this.setSprite(snakeSprite);
                break;
        }
    }

    getType() {
        return this.type;
    }

    getDangerValue() {
        return this.dangerValue;
    }
}