import type { Tetromino } from "./Tetromino";
import type { Vector2 } from "../geometry/Vector2";
import { getShapeOffsets } from "./TetrominoGeometry";

export type BoardPosition = Vector2;

export function getOccupiedBoardCells(piece: Tetromino): BoardPosition[] {
    return getShapeOffsets(piece.type, piece.rotation).map((offset) => ({
        x: piece.x + offset.x,
        y: piece.y + offset.y,
    }));
}
