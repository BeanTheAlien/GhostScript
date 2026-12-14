import { Token } from "../tokens";

interface Node<T extends ParseID, V = any> {
    node: { type: T, val: V };
    next: number;
}
type ParseID = "literal" | "assign" | "call" | "prop-get" | "prop-set" | "declare" | "func-declare" | "method-delcare" | "prop-access";

export default async function parser(tks: Token[]) {
    let i = 0;
    while(i < tks.length) {
        //
    }
}