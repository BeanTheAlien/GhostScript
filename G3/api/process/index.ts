import { Module } from "../module";
import parseImport from "../parser/parse-import";
import { Token } from "../tokens";

/**
 * Runs the tokens through a pre-process stage
 * (prepare-to-process).
 * 
 * Since `parser` is just-in-time, preprocess
 * pulls imports and definitions before processing.
 * @param tks The tokens from the tokenizer.
 */
export default async function preprocess(tks: Token[]) {
    let i = 0;
    const out: Token[] = [];
    while(i < tks.length) {
        const tk = tks[i];
        if(tk.id == "id" && tk.val == "import") {
            const imp = parseImport(tks, i);
            Module.inject((await imp.mod).map(x => x.out));
            i = imp.next;
            continue;
        }
        // todo: may be created like 'int foo'
        // and not 'var foo'
        if(tk.id == "id" && ["var", "let", "const"].includes(tk.val) && tks[i+1]?.id == "id") {
            const n = tks[i+1].val;
            if(tks[i+1]?.id == "eqls") {
                const expr = "";
            }
        }
        out.push(tk);
    }
}