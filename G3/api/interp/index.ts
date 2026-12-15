import { GSObj, GSVar } from "../../lib/dev";
import { GSAnyType } from "../../lib/ghost/global";
import { Node, ParseID } from "../parser";
import runtime from "../runtime";

export default function interp<T extends ParseID>(node: Node<T>) {
    const type = node.node.type;
    const val = node.node.val;
    if(type == "assign" || type == "declare") {
        const assignment = val as { name: string; val: unknown };
        runtime.scope.global[assignment.name] = GSVar.of({
            name: assignment.name,
            type: [GSAnyType],
            val: assignment.val
        });
    }
}