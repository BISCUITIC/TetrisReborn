export interface GameSnapshot {
    readonly board: readonly (readonly number[])[];
    readonly score: number;
}
