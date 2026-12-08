class Player extends Entity {
    constructor(x, y, health, mana) {
        super(x, y, characters[0].down);

        this.class = 0;
        this.maxHealth = 6;
        this.health = Math.min(health, this.maxHealth);
        this.damage = 1;
        this.maxMana = 10;
        this.mana = Math.min(mana, this.maxMana);
        this.inventory = new Array(16).fill(null);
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
        this.health = Math.max(0, Math.min(health, this.maxHealth));
    }

    takeDamage(amount) {
        this.setHealth(this.health - amount);
    }

    getMana() {
        return this.mana;
    }

    setMana(mana) {
        this.mana = Math.max(0, Math.min(mana, this.maxMana));
    }

    useMana(amount) {
        this.setMana(this.mana - amount);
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