const r = require("raylib");
const { createPlayer } = require("./player");
const { createMaze } = require("./maze");
const { isEqual } = require("./math");

const createGame = function (screenWidth) {
    const config = { ROWS: 17, COLS: 17, gap: 80 };
    const gameState = { isGameOver: false, time: 0 };
    config.size = Math.ceil((screenWidth - config.gap * 2) / config.ROWS);
    const maze = createMaze(config);
    const player = createPlayer(maze.getMaze(), config);

    return {
        draw: function () {
            r.BeginDrawing();
            r.ClearBackground(r.WHITE);

            maze.draw();
            player.draw();
            r.DrawText(
                `TIME: ${gameState.time.toFixed(2)}`,
                750,
                20,
                20,
                r.RED,
            );

            if (gameState.isGameOver) {
                r.DrawText("GAME WON", 200, 200, 100, r.GOLD);
            }

            r.EndDrawing();
        },
        update: function () {
            const { y, x } = maze.getMaze().end;
            if (gameState.isGameOver) return;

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

            if (isEqual(player.getGridPosition(), { y, x })) {
                gameState.isGameOver = true;
            }
            gameState.time = r.GetTime();
        },
    };
};

module.exports = {
    createGame,
};
