const r = require("raylib");

const getPlayer = function (maze) {
    return {
        rec: {
            x: maze.gap - maze.size,
            y: maze.gap + maze.maze.start.y * maze.size,
            width: maze.size,
            height: maze.size,
        },
        color: r.MAGENTA,
        grid: { y: maze.maze.start.y, x: maze.maze.start.x - 1 },
    };
};

const drawPlayer = function (player) {
    r.DrawRectangleRec(player.rec, player.color);
};

const update = function (player) {};

module.exports = {
    getPlayer,
    drawPlayer,
};
