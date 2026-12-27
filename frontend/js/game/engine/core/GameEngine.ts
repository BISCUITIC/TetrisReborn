import { InputFrame } from "../input/InputFrame";
import { GameSnapshot } from "./GameSnapshot";

export interface TickResult {
    readonly isGameOver: boolean;
}

export interface GameEngine {
    tick(inputFrame: InputFrame): TickResult;
    getSnapshot(): GameSnapshot;
}
