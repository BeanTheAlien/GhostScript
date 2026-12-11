import { GSArg, GSFunc } from "../../dev";
import { GSAnyType, GSNullType } from "../global";

const PrintArg = new GSArg({
    name: "arg",
    desire: false,
    type: [GSAnyType],
    val: null,
    mod: [],
    spread: true
});
export const print = new GSFunc({
    name: "print",
    desire: false,
    type: [GSNullType],
    body: (...arg) => process.stdout.write(arg.join(",")),
    args: [PrintArg]
});
export const println = new GSFunc({
    name: "println",
    desire: false,
    type: [GSNullType],
    body: (...arg) => console.log(...arg),
    args: [PrintArg]
});