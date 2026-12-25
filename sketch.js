const r = require("raylib");
const m = require("./maze");
const { createPlayer } = require("./player");
const math = require("./math");

const running = () => {
    return !r.WindowShouldClose();
};

const createWorld = () => {
    const screen = {
        WIDTH: 900,
        HEIGHT: 900,
        TITLE: "Maze",
        FPS: 60,
    };
    const config = { ROWS: 53, COLS: 53, gap: 80 };
    const gameState = { isGameOver: false, time: 0 };
    config.size = Math.ceil((screen.WIDTH - config.gap * 2) / config.ROWS);
    const maze = m.generateMaze(config.ROWS, config.COLS);
    const player = createPlayer(maze.mazeMap, maze.start, config);
    const key = {
        [r.KEY_UP]: player.moveUp,
        [r.KEY_DOWN]: player.moveDown,
        [r.KEY_RIGHT]: player.moveRight,
        [r.KEY_LEFT]: player.moveLeft,
    };
    // const key = {
    //     265: player.moveUp,
    //     264: player.moveDown,
    //     262: player.moveRight,
    //     263: player.moveLeft,
    // };

    return {
        screen,
        config,
        gameState,
        maze,
        player,
        key,
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH, HEIGHT, TITLE, FPS } = world.screen;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return world;
};

const update = (world) => {
    const { y, x } = world.maze.end;
    const { player } = world;
    if (world.isGameOver) return;

    // if (!world.isGameOver) {
    // const keyPressed = r.IsKeyDown(); //r.GetKeyPressed();
    // console.log(keyPressed);
    // if (r.IsKeyDown(keyPressed)) {
    //     console.log("YES");
    // }

    // if (keyPressed !== 0 && keyPressed in world.key) {
    //     console.log("Yes");

    //     world.key[keyPressed]();
    // }
    // if()
    const keyDown = Object.keys(world.key).filter((key) =>
        r.IsKeyDown(Number(key)),
    );
    console.log(keyDown);

    // world.key[keyDown]();

    // .forEach((key) => world.key[key]());
    // if (r.IsKeyDown(r.KEY_UP)) {
    //     player.moveUp();
    // }

    // if (r.IsKeyDown(r.KEY_DOWN)) {
    //     player.moveDown();
    // }

    // if (r.IsKeyDown(r.KEY_RIGHT)) {
    //     player.moveRight();
    // }

    // if (r.IsKeyDown(r.KEY_LEFT)) {
    //     player.moveLeft();
    // }

    if (math.isEqual(player.getGridPosition(), { y, x })) {
        world.isGameOver = true;
    }
    world.time = r.GetTime();
    // }
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    m.drawMaze(world.maze, world.config);
    world.player.draw();
    r.DrawText(`TIME: ${world.time.toFixed(2)}`, 750, 20, 20, r.RED);

    if (world.isGameOver) {
        r.DrawText("GAME WON", 200, 200, 100, r.GOLD);
    }

    r.EndDrawing();
};

const teardown = () => {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
