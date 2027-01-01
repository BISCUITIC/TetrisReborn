import type { TetrominoType } from "../tetromino/Tetromino";

export interface RandomizerState {
    rngState: number;
    remainingBag: TetrominoType[];
}
