const r = require("raylib");
const { createMaze } = require("./maze");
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
        FPS: 13,
    };
    const config = { ROWS: 17, COLS: 17, gap: 80 };
    const gameState = { isGameOver: false, time: 0 };
    config.size = Math.ceil((screen.WIDTH - config.gap * 2) / config.ROWS);
    // const maze = m.generateMaze(config.ROWS, config.COLS);
    const maze = createMaze(config);
    const player = createPlayer(maze.getMaze(), config);

    return {
        screen,
        config,
        gameState,
        maze,
        player,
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
    // const { y, x } = world.maze.end;
    const { y, x } = world.maze.getMaze().end;
    const { player } = world;
    if (world.isGameOver) return;

    if (r.IsKeyDown(r.KEY_UP)) {
        player.moveUp();
    }

    if (r.IsKeyDown(r.KEY_DOWN)) {
        player.moveDown();
    }

    if (r.IsKeyDown(r.KEY_RIGHT)) {
        player.moveRight();
    }

    if (r.IsKeyDown(r.KEY_LEFT)) {
        player.moveLeft();
    }

    if (math.isEqual(player.getGridPosition(), { y, x })) {
        world.isGameOver = true;
    }
    world.time = r.GetTime();
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    world.maze.draw();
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
