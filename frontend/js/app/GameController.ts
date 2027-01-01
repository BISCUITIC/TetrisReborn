import { GameRenderer } from "./ports/GameRenderer";
import { InputHandler } from "./ports/InputHandler";
import { GameEngine } from "../game/engine/core/GameEngine";
import { ReplayRecorder } from "./ports/ReplayRecorder";

const TICK_DURATION = 1000 / 60;

export default class GameController {
    readonly #gameEngine: GameEngine;
    readonly #inputHandler: InputHandler;
    readonly #gameRenderer: GameRenderer;
    readonly #replayRecorder: ReplayRecorder;

    #accumulator = 0;
    #lastTimestamp: number | null = null;
    #animationFrameId: number | null = null;

    #isRunning = false;

    constructor(
        gameEngine: GameEngine,
        inputHandler: InputHandler,
        gameRenderer: GameRenderer,
        replayRecorder: ReplayRecorder,
    ) {
        this.#gameEngine = gameEngine;
        this.#inputHandler = inputHandler;
        this.#gameRenderer = gameRenderer;
        this.#replayRecorder = replayRecorder;
    }

    start(): void {
        if (this.#isRunning) {
            return;
        }

        this.#gameEngine.start();

        this.#isRunning = true;

        this.#accumulator = 0;
        this.#lastTimestamp = null;

        this.#animationFrameId = requestAnimationFrame(this.#loop);
    }

    pause(): void {
        if (!this.#isRunning) {
            return;
        }

        this.#isRunning = false;

        this.#accumulator = 0;
        this.#lastTimestamp = null;

        if (this.#animationFrameId !== null) {
            cancelAnimationFrame(this.#animationFrameId);
            this.#animationFrameId = null;
        }
    }

    #loop = (currentTimestamp: number): void => {
        if (!this.#isRunning) {
            return;
        }

        if (this.#lastTimestamp === null) {
            this.#lastTimestamp = currentTimestamp;
        }

        const elapsed = currentTimestamp - this.#lastTimestamp;

        this.#lastTimestamp = currentTimestamp;
        this.#accumulator += elapsed;

        while (this.#accumulator >= TICK_DURATION) {
            const inputFrame = this.#inputHandler.nextFrame();
            const tickResult = this.#gameEngine.tick(inputFrame);

            this.#replayRecorder.record(inputFrame);
            this.#accumulator -= TICK_DURATION;

            if (tickResult.status === "gameOver") {
                this.pause();
                return;
            }
        }

        this.#gameRenderer.render(this.#gameEngine.getSnapshot());
        this.#animationFrameId = requestAnimationFrame(this.#loop);
    };
}
