import { GSTypMisErr } from "../../error";
import { Module } from "../../module";
import { Token } from "../../tokens";

export default function parseImport(tks: Token[], i: number) {
    i++;
    const tk = tks[i];
    if(tk.id != "str") throw new GSTypMisErr(tk, "string", typeof tk.val);
    return { mod: Module.readModule(tk.val), next: i + 1 };
}