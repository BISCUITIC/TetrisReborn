import type { Tetromino, TetrominoType, TetrominoRotation } from "./Tetromino";
import type { CellOffset } from "./TetrominoShapeTable";
import type { Vector2 } from "../geometry/Vector2";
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

export function getSpawnPosition(
    type: TetrominoType,
    boardWidth: number,
): Vector2 {
    const offsets = getShapeOffsets(type, 0);

    const minX = Math.min(...offsets.map((offset) => offset.x));
    const maxX = Math.max(...offsets.map((offset) => offset.x));

    const pieceWidth = maxX - minX + 1;

    return {
        x: Math.floor((boardWidth - pieceWidth) / 2) - minX,
        y: 0,
    };
}
