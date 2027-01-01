import type { Tetromino, TetrominoType } from "../tetromino/Tetromino";
import type { Board } from "../board/Board";

export type GameStatus = "ready" | "playing" | "gameOver";

export interface GameState {
    readonly board: Board;

    activeTetromino: Tetromino | null;
    nextTetrominos: TetrominoType[];

    score: number;
    linesCleared: number;

    status: GameStatus;
}
