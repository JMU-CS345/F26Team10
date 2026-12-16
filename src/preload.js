
let start_background;
let mouseSprite;
let spiderSprite;
let snakeSprite;
let moleSprite;
let snailSprite;
let start_logo;
let attackSprite;
let potionUseSprite;
let deathSprite;
let settings_background;
let death_screen;
let doorSprite;
let pedestalSprite;
let wallSprite = {};
let backgroundSprite = {};
let basicBackgroundSprite;
let chooseCharacterSprite;
let heartImages = {};
let starImages = {};
let safeZoneSprite;
let dungeonLevelSprite;

const characters = [
    {
        name: 'Fire',
        files: ['src/art/Fire_Down.png', 'src/art/Fire_Left.png', 'src/art/Fire_Up.png', 'src/art/Fire_Right.png'],
    },
    {
        name: 'Ice',
        files: ['src/art/Ice_Down.png', 'src/art/Ice_Left.png', 'src/art/Ice_Up.png', 'src/art/Ice_Right.png'],
    },
    {
        name: 'Mind',
        files: ['src/art/Mind_Down.png', 'src/art/Mind_Left.png', 'src/art/Mind_Up.png', 'src/art/Mind_Right.png'],
    },
];

function preload() {
    for (const c of characters) {
        c.down = loadImage(c.files[0]);
        c.left = loadImage(c.files[1]);
        c.up = loadImage(c.files[2]);
        c.right = loadImage(c.files[3]);
    }

    heartImages.empty = loadImage('src/art/Empty_Heart.png');
    heartImages.half = loadImage('src/art/Half_Heart.png');
    heartImages.full = loadImage('src/art/Full_Heart.png');
    starImages.empty = loadImage('src/art/Empty_Star.png');
    starImages.half = loadImage('src/art/Half_Star.png');
    starImages.full = loadImage('src/art/Full_Star.png');

    wallSprite.full = loadImage('src/art/Wall_Sprite.png');
    wallSprite.broken = loadImage('src/art/Broken_Wall.png')
    backgroundSprite.dungeon = loadImage('src/art/Dungeon_Background.png');
    backgroundSprite.safe = loadImage('src/art/Safe_Background.png');
    start_background = loadImage('src/art/Start_Background.png');

    mouseSprite = loadImage('src/art/Mouse.png');
    spiderSprite = loadImage('src/art/Spider.png');
    snakeSprite = loadImage('src/art/Snake.png');
    moleSprite = loadImage('src/art/Mole.png');
    snailSprite = loadImage('src/art/Snail.png');

    start_logo = loadImage('src/art/Start_Logo.png');
    attackSprite = loadImage('src/art/Sword_Attack.png');
    potionUseSprite = loadImage('src/art/Potion_Use.png');
    deathSprite = loadImage('src/art/Death.png');
    settings_background = loadImage('src/art/Settings_Background.png');
    death_screen = loadImage('src/art/Death_Screen.png');
    doorSprite = loadImage('src/art/Door.png');
    pedestalSprite = loadImage('src/art/Pedestal.png');
    basicBackgroundSprite = loadImage('src/art/BasicBackground.png');
    chooseCharacterSprite = loadImage('src/art/ChooseCharacter.png');
    safeZoneSprite = loadImage('src/art/Safe_Zone.png');
    dungeonLevelSprite = loadImage('src/art/DungeonSprite.png');
    loadInventoryImages();

    backgroundMusic = loadSound('src/sound/backgroundMusic.mp3');
    dyingSound = loadSound('src/sound/dyingSound.mp3');
    swordSound = loadSound('src/sound/swordSound.mp3');
    enemySlash = loadSound('src/sound/enemySlash.mp3');
    enemyDeath = loadSound('src/sound/enemyDeath.mp3');
    potionSound = loadSound('src/sound/potionSound.mp3');
    potionHitSound = loadSound('src/sound/potionHitSound.mp3');
}