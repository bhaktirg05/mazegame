const r = require("raylib");

const createPlayer = function (
    { mazeMap: maze, start: startPos },
    { size, gap },
) {
    const pos = { x: gap - size, y: gap + startPos.y * size };
    const width = size;
    const height = size;
    const gridPos = { y: startPos.y, x: startPos.x - 1 };
    const visited = 1;

    return {
        draw: function () {
            r.DrawRectangle(pos.x, pos.y, width, height, r.MAGENTA);
        },
        moveLeft: function () {
            if (maze[gridPos.y][gridPos.x - 1] === visited) {
                pos.x -= size;
                gridPos.x -= 1;
            }
        },
        moveRight: function () {
            if (maze[gridPos.y][gridPos.x + 1] === visited) {
                pos.x += size;
                gridPos.x += 1;
            }
        },
        moveUp: function () {
            if (maze[gridPos.y - 1][gridPos.x] === visited) {
                pos.y -= size;
                gridPos.y -= 1;
            }
        },
        moveDown: function () {
            if (maze[gridPos.y + 1][gridPos.x] === visited) {
                pos.y += size;
                gridPos.y += 1;
            }
        },
        getGridPosition: function () {
            return gridPos;
        },
        getPosition: function () {
            return pos;
        },
    };
};

module.exports = {
    // getPlayer,
    // drawPlayer,
    // moveUpwards,
    // moveDownwards,
    // moveRight,
    // moveLeft,
    createPlayer,
};
