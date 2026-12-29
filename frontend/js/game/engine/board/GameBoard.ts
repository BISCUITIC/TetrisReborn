import type { TetraminoType } from "../tetramino/Tetramino";

export type CellType = TetraminoType | null;

export interface GameBoard {
    readonly width: number;
    readonly height: number;

    isInside(x: number, y: number): boolean;
    getCell(x: number, y: number): CellType;
}
