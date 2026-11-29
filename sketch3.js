const r = require("raylib");
const maze = require("./maze3");
const p = require("./player");
const math = require("./math");
const { copy, printTable } = require("./utils");

const running = function () {
    return !r.WindowShouldClose();
};

const createWorld = function () {
    return {
        screen: {
            WIDTH: 900,
            HEIGHT: 900,
            TITLE: "Maze",
            FPS: 60,
        },
        map: { ROWS: 30, COLS: 30, gap: 100, thickness: 5 },
        gameState: true,
    };
};

const isPresent = function (value, path) {
    // console.log({ value, path });

    for (const index of path) {
        if (math.isEqual(value, index)) return true;
    }
    return false;
};

const setup = function () {
    const world = createWorld();
    const { WIDTH } = world.screen;
    const { ROWS, COLS, gap } = world.map;
    world.map.size = Math.ceil((WIDTH - gap * 2) / ROWS);
    world.map.maze = maze.generateMaze(maze.generateMap(ROWS, COLS));
    world.player = p.getPlayer(world.map);
    world.path = maze.getObstacleObject(world.map);
    // console.log(world.map.maze);
    // console.log(world.path);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.WIDTH, world.screen.HEIGHT, world.screen.TITLE);
    r.SetTargetFPS(world.screen.FPS);

    return world;
};

const update = function (world) {
    const { rec } = world.player;
    const { y, x } = world.map.maze.end;

    const col = world.map.gap + x * world.map.size;
    const row = world.map.gap + y * world.map.size;
    if (world.gameState) {
        if (r.IsKeyPressed(r.KEY_UP)) {
            if (
                isPresent({ y: rec.y - world.map.size, x: rec.x }, world.path)
            ) {
                rec.y -= world.map.size;
            }
        }

        if (r.IsKeyPressed(r.KEY_DOWN)) {
            if (
                isPresent({ y: rec.y + world.map.size, x: rec.x }, world.path)
            ) {
                rec.y += world.map.size;
            }
        }

        if (r.IsKeyPressed(r.KEY_RIGHT)) {
            if (
                isPresent({ y: rec.y, x: rec.x + world.map.size }, world.path)
            ) {
                rec.x += world.map.size;
            }
        }

        if (r.IsKeyPressed(r.KEY_LEFT)) {
            if (
                isPresent({ y: rec.y, x: rec.x - world.map.size }, world.path)
            ) {
                rec.x -= world.map.size;
            }
        }
        if (math.isEqual({ y: rec.y, x: rec.x }, { y: row, x: col })) {
            world.gameState = false;
        }
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    maze.drawMaze(world.map);
    p.drawPlayer(world.player);
    if (!world.gameState) {
        r.DrawText("GAME WON", 200, 200, 100, r.PURPLE);
    }
    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    teardown,
};
