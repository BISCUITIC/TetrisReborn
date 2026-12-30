import type { CellType, GameBoard } from "./GameBoard";

export class Board implements GameBoard {
    readonly width: number;
    readonly height: number;

    readonly #grid: CellType[][];

    constructor(width: number = 10, height: number = 20) {
        this.width = width;
        this.height = height;

        this.#grid = Array.from({ length: height }, () =>
            Array<CellType>(width).fill(null),
        );
    }

    isInside(x: number, y: number): boolean {
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }

    getCell(x: number, y: number): CellType {
        if (!this.isInside(x, y)) {
            throw new RangeError(
                `Cell coordinates (${x}, ${y}) are outside the board.`,
            );
        }

        return this.#grid[y][x];
    }
}
