let wallArray = [];

class Wall extends Entity{
    constructor(x, y) {
        super(x, y, wallSprite);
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
}