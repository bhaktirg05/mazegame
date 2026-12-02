const r = require("raylib");
const maze = require("./maze3");
const p = require("./player");
const math = require("./math");
const utils = require("./utils");

const running = function () {
    return !r.WindowShouldClose();
};

const createWorld = function () {
    return {
        screen: {
            WIDTH: 900,
            HEIGHT: 900,
            TITLE: "Maze",
            FPS: 6,
        },
        map: { ROWS: 7, COLS: 7, gap: 100, thickness: 5 },
        gameState: true,
    };
};

const setup = function () {
    const world = createWorld();
    const { WIDTH } = world.screen;
    const { ROWS, COLS, gap } = world.map;
    world.map.size = Math.ceil((WIDTH - gap * 2) / ROWS);
    world.map.maze = maze.generateMaze(maze.generateMap(ROWS, COLS));
    world.player = p.getPlayer(world.map);
    console.log("player", world.player);
    world.path = maze.getObstacleObject(world.map);

    console.table(world.map.maze.mazeMap);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.WIDTH, world.screen.HEIGHT, world.screen.TITLE);
    r.SetTargetFPS(world.screen.FPS);

    return world;
};

const update = function (world) {
    const { rec, grid } = world.player;
    const { y, x } = world.map.maze.end;
    const { maze } = world.map;

    // const col = world.map.gap + x * world.map.size;
    // const row = world.map.gap + y * world.map.size;
    if (world.gameState) {
        // if (
        //     r.IsKeyDown(r.KEY_UP) &&
        //     utils.isPresent({ y: rec.y - world.map.size, x: rec.x }, world.path)
        // ) {
        //     rec.y -= world.map.size;
        // }

        // if (
        //     r.IsKeyDown(r.KEY_DOWN) &&
        //     utils.isPresent({ y: rec.y + world.map.size, x: rec.x }, world.path)
        // ) {
        //     rec.y += world.map.size;
        // }

        // if (
        //     r.IsKeyDown(r.KEY_RIGHT) &&
        //     utils.isPresent({ y: rec.y, x: rec.x + world.map.size }, world.path)
        // ) {
        //     rec.x += world.map.size;
        // }

        // if (
        //     r.IsKeyDown(r.KEY_LEFT) &&
        //     utils.isPresent({ y: rec.y, x: rec.x - world.map.size }, world.path)
        // ) {
        //     rec.x -= world.map.size;
        // }

        // console.log(
        //     "Up value",
        //     maze.mazeMap[grid.y - 1][grid.x],
        //     "y",
        //     grid.y,
        //     "x",
        //     grid.x,
        // );

        if (r.IsKeyDown(r.KEY_UP) && maze.mazeMap[grid.y - 1][grid.x] === 1) {
            rec.y -= world.map.size;
            grid.y -= 1;
        }

        if (r.IsKeyDown(r.KEY_DOWN) && maze.mazeMap[grid.y + 1][grid.x] === 1) {
            rec.y += world.map.size;
            grid.y += 1;
        }

        if (
            r.IsKeyDown(r.KEY_RIGHT) &&
            maze.mazeMap[grid.y][grid.x + 1] === 1
        ) {
            rec.x += world.map.size;
            grid.x += 1;
        }

        if (r.IsKeyDown(r.KEY_LEFT) && maze.mazeMap[grid.y][grid.x - 1] === 1) {
            rec.x -= world.map.size;
            grid.x -= 1;
        }

        if (math.isEqual({ y: grid.y, x: grid.x }, { y, x })) {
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
        r.DrawText("GAME WON", 200, 200, 100, r.GOLD);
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
