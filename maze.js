const r = require("raylib");
const m = require("./math");

const generateMap = (rows, cols) => {
    const map = [];

    for (let y = 0; y < rows; y++) {
        const row = [];
        for (let x = 0; x < cols; x++) {
            row.push(0);
        }
        map.push(row);
    }

    return map;
};

const getColumnVisitedPoints = (map, col) => {
    const visited = [];
    //receives an array

    // const visited = map.map((array, row) => array.filter((ele) => ele === 1));

    for (let y = 0; y < map.length; y++) {
        if (map[y][col] === 1) {
            visited.push({ y, x: col });
        }
    }

    console.log({ visited });

    return visited;
};

const getStartAndEndPoint = (map) => {
    let randomStart = randomFromData(getColumnVisitedPoints(map, 1));
    randomStart.x -= 1;
    map[randomStart.y][randomStart.x] = 1;

    const endColOffset1 = map.length % 2 === 0 ? 1 : 2;
    const endColOffset2 = map.length % 2 === 0 ? 0 : 1;
    let randomEnd = randomFromData(
        getColumnVisitedPoints(map, map.length - endColOffset1),
    );
    randomEnd.x += endColOffset2;
    map[randomEnd.y][randomEnd.x] = 1;

    return { randomStart, randomEnd };
};

const randomFromData = (data) => {
    const idx = m.random(0, data.length - 1);
    return data[idx];
};

const neighbours = (point, max) => {
    const y = point.y;
    const x = point.x;

    return {
        left: function () {
            return x - 2 < 0 ? { y: -1, x: -1 } : { y, x: x - 2 };
        },
        right: function () {
            return x + 2 > max ? { y: -1, x: -1 } : { y, x: x + 2 };
        },
        up: function () {
            return y - 2 < 0 ? { y: -1, x: -1 } : { y: y - 2, x };
        },
        down: function () {
            return y + 2 > max ? { y: -1, x: -1 } : { y: y + 2, x };
        },
    };
};

const getNeighbors = ({ y, x }, arr) => {
    const neighborPoints = [];
    // const rowStart = Math.max(1, y - 2);
    // const rowEnd = Math.min(y + 2, arr.length - 1);
    // const colStart = Math.max(1, x - 2);
    // const colEnd = Math.min(x + 2, arr.length - 1);

    // for (let row = rowStart; row <= rowEnd; row += 2) {
    //     if (row !== y) neighborPoints.push({ y: row, x });
    // }

    // for (let col = colStart; col <= colEnd; col += 2) {
    //     if (col !== x) neighborPoints.push({ y, x: col });
    // }
    const getNeighb = neighbours({ y, x }, arr.length - 1);
    neighborPoints.push(getNeighb.left());
    neighborPoints.push(getNeighb.right());
    neighborPoints.push(getNeighb.down());
    neighborPoints.push(getNeighb.up());

    return neighborPoints;
};

// const isUnvisited =

const filterNeighbor = (neighbours, arr) => {
    // const filteredNeighbors = [];

    const filteredNeighbors = neighbours.filter(({ y, x }) => {
        return y !== -1 && arr[y][x] === 0;
    });

    // for (const { y, x } of neighbours) {
    //     if (arr[y][x] === 0) {
    //         filteredNeighbors.push({ y, x });
    //     }
    // }

    return filteredNeighbors;
};

const getFilteredNeighbours = (arr, map) => {
    const neighbors = getNeighbors(arr, map);

    return filterNeighbor(neighbors, map);
};

const backtrack = (neighbours, stack, map) => {
    while (neighbours.length === 0 && stack.length !== 0) {
        stack.pop();

        if (stack.length === 0) {
            return -1;
        }

        neighbours = getFilteredNeighbours(stack.at(-1), map);
    }

    return neighbours;
};

const generateMaze = (map) => {
    const newMap = [...map];
    const randomY = r.GetRandomValue(1, map.length - 1);
    const randomX = r.GetRandomValue(1, map.length - 1);
    const y = randomY % 2 === 0 ? randomY - 1 : randomY;
    const x = randomX % 2 === 0 ? randomX - 1 : randomX;
    const stack = [];

    newMap[y][x] = 1;
    stack.push({ y, x });

    while (stack.length !== 0) {
        let neighbors = getFilteredNeighbours(stack.at(-1), newMap);

        if (neighbors.length === 0) {
            neighbors = backtrack(neighbors, stack, newMap);
        }

        if (neighbors === -1) {
            break;
        }

        const randomNeighbour = randomFromData(neighbors);
        newMap[randomNeighbour.y][randomNeighbour.x] = 1;

        const prevX = stack.at(-1).x;
        const prevY = stack.at(-1).y;
        const newY = (prevY + randomNeighbour.y) / 2;
        const newX = (prevX + randomNeighbour.x) / 2;
        newMap[newY][newX] = 1;

        stack.push(randomNeighbour);
    }

    const { randomStart, randomEnd } = getStartAndEndPoint(newMap);

    return {
        mazeMap: newMap,
        start: { y: randomStart.y, x: randomStart.x },
        end: { y: randomEnd.y, x: randomEnd.x },
    };
};

const chooseColor = (maze, i, j) => {
    return maze[i][j] === 1 ? r.WHITE : r.DARKPURPLE;
};

const getObject = (row, col, map) => {
    const x = map.gap + col * map.size;
    const y = map.gap + row * map.size;
    const color = chooseColor(map.maze.mazeMap, row, col);
    const size = map.size;

    return { rec: { x, y, width: size, height: size }, color };
};

// const drawOuterRec = (map) => {
//     const rec = {
//         x: map.gap - map.thickness,
//         y: map.gap - map.thickness,
//         width: map.size * map.ROWS + map.thickness * 2,
//         height: map.size * map.COLS + map.thickness * 2,
//     };

//     r.DrawRectangleLinesEx(rec, map.thickness, r.BLACK);
// };

// const drawStartEndBlock = (map, y, x, obj) => {
//     if (x === 0 && map.maze.mazeMap[y][x] === 1) {
//         obj.rec.x -= map.thickness;
//         r.DrawRectangleRec(obj.rec, obj.color);
//     }

//     if (m.isEqual({ y, x }, { y: map.maze.end.y, x: map.maze.end.x })) {
//         obj.rec.x += map.thickness;
//         r.DrawRectangleRec(obj.rec, obj.color);
//     }
// };

const drawMaze = (map) => {
    // drawOuterRec(map);

    for (let y = 0; y < map.ROWS; y++) {
        for (let x = 0; x < map.COLS; x++) {
            const obj = getObject(y, x, map);

            // drawStartEndBlock(map, y, x, obj);
            r.DrawRectangleRec(obj.rec, obj.color);
        }
    }
};

module.exports = {
    generateMap,
    drawMaze,
    generateMaze,
};
