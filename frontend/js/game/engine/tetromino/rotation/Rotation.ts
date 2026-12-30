import type { TetrominoRotation } from "../Tetromino";

export type RotationDirection = "cw" | "ccw";

export function getNextRotation(
    current: TetrominoRotation,
    direction: RotationDirection,
): TetrominoRotation {
    const delta = direction === "cw" ? 1 : 3;

    return ((current + delta) % 4) as TetrominoRotation;
}
