import { GSType, GSVar, GSMod, GSFunc, GSMethod } from "../../dev";

// intrinsic, hidden
// auto-attaches to attach
// (in this case, vars)
const GSVarType = new GSType({
    name: "__gsvar",
    test: GSVar.is
});
const GSFuncType = new GSType({
    name: "__gsfunc",
    test: GSFunc.is
});
const GSMethodType = new GSType({
    name: "__gsmethod",
    test: GSMethod.is
});

const GSAnyType = new GSType({
    name: "any",
    test: () => true,
    doc: ``
});
const GSNumType = new GSType({
    name: "num",
    test: (v) => typeof v == "number"
});
const GSIntType = new GSType({
    name: "int",
    test: (v) => GSNumType.test(v) && Number.isInteger(v)
});
const GSFloatType = new GSType({
    name: "float",
    test: (v) => GSNumType.test(v) && !Number.isInteger(v)
});
const GSNullType = new GSType({
    name: "NullType",
    test: (v) => v === null || v === undefined
});
const GSBoolType = new GSType({
    name: "bool",
    test: (v) => v === true || v === false
});
const GSStringType = new GSType({
    name: "string",
    test: (v) => typeof v == "string"
});

const GSConstMod = new GSMod({
    name: "const",
    attach: [GSVarType]
});

const GSNull = new GSVar({
    name: "null",
    type: [GSNullType],
    val: null,
    mod: [GSConstMod],
    desire: false
});
const GSTrue = new GSVar({
    name: "true",
    type: [GSBoolType],
    val: true,
    mod: [GSConstMod],
    desire: false
});
const GSFalse = new GSVar({
    name: "false",
    type: [GSBoolType],
    val: false,
    mod: [GSConstMod],
    desire: false
});