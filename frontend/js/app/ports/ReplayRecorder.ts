import { InputFrame } from "../../game/engine/input/InputFrame";

export interface ReplayRecorder {
    record(inputFrame: InputFrame): void;
}
