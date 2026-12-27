const GameAction = Object.freeze({
    MOVE_LEFT: "moveLeft",
    MOVE_RIGHT: "moveRight",
    SOFT_DROP: "softDrop",
    ROTATE_CW: "rotateCW",
});

const KEY_BINDINGS = Object.freeze({
    KeyA: GameAction.MOVE_LEFT,
    ArrowLeft: GameAction.MOVE_LEFT,

    KeyD: GameAction.MOVE_RIGHT,
    ArrowRight: GameAction.MOVE_RIGHT,

    KeyS: GameAction.SOFT_DROP,
    ArrowDown: GameAction.SOFT_DROP,

    KeyW: GameAction.ROTATE_CW,
    ArrowUp: GameAction.ROTATE_CW,
    Space: GameAction.ROTATE_CW,
});

export default class InputService {
    #eventTarget;

    #pressedKeys = new Set();
    #pendingActions = [];

    #isActive = false;

    constructor(eventTarget = window) {
        this.#eventTarget = eventTarget;
    }

    start() {
        if (this.#isActive) {
            return;
        }

        this.#isActive = true;

        this.#eventTarget.addEventListener("keydown", this.#handleKeyDown);

        this.#eventTarget.addEventListener("keyup", this.#handleKeyUp);

        this.#eventTarget.addEventListener("blur", this.#handleBlur);
    }

    stop() {
        if (!this.#isActive) {
            return;
        }

        this.#isActive = false;

        this.#eventTarget.removeEventListener("keydown", this.#handleKeyDown);

        this.#eventTarget.removeEventListener("keyup", this.#handleKeyUp);

        this.#eventTarget.removeEventListener("blur", this.#handleBlur);

        this.#clearState();
    }

    nextFrame() {
        if (!this.#isActive) {
            return this.#createEmptyFrame();
        }

        const pressed = this.#pendingActions.splice(0);

        return {
            pressed,
            held: {
                moveLeft: this.#isActionHeld(GameAction.MOVE_LEFT),

                moveRight: this.#isActionHeld(GameAction.MOVE_RIGHT),

                softDrop: this.#isActionHeld(GameAction.SOFT_DROP),
            },
        };
    }

    #handleKeyDown = (event) => {
        if (!this.#isActive) {
            return;
        }

        const action = KEY_BINDINGS[event.code];

        if (!action) {
            return;
        }

        event.preventDefault();

        if (event.repeat || this.#pressedKeys.has(event.code)) {
            return;
        }

        const wasHeld = this.#isActionHeld(action);

        this.#pressedKeys.add(event.code);

        if (!wasHeld) {
            this.#pendingActions.push(action);
        }
    };

    #handleKeyUp = (event) => {
        const action = KEY_BINDINGS[event.code];

        if (!action) {
            return;
        }

        this.#pressedKeys.delete(event.code);
    };

    #handleBlur = () => {
        this.#clearState();
    };

    #isActionHeld(action) {
        for (const key of this.#pressedKeys) {
            if (KEY_BINDINGS[key] === action) {
                return true;
            }
        }

        return false;
    }

    #clearState() {
        this.#pressedKeys.clear();
        this.#pendingActions = [];
    }

    #createEmptyFrame() {
        return {
            pressed: [],
            held: {
                moveLeft: false,
                moveRight: false,
                softDrop: false,
            },
        };
    }
}
