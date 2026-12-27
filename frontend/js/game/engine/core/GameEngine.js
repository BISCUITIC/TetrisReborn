export class GameEngine {
    constructor(config, randomGenerator) {
        this.config = config;
        this.randomGenerator = randomGenerator;

        this.state = null;
        this.currentTick = 0;
    }

    start() {
        this.currentTick = 0;
    }

    tick(inputFrame) {
        this.currentTick++;
    }

    getState() {
        return this.state;
    }
}
