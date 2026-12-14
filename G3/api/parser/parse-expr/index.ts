import { Token } from "../../tokens";
import parseArgs from "../parse-args";
import parsePrim from "../parse-prim";

export default function parseExpr(tks: Token[], i: number) {
    let { node, next } = parsePrim(tks, i);
    while(tks[next] && (tks[next].id == "dot" || tks[next].id == "lpr")) {
        const tk = tks[next];
        if(tk.id == "dot") {
            const prp = tks[next+1];
            node = {
                type: "prop-get",
                val: { obj: node, prop: prp.val }
            };
            next += 2;
        } else if(tk.id == "lpr") {
            const args = parseArgs(tks, i);
            node = {
                type: "call",
                val: { call: node, args: args.args }
            };
            next = args.next;
        }
    }
    return { node, next };
}