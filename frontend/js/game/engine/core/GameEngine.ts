import type { InputFrame } from "../input/InputFrame";
import type { GameSnapshot } from "./GameSnapshot";
import type { GameStatus } from "./GameState";

export interface TickResult {
    readonly status: GameStatus;
}

export interface GameEngine {
    start(): void;
    tick(inputFrame: InputFrame): TickResult;
    getSnapshot(): GameSnapshot;
}
