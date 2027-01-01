import { describe, expect, it } from "vitest";

import type { Tetromino, TetrominoType, TetrominoRotation } from "./Tetromino";

import { getShapeOffsets, getOccupiedBoardCells } from "./TetrominoGeometry";

const tetrominoTypes: TetrominoType[] = ["I", "O", "T", "S", "Z", "J", "L"];

const rotations: TetrominoRotation[] = [0, 1, 2, 3];

const shapeCases = tetrominoTypes.flatMap((type) =>
    rotations.map((rotation) => ({ type, rotation })),
);

describe("getOccupiedBoardCells", () => {
    it("converts local shape offsets into board coordinates", () => {
        const piece: Tetromino = {
            type: "T",
            x: 3,
            y: 4,
            rotation: 0,
        };

        const cells = getOccupiedBoardCells(piece);

        expect(cells).toEqual([
            { x: 4, y: 4 },
            { x: 3, y: 5 },
            { x: 4, y: 5 },
            { x: 5, y: 5 },
        ]);
    });
});

describe("getShapeOffsets", () => {
    it.each(shapeCases)(
        "$type in rotation $rotation has four unique cells",
        ({ type, rotation }) => {
            const offsets = getShapeOffsets(type, rotation);

            expect(offsets).toHaveLength(4);

            const uniqueOffsets = new Set(
                offsets.map(({ x, y }) => `${x},${y}`),
            );

            expect(uniqueOffsets.size).toBe(4);
        },
    );
});
