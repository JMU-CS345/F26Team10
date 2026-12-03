class Player extends Entity {
    constructor(x, y, health, mana) {
        super(x, y, characters[0].down);

        this.class = 0;
        this.health = health;
        this.damage = 1;
        this.mana = mana;
        this.inventory = new Array(16).fill(null); ;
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
        if (mana < 0) this.mana = Math.abs(mana);
        else this.mana = mana;
    }

    getInventory() {
        return this.inventory;
    }

    addItem(item) {
        for (let i = 0; i < this.inventory.length; i ++) {
            if (this.inventory[i] == null) {
                this.inventory[i] = item;
                break;
            }
        }
    }

    removeItem(item) {
        for (let i = 0; i < this.inventory.length; i ++) {
            if (this.inventory[i] == item) {
                this.inventory[i] = null;
                break;
            }
        }
    }
}