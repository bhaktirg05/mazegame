const r = require("raylib");
const m = require("./math");

const generateMap = function (rows, cols) {
    const map = [];

    for (let y = 0; y < rows; y++) {
        const row = [];
        for (let x = 0; x < cols; x++) {
            // const value = y % 2 === 1 && x % 2 === 1 ? 0 : 2;
            // row.push(value);
            row.push(0);
        }
        map.push(row);
    }

    return map;
};

// const getUnVisitedCells = function (map) {
//     const unvisited = [];

//     for (let y = 0; y < map.length; y++) {
//         for (let x = 0; x < map.at(0).length; x++) {
//             if (map[y][x] === 0) {
//                 unvisited.push({ y, x });
//             }
//         }
//     }

//     return unvisited;
// };

const getUnVisitedCells = function (map) {
    const unvisited = [];

    for (let y = 0; y < map.length; y++) {
        for (let x = 0; x < map.at(0).length; x++) {
            if (y % 2 === 1 && x % 2 === 1) {
                unvisited.push({ y, x });
            }
        }
    }

    return unvisited;
};

const getRowVisited = function (map, col) {
    const unvisited = [];
    for (let y = 0; y < map.length; y++) {
        if (map[y][col] === 1) {
            unvisited.push({ y, x: col });
        }
    }

    return unvisited;
};

const getStartAndEndPoint = function (map) {
    let randomStart = randomFromData(getRowVisited(map, 1));
    randomStart.x -= 1;
    map[randomStart.y][randomStart.x] = 1;

    const value = map.length % 2 === 0 ? 1 : 2;
    let randomEnd = randomFromData(getRowVisited(map, map.length - value));
    const value2 = map.length % 2 === 0 ? 0 : 1;
    randomEnd.x += value2;
    map[randomEnd.y][randomEnd.x] = 1;

    return { randomStart, randomEnd };
};

const randomFromData = function (data) {
    const i = m.random(0, data.length - 1);
    return data[i];
};

const getNeighbors = function ({ y, x }, arr) {
    const neighborPoints = [];
    const rowStart = Math.max(1, y - 2);
    const rowEnd = Math.min(y + 2, arr.length - 1);
    const colStart = Math.max(1, x - 2);
    const colEnd = Math.min(x + 2, arr.length - 1);

    for (let row = rowStart; row <= rowEnd; row += 2) {
        if (row !== y) neighborPoints.push({ y: row, x });
    }

    for (let col = colStart; col <= colEnd; col += 2) {
        if (col !== x) neighborPoints.push({ y, x: col });
    }

    return neighborPoints;
};

const filterNeighbor = function (neighbors, arr) {
    const filteredNeighbors = [];

    for (let key = 0; key < neighbors.length; key++) {
        const { y, x } = neighbors[key];

        if (arr[y][x] === 0) filteredNeighbors.push(neighbors[key]);
    }

    return filteredNeighbors;
};

const getFilteredNeighbours = function (arr, map) {
    const neighbors = getNeighbors(arr, map);
    return filterNeighbor(neighbors, map);
};

const backtrack = function (neighbours, storage, map) {
    while (neighbours.length === 0 && storage.length !== 0) {
        storage.pop();

        if (storage.length === 0) {
            map.status = false;
            return;
        }

        neighbours = getFilteredNeighbours(storage.at(-1), map.mp);
    }

    return neighbours;
};

const generateMaze = function (map) {
    const newMap = { mp: [...map], status: true };
    const { y, x } = randomFromData(getUnVisitedCells(map));
    const stack = [];

    newMap.mp[y][x] = 1;
    stack.push({ y, x });

    while (stack.length !== 0) {
        let neighbors = getFilteredNeighbours(stack.at(-1), newMap.mp);

        if (neighbors.length === 0) {
            neighbors = backtrack(neighbors, stack, newMap);
        }

        if (!newMap.status) {
            break;
        }

        const randomNeighbour = randomFromData(neighbors);
        newMap.mp[randomNeighbour.y][randomNeighbour.x] = 1;

        const prevX = stack.at(-1).x;
        const prevY = stack.at(-1).y;
        newMap.mp[(prevY + randomNeighbour.y) / 2][
            (prevX + randomNeighbour.x) / 2
        ] = 1;

        stack.push(randomNeighbour);
    }

    const { randomStart, randomEnd } = getStartAndEndPoint(newMap.mp);

    return {
        mazeMap: newMap.mp,
        start: { y: randomStart.y, x: randomStart.x },
        end: { y: randomEnd.y, x: randomEnd.x },
    };
};

const chooseColor = function (maze, i, j) {
    return maze[i][j] === 1 ? r.WHITE : r.DARKPURPLE;
};

function getObject(row, col, map) {
    const x = map.gap + col * map.size;
    const y = map.gap + row * map.size;
    const color = chooseColor(map.maze.mazeMap, row, col);
    const size = map.size;
    return { rec: { x, y, width: size, height: size }, color };
}

const drawOuterRec = function (map) {
    const rec = {
        x: map.gap - map.thickness,
        y: map.gap - map.thickness,
        width: map.size * map.ROWS + map.thickness * 2,
        height: map.size * map.COLS + map.thickness * 2,
    };

    r.DrawRectangleLinesEx(rec, map.thickness, r.BLACK);
};

const drawStartEndBlock = function (map, y, x, obj) {
    if (x === 0 && map.maze.mazeMap[y][x] === 1) {
        obj.rec.x -= map.thickness;
        r.DrawRectangleRec(obj.rec, obj.color);
    }

    if (m.isEqual({ y, x }, { y: map.maze.end.y, x: map.maze.end.x })) {
        obj.rec.x += map.thickness;
        r.DrawRectangleRec(obj.rec, obj.color);
    }
};

function drawMaze(map) {
    drawOuterRec(map);

    for (let y = 0; y < map.ROWS; y++) {
        for (let x = 0; x < map.COLS; x++) {
            const obj = getObject(y, x, map);

            drawStartEndBlock(map, y, x, obj);
            r.DrawRectangleRec(obj.rec, obj.color);
        }
    }
}

function getPathObject(row, col, map) {
    const x = map.gap + col * map.size;
    const y = map.gap + row * map.size;
    return { y, x };
}

const getObstacleObject = function (map) {
    const path = [];
    for (let y = 0; y < map.ROWS; y++) {
        for (let x = 0; x < map.COLS; x++) {
            if (map.maze.mazeMap[y][x] === 1) {
                const obj = getPathObject(y, x, map);
                path.push(obj);
            }
        }
    }

    return path;
};

module.exports = {
    generateMap,
    getUnVisitedCells,
    drawMaze,
    generateMaze,
    getObstacleObject,
};
