export const InputAction = {
    MOVE_LEFT: "moveLeft",
    MOVE_RIGHT: "moveRight",
    SOFT_DROP: "softDrop",
    ROTATE_CW: "rotateCW",
} as const;

export type InputAction =
    | typeof InputAction.MOVE_LEFT
    | typeof InputAction.MOVE_RIGHT
    | typeof InputAction.SOFT_DROP
    | typeof InputAction.ROTATE_CW;

export type HeldAction =
    | typeof InputAction.MOVE_LEFT
    | typeof InputAction.MOVE_RIGHT
    | typeof InputAction.SOFT_DROP;

interface InputFrameConfig {
    pressed?: readonly InputAction[];
    held?: Partial<Record<HeldAction, boolean>>;
}

export class InputFrame {
    readonly pressed: readonly InputAction[];
    readonly held: Readonly<Record<HeldAction, boolean>>;

    constructor({ pressed = [], held = {} }: InputFrameConfig = {}) {
        this.pressed = [...pressed] as const;

        this.held = {
            moveLeft: held.moveLeft ?? false,
            moveRight: held.moveRight ?? false,
            softDrop: held.softDrop ?? false,
        } as const;

        Object.freeze(this);
    }

    static empty(): InputFrame {
        return new InputFrame();
    }

    toJSON() {
        return {
            pressed: [...this.pressed],
            held: { ...this.held },
        };
    }
}
