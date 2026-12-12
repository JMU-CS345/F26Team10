const Upgrades = Object.freeze({
    HEAL: 'heal',
    MAXHEALTH: 'maxhealth',
    MANA: 'mana',
    MAXMANA: 'maxmana',
    DAMAGE: 'damage',
});

class Pedestal extends Entity {
    constructor(x, y) {
        super(x, y, pedestalSprite);
        this.heldItem = this.getRandomUpgrade();
        this.health = 1;
    }

    getHeldItem() {
        return this.heldItem;
    }

    setHeldItem(item) {
        this.heldItem = item;
    }

    getRandomUpgrade() {
        const upgradeTypes = Object.values(Upgrades);

        const randomIndex = Math.floor(
            Math.random() * upgradeTypes.length
        );

        return upgradeTypes[randomIndex];
    }
}