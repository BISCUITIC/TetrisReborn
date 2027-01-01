import type { CellType } from "../board/GameBoard";
import type { Tetromino } from "../tetromino/Tetromino";
import type { GameStatus } from "./GameState";

export interface GameSnapshot {
    readonly board: readonly (readonly CellType[])[];

    readonly activeTetromino: Tetromino | null;

    readonly score: number;
    readonly linesCleared: number;

    readonly status: GameStatus;
}
