import { GSArg, GSFunc } from "../../dev";
import { GSAnyType, GSNullType } from "../global";

export const print = new GSFunc({
    name: "print",
    desire: false,
    type: [GSNullType],
    body: (...arg) => process.stdout.write(arg.join(",")),
    args: [new GSArg({
        name: "arg",
        desire: false,
        type: [GSAnyType],
        val: null,
        mod: [],
        spread: true
    })]
})