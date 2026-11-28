class Entity {
    constructor(x, y, sprite) {
        this.x = x;
        this.y = y;
        this.sprite = sprite;
        this.direction = "down";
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
}