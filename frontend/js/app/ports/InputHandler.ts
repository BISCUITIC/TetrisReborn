import { InputFrame } from "../../game/engine/input/InputFrame";

export interface InputHandler {
    nextFrame(): InputFrame;
}
