import { Node, NodeBody } from "..";
import { GSUntermErr } from "../../error";
import { Token } from "../../tokens";
import parseExpr from "../parse-expr";

export default function parseArgs(tks: Token[], i: number) {
    const args: NodeBody[] = [];
    while(i < tks.length && tks[i].id != "rpr") {
        const expr = parseExpr(tks, i);
        args.push(expr.node);
        i = expr.next;
        if(tks[i]?.id == "com") i++;
    }
    if(tks[i]?.id != "rpr") throw new GSUntermErr(tks[i] || tks[i-1], "argument list", ")");
    return { args, next: i + 1 };
}