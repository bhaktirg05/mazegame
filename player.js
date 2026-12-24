const r = require("raylib");

const createPlayer = function ({ size, gap, maze }) {
    const pos = { x: gap - size, y: gap + maze.start.y * size };
    const width = size;
    const height = size;
    const gridPos = { y: maze.start.y, x: maze.start.x - 1 };
    const visited = 1;

    return {
        draw: function () {
            r.DrawRectangle(pos.x, pos.y, width, height, r.MAGENTA);
        },
        moveLeft: function () {
            if (maze.mazeMap[gridPos.y][gridPos.x - 1] === visited) {
                pos.x -= size;
                gridPos.x -= 1;
            }
        },
        moveRight: function () {
            if (maze.mazeMap[gridPos.y][gridPos.x + 1] === visited) {
                pos.x += size;
                gridPos.x += 1;
            }
        },
        moveUp: function () {
            if (maze.mazeMap[gridPos.y - 1][gridPos.x] === visited) {
                pos.y -= size;
                gridPos.y -= 1;
            }
        },
        moveDown: function () {
            if (maze.mazeMap[gridPos.y + 1][gridPos.x] === visited) {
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

// const getPlayer = (maze) => {
//     return {
//         rec: {
//             x: maze.gap - maze.size,
//             y: maze.gap + maze.maze.start.y * maze.size,
//             width: maze.size,
//             height: maze.size,
//         },
//         color: r.MAGENTA,
//         grid: { y: maze.maze.start.y, x: maze.maze.start.x - 1 },
//     };
// };

// const drawPlayer = (player) => {
//     r.DrawRectangleRec(player.rec, player.color);
// };

// const moveLeft = ({ rec, grid }, { maze, size }) => {
//     if (maze.mazeMap[grid.y][grid.x - 1] === 1) {
//         rec.x -= size;
//         grid.x -= 1;
//     }
// };

// const moveRight = ({ rec, grid }, { maze, size }) => {
//     if (maze.mazeMap[grid.y][grid.x + 1] === 1) {
//         rec.x += size;
//         grid.x += 1;
//     }
// };

// const moveDownwards = ({ rec, grid }, { maze, size }) => {
//     if (grid.y + 1 >= maze.mazeMap.length) return;
//     if (maze.mazeMap[grid.y + 1][grid.x] === 1) {
//         rec.y += size;
//         grid.y += 1;
//     }
// };

// const moveUpwards = ({ rec, grid }, { maze, size }) => {
//     if (maze.mazeMap[grid.y - 1][grid.x] === 1) {
//         rec.y -= size;
//         grid.y -= 1;
//     }
// };

module.exports = {
    // getPlayer,
    // drawPlayer,
    // moveUpwards,
    // moveDownwards,
    // moveRight,
    // moveLeft,
    createPlayer,
};
