describe("Entity functions", function () {

    let entity;

    beforeEach(function () {
        entity = new Entity(400, 400, null);
    });

    it("Get/Set X and Y", function () {
        expect(entity.getX()).toBe(400);
        expect(entity.getY()).toBe(400);

        entity.setX(50);
        entity.setY(100);

        expect(entity.getX()).toBe(50);
        expect(entity.getY()).toBe(100);

        entity.setX(-100);
        entity.setY(-1000);

        expect(entity.getX()).toBe(100);
        expect(entity.getY()).toBe(1000);
    });

    it("Get/Set Sprite", function () {
        expect(entity.getSprite()).toBe(null);

        entity.setSprite(wallSprite);

        expect(entity.getSprite()).toBe(wallSprite);
    });

    it("Get/Set Direction", function () {
        expect(entity.getDirection()).toBe(Direction.DOWN);

        entity.setDirection(Direction.UP);

        expect(entity.getDirection()).toBe(Direction.UP);
    });

    it("Get/Take Damage", function () {
        expect(entity.getHealth()).toBe(5);
        expect(entity.getDamage()).toBe(0);
        expect(entity.isAlive()).toBe(true);

        entity.setHealth(1);
        entity.setDamage(-100);

        expect(entity.getHealth()).toBe(1);
        expect(entity.getDamage()).toBe(0);

        entity.takeDamage(2);

        expect(entity.getHealth()).toBe(-1);
        expect(entity.isAlive()).toBe(false);
    });
});

describe("Enemy functions", function () {

    it("Get Mouse Attributes", function () {
        let mouse = new Enemy(200, 200, EnemyType.MOUSE);

        expect(mouse.getDamage()).toBe(1);
        expect(mouse.getHealth()).toBe(2);
        expect(mouse.getDangerValue()).toBe(1.5);
        expect(mouse.getType()).toBe(EnemyType.MOUSE);
        expect(mouse.getSprite()).toBe(mouseSprite);
    });

    it("Get Spider Attributes", function () {
        let spider = new Enemy(250, 250, EnemyType.SPIDER);

        expect(spider.getDamage()).toBe(1);
        expect(spider.getHealth()).toBe(1);
        expect(spider.getDangerValue()).toBe(1);
        expect(spider.getType()).toBe(EnemyType.SPIDER);
        expect(spider.getSprite()).toBe(spiderSprite);
    });

    it("Get Snake Attributes", function () {
        let snake = new Enemy(300, 300, EnemyType.SNAKE);

        expect(snake.getDamage()).toBe(2);
        expect(snake.getHealth()).toBe(2);
        expect(snake.getDangerValue()).toBe(2);
        expect(snake.getType()).toBe(EnemyType.SNAKE);
        expect(snake.getSprite()).toBe(snakeSprite);
    });
});

describe("Player functions", function () {

    let player;

    beforeEach(function () {
        player = new Player(400, 400, 5, 10);
    });

    it("Get/Set Attributes", function () {
        expect(player.getHealth()).toBe(5);

        expect(player.getDamage()).toBe(1);

        expect(player.getClassID()).toBe(0);
        expect(player.getMana()).toBe(10);

        player.setClassID(2);
        player.setMana(-50);

        expect(player.getClassID()).toBe(2);
        expect(player.getMana()).toBe(50);
    });

    it("Inventory Manipulation", function() {
        let empty = [ null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null ]
        expect(player.getInventory()).toEqual(empty);
        expect(player.getInventory().length).toBe(16);

        player.addItem("test");
        player.addItem("hello");
        player.addItem("test");

        empty[0] = "test";
        empty[1] = "hello";
        empty[2] = "test";

        expect(player.getInventory()).toEqual(empty);

        player.removeItem("test");
        player.removeItem("hello");

        empty[0] = null;
        empty[1] = null;

        expect(player.getInventory()).toEqual(empty);

    });
});