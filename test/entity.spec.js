describe("Entity functions", function () {

  let entity;
  let playerController;
  let wallArray;

  beforeEach(function() {
    entity = new Entity(400, 400, null);
  });

});

  describe("Player functions", function () {

  let entity;
  let playerController;
  let wallArray;
  
  beforeEach(function() {
    loaded = true;

    player = new Player(125, 125, 5, 10);
    playerController = new PlayerController(player);
    player.setSprite(characters[0].files[0]);
    wallArray = [];
    
  });

});

  describe("Enemy functions", function () {

  let entity;
  let playerController;
  let wallArray;
  
  beforeEach(function() {
    loaded = true;

    player = new Player(125, 125, 5, 10);
    playerController = new PlayerController(player);
    player.setSprite(characters[0].files[0]);
    wallArray = [];
    
  });

});