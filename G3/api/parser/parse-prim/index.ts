import { GSUnexpTkErr } from "../../error";
import { Token } from "../../tokens";
import { Node, ParseID } from "../index";

export default function parsePrim(tks: Token[], i: number): Node<ParseID> {
    const tk = tks[i];
    if(tk.id == "id") return { node: { type: "id", val: tk.val }, next: i +1 };
    if(tk.id == "str" || tk.id == "num") return { node: { type: "literal", val: tk.id == "str" ? tk.val : Number(tk.val) }, next: i + 1 };
    throw new GSUnexpTkErr(tk);
}