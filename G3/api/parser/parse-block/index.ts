import { Node, NodeBody } from "..";
import { GSUntermErr } from "../../error";
import { Token } from "../../tokens";
import parseExpr from "../parse-expr";

export default function parseBlock(body: Token[]) {
    const out: NodeBody[] = [];
    const bod: Token[] = [];
    let i = 0;
    let depth = 0;
    i++;
    while(i < body.length) {
        const tk = body[i];
        if(tk.id == "lbr") depth++;
        if(tk.id == "rbr") depth--;
        if(depth == 0) break;
        bod.push(tk);
        i++;
    }
    i++;
    if(depth > 0) throw new GSUntermErr(body[i-1], "block statement", "}");
    i = 0;
    while(i < bod.length) {
        const expr = parseExpr(bod, i);
        out.push(expr.node);
        i = expr.next;
    }
    return { node: { type: "block", val: out }, next: i };
}