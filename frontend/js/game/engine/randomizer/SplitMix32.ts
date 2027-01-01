export interface SplitMix32Result {
    readonly value: number;
    readonly nextState: number;
}

const STATE_INCREMENT = 0x9e3779b9;
const MIX_MULTIPLIER_1 = 0x21f0aaad;
const MIX_MULTIPLIER_2 = 0x735a2d97;

const UINT32_MAX = 0xffffffff;

/**
 * Generates the next uint32 value using SplitMix32.
 *
 * The input is the current internal state.
 * The result contains the generated value and updated state.
 */
export function nextSplitMix32(state: number): SplitMix32Result {
    if (!Number.isInteger(state) || state < 0 || state > UINT32_MAX) {
        throw new RangeError("State must be an unsigned 32-bit integer.");
    }

    const nextState = (state + STATE_INCREMENT) >>> 0;

    let value = nextState;

    value = Math.imul(value ^ (value >>> 16), MIX_MULTIPLIER_1);
    value = Math.imul(value ^ (value >>> 15), MIX_MULTIPLIER_2);
    value ^= value >>> 15;

    return {
        value: value >>> 0,
        nextState,
    };
}
