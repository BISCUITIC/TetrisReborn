export default class GameController {
    #gameEngine;

    #inputHandler;
    #gameRenderer;

    #replayRecorder;

    #accumulator = 0;
    #lastTimestamp = null;
    #animationFrameId = null;

    #isRunning = false;

    constructor(gameEngine, inputHandler, gameRenderer, replayRecorder) {
        this.#gameEngine = gameEngine;
        this.#inputHandler = inputHandler;
        this.#gameRenderer = gameRenderer;
        this.#replayRecorder = replayRecorder;
    }

    start() {
        if (this.#isRunning) {
            return;
        }

        this.#isRunning = true;

        this.#accumulator = 0;
        this.#lastTimestamp = null;

        this.#animationFrameId = requestAnimationFrame(this.#loop);
    }

    pause() {
        if (!this.#isRunning) {
            return;
        }

        this.#isRunning = false;

        this.#accumulator = 0;
        this.#lastTimestamp = null;

        cancelAnimationFrame(this.#animationFrameId);
        this.#animationFrameId = null;
    }

    #loop = (currentTimestamp) => {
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

            if (tickResult.isGameOver) {
                this.pause();
                return;
            }
        }

        this.#gameRenderer.render(this.#gameEngine.getSnapshot());

        this.#animationFrameId = requestAnimationFrame(this.#loop);
    };
}
