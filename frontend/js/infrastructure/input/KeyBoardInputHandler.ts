import { InputFrame, InputAction } from "../../game/engine/input/InputFrame";
import { InputHandler } from "../../app/ports/InputHandler";

const KEY_BINDINGS: Readonly<Record<string, InputAction | undefined>> = {
    KeyA: InputAction.MOVE_LEFT,
    ArrowLeft: InputAction.MOVE_LEFT,

    KeyD: InputAction.MOVE_RIGHT,
    ArrowRight: InputAction.MOVE_RIGHT,

    KeyS: InputAction.SOFT_DROP,
    ArrowDown: InputAction.SOFT_DROP,

    KeyW: InputAction.ROTATE_CW,
    ArrowUp: InputAction.ROTATE_CW,
    Space: InputAction.ROTATE_CW,
} as const;

export default class KeyBoardInputHandler implements InputHandler {
    #eventTarget: Window;

    #pressedKeys: Set<string> = new Set();
    #pendingActions: InputAction[] = [];

    #isActive: boolean = false;

    constructor(eventTarget: Window = window) {
        this.#eventTarget = eventTarget;
    }

    start(): void {
        if (this.#isActive) {
            return;
        }

        this.#isActive = true;

        this.#eventTarget.addEventListener("keydown", this.#handleKeyDown);

        this.#eventTarget.addEventListener("keyup", this.#handleKeyUp);

        this.#eventTarget.addEventListener("blur", this.#handleBlur);
    }

    stop(): void {
        if (!this.#isActive) {
            return;
        }

        this.#isActive = false;

        this.#eventTarget.removeEventListener("keydown", this.#handleKeyDown);

        this.#eventTarget.removeEventListener("keyup", this.#handleKeyUp);

        this.#eventTarget.removeEventListener("blur", this.#handleBlur);

        this.#clearState();
    }

    nextFrame(): InputFrame {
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

    #handleKeyDown = (event: KeyboardEvent): void => {
        if (!this.#isActive) {
            return;
        }

        const action = KEY_BINDINGS[event.code];

        if (action === undefined) {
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

    #handleKeyUp = (event: KeyboardEvent): void => {
        this.#pressedKeys.delete(event.code);
    };

    #handleBlur = (): void => {
        this.#clearState();
    };

    #isActionHeld(action: InputAction): boolean {
        for (const key of this.#pressedKeys) {
            if (KEY_BINDINGS[key] === action) {
                return true;
            }
        }

        return false;
    }

    #clearState(): void {
        this.#pressedKeys.clear();
        this.#pendingActions = [];
    }
}
