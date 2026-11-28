const EnemyType = Object.freeze({
  Rat: 'rat',
  Spider: 'spider',
  Snake: 'snake',
});

class Enemy extends Entity {
    constructor(x, y, sprite, type) {
        super(x, y, sprite); 
        this.type = type;

        switch(type) {
            case EnemyType.Rat:
                this.health = 1;
                this.damage = 1;
                this.dangerValue = 1;
            case EnemyType.Spider:
                this.health = 2;
                this.damage = 1;
                this.dangerValue = 1.5;
            case EnemyType.Snake:
                this.health = 2;
                this.damage = 2;
                this.dangerValue = 2;
        }
    }
}