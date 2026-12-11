import { GSType, GSVar, GSMod, GSFunc, GSMethod } from "../../dev";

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
    test: () => true,
    doc: ``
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