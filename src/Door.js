class Door extends Entity {
    constructor(x, y) {
        super(x, y, doorSprite);
        this.open = true;
    }

    getOpen() {
        return this.open;
    }

    setOpen(bool) {
        this.open = bool;
    }
}