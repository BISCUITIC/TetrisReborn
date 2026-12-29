export type TetraminoType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";
export type RotationState = 0 | 1 | 2 | 3;

export interface Tetramino {
    readonly type: TetraminoType;

    readonly x: number;
    readonly y: number;
    readonly rotation: RotationState;
}
