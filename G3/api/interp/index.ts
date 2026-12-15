import { GSArg, GSFunc, GSObj, GSVar } from "../../lib/dev";
import { GSAnyType } from "../../lib/ghost/global";
import { Node, ParseID } from "../parser";
import runtime from "../runtime";

export default function interp<T extends ParseID>(node: Node<T>) {
    const type = node.node.type;
    const val = node.node.val;
    if(type == "assign" || type == "declare") {
        const assignment = val as { name: string, val: unknown };
        runtime.gset(assignment.name, GSVar.of({
            name: assignment.name,
            type: [GSAnyType],
            val: assignment.val
        }));
        return;
    }
    if(type == "func-declare") {
        const v = val as { name: string, args: GSArg[], body: Node[] };
        runtime.gset(v.name, GSFunc.of({
            name: v.name,
            args: v.args,
            body: (...arg) => {
                runtime.new(`tmp_local_scope_${v.name}`);
                for(let i = 0; i < v.args.length; i++) {
                    runtime.set(`tmp_local_scope_${v.name}`, v.args[i].name, arg[i]);
                }
                for(let i = 0; i < v.body.length; i++) {
                    // go through the body
                    // and evaluate it
                    interp(v.body[i]);
                }
                runtime.drop(`tmp_local_scope_${v.name}`);
            }
        }));
    }
}