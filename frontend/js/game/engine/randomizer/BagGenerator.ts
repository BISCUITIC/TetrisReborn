import type { TetrominoType } from "../tetromino/Tetromino";
import type { RandomizerState } from "./RandomizerState";

import { nextSplitMix32 } from "./SplitMix32";

const UINT32_MAX = 0xffffffff;
const UINT32_RANGE = 0x1_0000_0000;

const TETROMINO_TYPES: readonly TetrominoType[] = [
    "I",
    "O",
    "T",
    "S",
    "Z",
    "J",
    "L",
];

export function createRandomizerState(seed: number): RandomizerState {
    if (!Number.isInteger(seed) || seed < 0 || seed > UINT32_MAX) {
        throw new RangeError("Seed must be an unsigned 32-bit integer.");
    }

    return {
        rngState: seed,
        remainingBag: [],
    };
}

export function drawNextTetromino(state: RandomizerState): TetrominoType {
    if (state.remainingBag.length === 0) {
        shuffleBag(state);
    }

    const nextTetromino = state.remainingBag.pop();

    if (nextTetromino === undefined) {
        throw new Error("Failed to draw a tetromino from the bag.");
    }

    return nextTetromino;
}

function shuffleBag(state: RandomizerState): void {
    const bag = [...TETROMINO_TYPES];

    for (let i = bag.length - 1; i > 0; i--) {
        const j = nextInt(state, i + 1);

        [bag[i], bag[j]] = [bag[j], bag[i]];
    }

    state.remainingBag = bag;
}

function nextInt(state: RandomizerState, maxExclusive: number): number {
    const limit = UINT32_RANGE - (UINT32_RANGE % maxExclusive);

    while (true) {
        const result = nextSplitMix32(state.rngState);

        state.rngState = result.nextState;

        if (result.value < limit) {
            return result.value % maxExclusive;
        }
    }
}
