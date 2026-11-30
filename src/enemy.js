const EnemyType = Object.freeze({
  Mouse: 'mouse',
  Spider: 'spider',
  Snake: 'snake',
});

let enemyArray = [];

class Enemy extends Entity {
    constructor(x, y, type) {
        this.type = type;
        super(x, y, sprite); 
        switch(type) {
            case EnemyType.Mouse:
                this.health = 1;
                this.damage = 1;
                this.dangerValue = 1;
                this.sprite;
            case EnemyType.Spider:
                this.health = 2;
                this.damage = 1;
                this.dangerValue = 1.5;
                this.sprite;
            case EnemyType.Snake:
                this.health = 2;
                this.damage = 2;
                this.dangerValue = 2;
                this.sprite;
        }
    }
}