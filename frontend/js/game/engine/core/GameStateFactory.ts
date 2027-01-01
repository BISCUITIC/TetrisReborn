import type { Tetromino } from "../tetromino/Tetromino";
import type { GameState } from "./GameState";
import { getSpawnPosition } from "../tetromino/TetrominoGeometry";
import { Board } from "../board/Board";
import {
    createRandomizerState,
    drawNextTetromino,
} from "../randomizer/BagGenerator";

export type GameConfig = {
    readonly boardWidth: number;
    readonly boardHeight: number;
};

export class GameStateFactory {
    readonly #config: GameConfig;

    constructor(config: GameConfig) {
        this.#config = config;
    }

    create(seed: number): GameState {
        const board = new Board(
            this.#config.boardWidth,
            this.#config.boardHeight,
        );

        const randomizerState = createRandomizerState(seed);

        const firstType = drawNextTetromino(randomizerState);

        const spawnPosition = getSpawnPosition(firstType, board.width);

        const activeTetromino: Tetromino = {
            type: firstType,
            x: spawnPosition.x,
            y: spawnPosition.y,
            rotation: 0,
        };

        return {
            board,
            activeTetromino,
            score: 0,
            linesCleared: 0,
            status: "ready",
            randomizerState,
        };
    }
}
