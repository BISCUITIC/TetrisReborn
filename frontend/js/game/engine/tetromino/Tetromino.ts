export type TetrominoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";
export type TetrominoRotation = 0 | 1 | 2 | 3;

export interface Tetromino {
    readonly type: TetrominoType;

    readonly x: number;
    readonly y: number;
    readonly rotation: TetrominoRotation;
}
