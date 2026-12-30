import type { TetrominoType } from "../tetromino/Tetromino";

export type CellType = TetrominoType | null;

export interface GameBoard {
    readonly width: number;
    readonly height: number;

    isInside(x: number, y: number): boolean;
    getCell(x: number, y: number): CellType;
}
