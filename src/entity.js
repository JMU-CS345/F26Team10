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
        if (x < 0) this.x = Math.abs(x);
        else this.x = x;
    }

    setY(y) {
        if (y < 0) this.y = Math.abs(y);
        else this.y = y;
    }

    setSprite(sprite) {
        this.sprite = sprite;
    }

    setDirection(direction) {
        this.direction = direction;
    }

    setDamage(damage) {
        if(damage < 0) this.damage = 0;
        else this.damage = damage;
    }

    setHealth(health) {
        this.health = health;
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

    getHealth() {
        return this.health;
    }

    takeDamage(damage) {
        this.health -= damage;
    }

    isAlive() {
        return this.health > 0;
    }
}