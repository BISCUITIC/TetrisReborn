import InputFrame, { InputAction } from "./InputFrame.js";

const KEY_BINDINGS = Object.freeze({
    KeyA: InputAction.MOVE_LEFT,
    ArrowLeft: InputAction.MOVE_LEFT,

    KeyD: InputAction.MOVE_RIGHT,
    ArrowRight: InputAction.MOVE_RIGHT,

    KeyS: InputAction.SOFT_DROP,
    ArrowDown: InputAction.SOFT_DROP,

    KeyW: InputAction.ROTATE_CW,
    ArrowUp: InputAction.ROTATE_CW,
    Space: InputAction.ROTATE_CW,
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
            return InputFrame.empty();
        }

        const pressed = this.#pendingActions;
        this.#pendingActions = [];

        return new InputFrame({
            pressed,

            held: {
                moveLeft: this.#isActionHeld(InputAction.MOVE_LEFT),

                moveRight: this.#isActionHeld(InputAction.MOVE_RIGHT),

                softDrop: this.#isActionHeld(InputAction.SOFT_DROP),
            },
        });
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
