class Door extends Entity {
    constructor(x, y) {
        super(x, y, doorSprite);
        this.open = true;
    }

    playerEntered(player) {
        return (player.getX() === this.x && player.getY() === this.y);
    }
}