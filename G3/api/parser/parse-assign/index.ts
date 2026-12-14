import { Token } from "../../tokens";
import parseExpr from "../parse-expr";

export default function parseAssign(tks: Token[], i: number) {
    const name = tks[i].val;
    const val = parseExpr(tks, i+2);
    return { node: {
        type: "assign",
        val: { name, val: val.node.val }
    }, next: val.next };
}