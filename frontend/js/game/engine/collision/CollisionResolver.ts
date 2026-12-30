import type { GameBoard } from "../board/GameBoard";
import type { Tetromino } from "../tetromino/Tetromino";
import { getOccupiedBoardCells } from "../tetromino/TetrominoGeometry";

export class CollisionResolver {
    canPlace(tetromino: Tetromino, board: GameBoard): boolean {
        for (const cell of getOccupiedBoardCells(tetromino)) {
            if (!board.isInside(cell.x, cell.y)) {
                return false;
            }

            if (board.getCell(cell.x, cell.y) !== null) {
                return false;
            }
        }

        return true;
    }
}
