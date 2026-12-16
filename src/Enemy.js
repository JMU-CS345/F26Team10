const EnemyType = Object.freeze({
    MOUSE: 'mouse',
    SPIDER: 'spider',
    SNAKE: 'snake',
    MOLE: 'mole',
    SNAIL: 'snail'
});

class Enemy extends Entity {
    constructor(x, y, type) {
        super(x, y, null);
        this.type = type;

        this.deathSprite = deathSprite;
        this.deathTime = null;

        switch (this.type) {
            case EnemyType.MOUSE:
                this.health = 2;
                this.damage = 1;
                this.dangerValue = 1.5;
                this.setSprite(mouseSprite);
                break;
            case EnemyType.SPIDER:
                this.health = 1;
                this.damage = 1;
                this.dangerValue = 1;
                this.setSprite(spiderSprite);
                break;
            case EnemyType.SNAKE:
                this.health = 2;
                this.damage = 2;
                this.dangerValue = 2;
                this.setSprite(snakeSprite);
                break;
            case EnemyType.MOLE:
                this.health = 2;
                this.damage = 1;
                this.dangerValue = 3;
                this.setSprite(moleSprite);
                break;
            case EnemyType.SNAIL:
                this.health = 4;
                this.damage = 3;
                this.dangerValue = 3.5;
                this.setSprite(snailSprite);
                break;
        }
    }

    takeDamage(amount) {
        // Don't allow an already-dead enemy to take more damage
        if (!this.isAlive()) return;

        super.takeDamage(amount);

        if (!this.isAlive()) {
            this.health = 0;
            this.deathTime = millis();
        }
    }

    isDeathAnimationFinished() {
        if (this.deathTime === null) return false;

        return millis() - this.deathTime >= 700;
    }

    getType() {
        return this.type;
    }

    getDangerValue() {
        return this.dangerValue;
    }
}
