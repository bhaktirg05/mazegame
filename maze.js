const r = require("raylib");
const m = require("./math");

const generateMap = function (rows, cols) {
    const map = [];
    for (let x = 0; x < rows; x++) {
        const row = new Array(cols).fill(0);
        map.push(row);
    }

    return map;
};

const getColumnVisitedPoints = (map, col) => {
    const visited = [];

    for (let y = 0; y < map.length; y++) {
        if (map[y][col] === 1) {
            visited.push({ y, x: col });
        }
    }
    return visited;
};

const getStartAndEndPoint = (map) => {
    const randomStart = randomFromData(getColumnVisitedPoints(map, 1));
    randomStart.x -= 1;
    map[randomStart.y][randomStart.x] = 1;

    const randomEnd = randomFromData(
        getColumnVisitedPoints(map, map.length - 2),
    );
    randomEnd.x += 1;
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
            return x - 2 < 0 ? {} : { y, x: x - 2 };
        },
        right: function () {
            return x + 2 > max ? {} : { y, x: x + 2 };
        },
        up: function () {
            return y - 2 < 0 ? {} : { y: y - 2, x };
        },
        down: function () {
            return y + 2 > max ? {} : { y: y + 2, x };
        },
    };
};

const getNeighbors = ({ y, x }, maxLength) => {
    const neighborPoints = [];

    const getNeighb = neighbours({ y, x }, maxLength);
    neighborPoints.push(getNeighb.left());
    neighborPoints.push(getNeighb.right());
    neighborPoints.push(getNeighb.down());
    neighborPoints.push(getNeighb.up());

    return neighborPoints;
};

const filterNeighbor = (neighbours, map) => {
    const filteredNeighbors = neighbours.filter(({ y, x }) => {
        return y !== undefined && map[y][x] === 0;
    });

    return filteredNeighbors;
};

const getFilteredNeighbours = (point, map) => {
    const neighbors = getNeighbors(point, map.length - 1);
    return filterNeighbor(neighbors, map);
};

const backtrack = (neighbours, stack, map) => {
    while (neighbours.length === 0 && stack.length !== 0) {
        stack.pop();

        if (stack.length === 0) {
            return [];
        }

        neighbours = getFilteredNeighbours(stack.at(-1), map);
    }

    return neighbours;
};

const getMidpoint = function (point1, point2) {
    const y = (point1.y + point2.y) / 2;
    const x = (point1.x + point2.x) / 2;
    return { y, x };
};

const getUnvisitedCell = function (map) {
    const randomY = r.GetRandomValue(1, map.length - 1);
    const randomX = r.GetRandomValue(1, map.length - 1);
    const y = randomY % 2 === 0 ? randomY - 1 : randomY;
    const x = randomX % 2 === 0 ? randomX - 1 : randomX;
    return { y, x };
};

const getAvailableNeighbours = function (stack, newMap) {
    let neighbours = getFilteredNeighbours(stack.at(-1), newMap);

    if (neighbours.length === 0) {
        neighbours = backtrack(neighbours, stack, newMap);
    }
    return neighbours;
};

const moveToNextCell = function (availableNeighbours, newMap, stack) {
    const nextNeighbour = randomFromData(availableNeighbours);
    newMap[nextNeighbour.y][nextNeighbour.x] = 1;

    const midPoint = getMidpoint(stack.at(-1), nextNeighbour);
    newMap[midPoint.y][midPoint.x] = 1;

    stack.push(nextNeighbour);
};

const generateMazePath = function (map) {
    const newMap = map.map((row) => [...row]);

    const stack = [];
    const { y, x } = getUnvisitedCell(newMap);

    newMap[y][x] = 1;
    stack.push({ y, x });

    while (stack.length !== 0) {
        let availableNeighbours = getAvailableNeighbours(stack, newMap);

        if (availableNeighbours.length === 0) {
            break;
        }

        moveToNextCell(availableNeighbours, newMap, stack);
    }

    return newMap;
};

const createMaze = function (config) {
    const maze = generateMaze(config.ROWS, config.COLS);

    return {
        getMaze: function () {
            return maze;
        },
        draw: function () {
            for (let y = 0; y < maze.mazeMap.length; y++) {
                for (let x = 0; x < maze.mazeMap.length; x++) {
                    const obj = getObject(y, x, maze.mazeMap, config);
                    r.DrawRectangleRec(obj.rec, obj.color);
                }
            }
        },
    };
};
const generateMaze = (ROWS, COLS) => {
    const mazeMap = generateMazePath(generateMap(ROWS, COLS));
    const { randomStart, randomEnd } = getStartAndEndPoint(mazeMap);

    return {
        mazeMap,
        start: randomStart,
        end: randomEnd,
    };
};

const chooseColor = (maze, i, j) => {
    return maze[i][j] === 1 ? r.WHITE : r.DARKPURPLE;
};

const getObject = (row, col, maze, { size, gap }) => {
    const x = gap + col * size;
    const y = gap + row * size;
    const color = chooseColor(maze, row, col);

    return { rec: { x, y, width: size, height: size }, color };
};

const drawMaze = ({ mazeMap }, config) => {
    for (let y = 0; y < mazeMap.length; y++) {
        for (let x = 0; x < mazeMap.length; x++) {
            const obj = getObject(y, x, mazeMap, config);
            r.DrawRectangleRec(obj.rec, obj.color);
        }
    }
};

module.exports = {
    generateMap,
    drawMaze,
    generateMaze,
    createMaze,
};
