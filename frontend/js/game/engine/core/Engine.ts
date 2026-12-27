import { GameEngine, TickResult } from "./GameEngine";
import { InputFrame } from "../input/InputFrame";
import { GameSnapshot } from "./GameSnapshot";

export class Engine implements GameEngine {
    tick(inputFrame: InputFrame): TickResult {
        throw new Error("Method not implemented.");
    }

    getSnapshot(): GameSnapshot {
        throw new Error("Method not implemented.");
    }
}
