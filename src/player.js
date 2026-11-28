class Player extends Entity {
    constructor(x, y, health, mana) {
        super(x, y, characters[0].down);

        this.class = 0;
        this.health = health;
        this.mana = mana;
        this.inventory = {};
    }

    setClassID(characterID) {
        this.class = characterID;
    }

    getClassID() {
        return this.class;
    }

    getHealth() {
        return this.health;
    }

    setHealth(health) {
        this.health = health;
    }

    getMana() {
        return this.mana;
    }

    setMana(mana) {
        this.mana = mana;
    }

    getInventory() {
        return this.inventory;
    }

    setInventory(inventory) {
        this.inventory = inventory;
    }

    addItem(item, quantity = 1) {
        if (this.inventory[item]) {
            this.inventory[item] += quantity;
        } else {
            this.inventory[item] = quantity;
        }
    }

    removeItem(item, quantity = 1) {
        if (!this.inventory[item]) {
            return false;
        }

        this.inventory[item] -= quantity;

        if (this.inventory[item] <= 0) {
            delete this.inventory[item];
        }

        return true;
    }
}