import { MovementService } from "../movement/MovementService";

import type { GameEngine, TickResult } from "./GameEngine";
import type { InputFrame } from "../input/InputFrame";
import type { GameSnapshot } from "./GameSnapshot";
import type { GameState } from "./GameState";

export class Engine implements GameEngine {
    readonly #state: GameState;
    readonly #movementService: MovementService;

    constructor(initialState: GameState, movementService: MovementService) {
        this.#state = initialState;
        this.#movementService = movementService;
    }

    start(): void {
        if (this.#state.status !== "ready") {
            return;
        }

        this.#state.status = "playing";
    }

    tick(inputFrame: InputFrame): TickResult {
        if (this.#state.status !== "playing") {
            return { status: this.#state.status };
        }

        // Обработка игрового тика

        return { status: this.#state.status };
    }

    getSnapshot(): GameSnapshot {
        throw new Error("Method not implemented.");
    }
}
