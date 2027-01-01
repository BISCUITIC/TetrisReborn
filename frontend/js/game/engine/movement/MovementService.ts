import type { CollisionResolver } from "../collision/CollisionResolver";
import type { Tetromino } from "../tetromino/Tetromino";
import type { GameBoard } from "../board/GameBoard";
import type { Vector2 } from "../geometry/Vector2";

import type { RotationDirection } from "../tetromino/rotation/Rotation";
import { getNextRotation } from "../tetromino/rotation/Rotation";
import { getRotationKicks } from "../tetromino/rotation/RotationKick";

export class MovementService {
    readonly #collisionResolver: CollisionResolver;

    constructor(collisionResolver: CollisionResolver) {
        this.#collisionResolver = collisionResolver;
    }

    tryMove(
        tetromino: Tetromino,
        offset: Vector2,
        board: GameBoard,
    ): Tetromino | null {
        const movedTetromino: Tetromino = {
            ...tetromino,
            x: tetromino.x + offset.x,
            y: tetromino.y + offset.y,
        };

        if (!this.#collisionResolver.canPlace(movedTetromino, board)) {
            return null;
        }

        return movedTetromino;
    }

    tryRotate(
        tetromino: Tetromino,
        direction: RotationDirection,
        board: GameBoard,
    ): Tetromino | null {
        const nextRotation = getNextRotation(tetromino.rotation, direction);
        const kicks = getRotationKicks(
            tetromino.type,
            tetromino.rotation,
            nextRotation,
        );

        for (const kick of kicks) {
            const rotatedTetromino: Tetromino = {
                ...tetromino,
                x: tetromino.x + kick.x,
                y: tetromino.y + kick.y,
                rotation: nextRotation,
            };

            if (this.#collisionResolver.canPlace(rotatedTetromino, board)) {
                return rotatedTetromino;
            }
        }

        return null;
    }
}
