const r = require("raylib");
const { createGame } = require("./game");

const main = function () {
    const WIDTH = 900;
    const HEIGHT = 900;
    const TITLE = "Maze";
    const FPS = 13;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    const game = createGame(WIDTH);
    while (!r.WindowShouldClose()) {
        game.draw();
        game.update();
    }
    r.CloseWindow();
};

main();
