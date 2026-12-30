import type { Tetromino, TetrominoType, TetrominoRotation } from "./Tetromino";
import type { Vector2 } from "../geometry/Vector2";
import type { CellOffset } from "./TetrominoShapeTable";
import { SRS_SHAPES } from "./TetrominoShapeTable";

export type BoardPosition = Vector2;

export function getShapeOffsets(
    type: TetrominoType,
    rotation: TetrominoRotation,
): readonly CellOffset[] {
    return SRS_SHAPES[type][rotation];
}

export function getOccupiedBoardCells(
    piece: Tetromino,
): readonly BoardPosition[] {
    return getShapeOffsets(piece.type, piece.rotation).map((offset) => ({
        x: piece.x + offset.x,
        y: piece.y + offset.y,
    }));
}
