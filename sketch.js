const r = require("raylib");
const maze = require("./maze");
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
        FPS: 10,
    };
    const map = { ROWS: 23, COLS: 23, gap: 80 }; //change thickness to border
    const gameState = { isGameOver: false, time: 0 };

    return {
        screen,
        map,
        gameState,
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH } = world.screen;
    const { ROWS, COLS, gap } = world.map;

    world.map.size = Math.ceil((WIDTH - gap * 2) / ROWS);
    world.map.maze = maze.generateMaze(maze.generateMap(ROWS, COLS));
    // world.player = p.getPlayer(world.map);
    world.player = createPlayer(world.map);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.WIDTH, world.screen.HEIGHT, world.screen.TITLE);
    r.SetTargetFPS(world.screen.FPS);

    return world;
};

const update = (world) => {
    const { y, x } = world.map.maze.end;
    const { player } = world;

    if (!world.isGameOver) {
        if (r.IsKeyDown(r.KEY_UP)) {
            // p.moveUpwards(world.player, world.map);
            player.moveUp();
        }

        if (r.IsKeyDown(r.KEY_DOWN)) {
            // p.moveDownwards(world.player, world.map);
            player.moveDown();
        }

        if (r.IsKeyDown(r.KEY_RIGHT)) {
            // p.moveRight(world.player, world.map);
            player.moveRight();
        }

        if (r.IsKeyDown(r.KEY_LEFT)) {
            // p.moveLeft(world.player, world.map);
            player.moveLeft();
        }

        if (math.isEqual(player.getGridPosition(), { y, x })) {
            world.isGameOver = true;
        }
        world.time = r.GetTime();
    }
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    maze.drawMaze(world.map);
    // p.drawPlayer(world.player);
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
