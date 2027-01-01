import type { Tetromino } from "../tetromino/Tetromino";
import type { Board } from "../board/Board";
import type { RandomizerState } from "../randomizer/RandomizerState";

export type GameStatus = "ready" | "playing" | "gameOver";

export interface GameState {
    readonly board: Board;

    activeTetromino: Tetromino | null;

    score: number;
    linesCleared: number;

    status: GameStatus;

    randomizerState: RandomizerState;
}
