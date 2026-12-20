const r = require("raylib");
const maze = require("./maze");
const p = require("./player");
const math = require("./math");

const running = () => {
    return !r.WindowShouldClose();
};

const createWorld = () => {
    return {
        screen: {
            WIDTH: 900,
            HEIGHT: 900,
            TITLE: "Maze",
            FPS: 10,
        },
        map: { ROWS: 27, COLS: 27, gap: 80, thickness: 5 }, //change thickness to border
        isGameOver: false,
        time: 0,
    };
};

const setup = () => {
    const world = createWorld();
    const { WIDTH } = world.screen;
    const { ROWS, COLS, gap } = world.map;

    world.map.size = Math.ceil((WIDTH - gap * 2) / ROWS);
    world.map.maze = maze.generateMaze(maze.generateMap(ROWS, COLS));
    console.table(world.map.maze.mazeMap);
    world.player = p.getPlayer(world.map);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.WIDTH, world.screen.HEIGHT, world.screen.TITLE);
    r.SetTargetFPS(world.screen.FPS);

    return world;
};

const update = (world) => {
    const { y, x } = world.map.maze.end;
    const { grid } = world.player;

    if (!world.isGameOver) {
        if (r.IsKeyDown(r.KEY_UP)) {
            p.moveUpwards(world.player, world.map);
        }

        if (r.IsKeyDown(r.KEY_DOWN)) {
            p.moveDownwards(world.player, world.map);
        }

        if (r.IsKeyDown(r.KEY_RIGHT)) {
            p.moveRight(world.player, world.map);
        }

        if (r.IsKeyDown(r.KEY_LEFT)) {
            p.moveLeft(world.player, world.map);
        }

        if (math.isEqual({ y: grid.y, x: grid.x }, { y, x })) {
            world.isGameOver = true;
        }
        world.time = r.GetTime();
    }
};

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    maze.drawMaze(world.map);
    p.drawPlayer(world.player);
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
