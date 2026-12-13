import { GSTypMisErr } from "../../../api/error";
import { GSType, GSVar, GSMod, GSFunc, GSMethod, GSClass } from "../../dev";

// intrinsic, hidden
// auto-attaches to attach
// (in this case, vars)
export const GSVarType = new GSType({
    name: "__gsvar",
    test: GSVar.is
});
export const GSFuncType = new GSType({
    name: "__gsfunc",
    test: GSFunc.is
});
export const GSMethodType = new GSType({
    name: "__gsmethod",
    test: GSMethod.is
});

export const GSAnyType = new GSType({
    name: "any",
    test: () => true
});
export const GSEntityType = new GSType({
    name: "entity",
    test: (v) => !GSNullType.test(v)
});
export const GSNumType = new GSType({
    name: "num",
    test: (v) => typeof v == "number"
});
export const GSIntType = new GSType({
    name: "int",
    test: (v) => GSNumType.test(v) && Number.isInteger(v)
});
export const GSFloatType = new GSType({
    name: "float",
    test: (v) => GSNumType.test(v) && !Number.isInteger(v)
});
export const GSNullType = new GSType({
    name: "NullType",
    test: (v) => v === null || v === undefined
});
export const GSBoolType = new GSType({
    name: "bool",
    test: (v) => v === true || v === false
});
export const GSStringType = new GSType({
    name: "string",
    test: (v) => typeof v == "string"
});
export const GSArrayType = new GSType({
    name: "array",
    test: Array.isArray
});
export const GSObjectType = new GSType({
    name: "object",
    test: (v) => typeof v == "object"
});

export const GSConstMod = new GSMod({
    name: "const",
    attach: [GSVarType]
});

export const GSNull = new GSVar({
    name: "null",
    type: [GSNullType],
    val: null,
    mod: [GSConstMod],
    desire: false
});
export const GSTrue = new GSVar({
    name: "true",
    type: [GSBoolType],
    val: true,
    mod: [GSConstMod],
    desire: false
});
export const GSFalse = new GSVar({
    name: "false",
    type: [GSBoolType],
    val: false,
    mod: [GSConstMod],
    desire: false
});

export const GSEntityClass: GSClass = new GSClass({
    name: "Entity",
    builder: (...arg) => {
        if(GSNullType.test(arg[0])) throw new GSTypMisErr("!NullType", "NullType");
        return arg[0];
    },
    debuilder: () => {},
    fnbuilder: (...arg) => GSEntityClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSNumClass: GSClass = new GSClass({
    name: "Num",
    builder: (...arg) => Number(arg[0]),
    debuilder: () => {},
    fnbuilder: (...arg) => GSNumClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSIntClass: GSClass = new GSClass({
    name: "Int",
    builder: (...arg) => Math.floor(Number(arg[0])),
    debuilder: () => {},
    fnbuilder: (...arg) => GSIntClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSFloatClass: GSClass = new GSClass({
    name: "Float",
    builder: GSNumClass.builder,
    debuilder: () => {},
    fnbuilder: GSNumClass.fnbuilder,
    super: [],
    prop: {}
});
export const GSStringClass: GSClass = new GSClass({
    name: "String",
    builder: (...arg) => JSON.stringify(arg[0]),
    debuilder: () => {},
    fnbuilder: (...arg) => GSStringClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSBoolClass: GSClass = new GSClass({
    name: "Bool",
    builder: (...arg) => !!(arg[0]),
    debuilder: () => {},
    fnbuilder: (...arg) => GSBoolClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSArrayClass: GSClass = new GSClass({
    name: "Array",
    builder: (...arg) => [...arg],
    debuilder: () => {},
    fnbuilder: (...arg) => GSArrayClass.builder(...arg),
    super: [],
    prop: {}
});
export const GSObjectClass: GSClass = new GSClass({
    name: "Object",
    builder: (...arg) => ({ ...arg }),
    debuilder: () => {},
    fnbuilder: (...arg) => GSObjectClass.builder(...arg),
    super: [],
    prop: {}
});

const KillFunc = (name: string, code: number) => new GSFunc({
    name,
    args: [],
    body: () => process.exit(code),
    desire: false,
    type: [GSNullType]
});
export const GSKillFunc = KillFunc("kill", 0);
export const GSEKillFunc = KillFunc("errkill", 1);