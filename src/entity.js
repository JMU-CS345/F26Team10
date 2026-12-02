const Direction = Object.freeze({
  UP: 'up',
  DOWN: 'down',
  LEFT: 'left',
  RIGHT: 'right'
});

class Entity {
    constructor(x, y, sprite) {
        this.x = x;
        this.y = y;
        this.sprite = sprite;
        this.direction = Direction.DOWN;
        this.health = 5;
        this.damage = 0;
    }

    setX(x) {
        this.x = x;
    }

    setY(y) {
        this.y = y;
    }

    setSprite(sprite) {
        this.sprite = sprite;
    }

    setDirection(direction) {
        this.direction = direction;
    }

    getX() {
        return this.x;
    }

    getY() {
        return this.y;
    }

    getSprite() {
        return this.sprite;
    }

    getDirection() {
        return this.direction;
    }

    getDamage() {
        return this.damage;
    }

    takeDamage(damage) {
        this.health -= damage;
        console.log(this.health);
    }

    isAlive() {
        return this.health > 0;
    }
}