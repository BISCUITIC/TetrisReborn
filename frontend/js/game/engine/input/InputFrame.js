export const InputAction = Object.freeze({
    MOVE_LEFT: "moveLeft",
    MOVE_RIGHT: "moveRight",
    SOFT_DROP: "softDrop",
    ROTATE_CW: "rotateCW",
});

const VALID_ACTIONS = new Set(Object.values(InputAction));

const HELD_ACTIONS = [
    InputAction.MOVE_LEFT,
    InputAction.MOVE_RIGHT,
    InputAction.SOFT_DROP,
];

export default class InputFrame {
    constructor({ pressed = [], held = {} } = {}) {
        if (!Array.isArray(pressed)) {
            throw new TypeError("InputFrame.pressed must be an array");
        }

        for (const action of pressed) {
            if (!VALID_ACTIONS.has(action)) {
                throw new Error(`Unknown input action: ${action}`);
            }
        }

        if (held === null || typeof held !== "object" || Array.isArray(held)) {
            throw new TypeError("InputFrame.held must be an object");
        }

        for (const action of Object.keys(held)) {
            if (!HELD_ACTIONS.includes(action)) {
                throw new Error(`Action cannot be held: ${action}`);
            }
        }

        this.pressed = Object.freeze([...pressed]);

        const heldState = {};

        for (const action of HELD_ACTIONS) {
            const value = held[action] ?? false;

            if (typeof value !== "boolean") {
                throw new TypeError(
                    `InputFrame.held.${action} must be boolean`,
                );
            }

            heldState[action] = value;
        }

        this.held = Object.freeze(heldState);

        Object.freeze(this);
    }

    static empty() {
        return new InputFrame();
    }

    toJSON() {
        return {
            pressed: [...this.pressed],
            held: { ...this.held },
        };
    }
}
