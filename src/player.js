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
        for (let i = 0; i < this.inventory.length; i++) {
            if (this.inventory[i] == null) {
                this.inventory[i] = item;
                break;
            }
        }
    }

    removeItem(item) {
        for (let i = 0; i < this.inventory.length; i++) {
            if (this.inventory[i] == item) {
                this.inventory[i] = null;
                break;
            }
        }
    }

    upgrade(upgrade) {
        console.log(upgrade);
        switch (upgrade) {
            case Upgrades.HEAL:
                this.setHealth(this.health + 4);
                break;
            case Upgrades.MAXHEALTH:
                this.maxHealth += 2;
                this.setHealth(this.health += 2);
                break;
            case Upgrades.MANA:
                this.setMana(this.mana + 4);
                break;
            case Upgrades.MAXMANA:
                this.maxMana += 2;
                this.setMana(this.mana += 2);
                break;
            case Upgrades.DAMAGE:
                this.damage++;
                break;
        }
    }
}