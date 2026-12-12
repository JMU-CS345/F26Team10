class Wall extends Entity {
    constructor(x, y) {
        super(x, y, wallSprite.full);
    }

    takeDamage(amount) {
        super.takeDamage(amount);

        if (this.health === 3) {
            this.setSprite(wallSprite.broken);
        }
    }
}