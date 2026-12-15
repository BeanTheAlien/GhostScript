import { Flags } from "../../src";
import interp from "../interp";
import { Module } from "../module";
import { Node } from "../parser";
import parseExpr from "../parser/parse-expr";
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
            if(Flags.watch) console.log(`[gs-preprocess] Found import statement. (ln ${tk.ln}, col ${tk.col})`);
            const imp = parseImport(tks, i);
            Module.inject((await imp.mod).map(x => x.out));
            i = imp.next;
            continue;
        }
        // todo: may be created like 'int foo'
        // and not 'var foo'
        if(tk.id == "id" && ["var", "let", "const"].includes(tk.val) && tks[i+1]?.id == "id") {
            if(Flags.watch) console.log(`[gs-preprocess]`);
            const n = tks[i+1].val;
            if(tks[i+1]?.id == "eqls") {
                const expr = parseExpr(tks, i+2);
                interp({ node: { type: "assign", val: { name: n, val: expr.node.val } }, next: expr.next });
                i = expr.next;
                continue;
            }
            interp({ node: { type: "declare", val: { name: n, val: null } }, next: i+2 });
            i += 2;
            continue;
        }
        out.push(tk);
    }
    return out;
}