import { GameSnapshot } from "../../game/engine/core/GameSnapshot";

export interface GameRenderer {
    render(snapshot: GameSnapshot): void;
}
