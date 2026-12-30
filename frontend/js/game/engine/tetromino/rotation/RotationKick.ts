import type { TetrominoRotation, TetrominoType } from "../Tetromino";
import type { KickKey, RotationKickOffset } from "./TetrominoKickTable";
import { JLSTZ_KICKS, I_KICKS, O_KICKS } from "./TetrominoKickTable";

export function getRotationKicks(
    type: TetrominoType,
    from: TetrominoRotation,
    to: TetrominoRotation,
): readonly RotationKickOffset[] {
    const key = `${from}->${to}` as KickKey;

    if (type === "O") {
        return O_KICKS[key];
    }

    if (type === "I") {
        return I_KICKS[key];
    }

    return JLSTZ_KICKS[key];
}
