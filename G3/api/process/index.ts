import { Token } from "../tokens";

/**
 * Runs the tokens through a pre-process stage
 * (prepare-to-process).
 * 
 * Since `process()` is just-in-time, preprocess
 * pulls imports and definitions before processing.
 * @param tks The tokens from the tokenizer.
 */
export function preprocess(tks: Token[]) {
    //
}

export function process() {}