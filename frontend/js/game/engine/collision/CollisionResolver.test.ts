import type { Tetromino } from "../tetromino/Tetromino";
import { CollisionResolver } from "./CollisionResolver";
import { describe, expect, it } from "vitest";
import { Board } from "../board/Board";

describe("canPlace", () => {
    const outsideCases: {
        name: string;
        piece: Tetromino;
    }[] = [
        {
            name: "left",
            piece: { type: "I", x: -1, y: 0, rotation: 0 },
        },
        {
            name: "right",
            piece: { type: "I", x: 7, y: 0, rotation: 0 },
        },
        {
            name: "top",
            piece: { type: "I", x: 3, y: -2, rotation: 0 },
        },
        {
            name: "bottom",
            piece: { type: "I", x: 3, y: 19, rotation: 0 },
        },
    ];

    it.each(outsideCases)(
        "rejects a piece outside the $name boundary",
        ({ piece }) => {
            const resolver = new CollisionResolver();
            const board = new Board(10, 20);

            expect(resolver.canPlace(piece, board)).toBe(false);
        },
    );

    it("allows a piece that is fully inside an empty board", () => {
        const resolver = new CollisionResolver();
        const board = new Board(10, 20);

        const tetromino: Tetromino = {
            type: "I",
            x: 0,
            y: 0,
            rotation: 0,
        };

        expect(resolver.canPlace(tetromino, board)).toBe(true);
    });
});
