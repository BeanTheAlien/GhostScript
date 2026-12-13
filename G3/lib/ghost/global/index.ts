import { GSTypMisErr } from "../../../api/error";
import { GSType, GSVar, GSMod, GSFunc, GSMethod, GSClass, GSArg } from "../../dev";

// intrinsic, hidden
// auto-attaches to attach
// (in this case, vars)
export const GSVarType = new GSType<GSVar>({
    name: "__gsvar",
    test: GSVar.is
});
export const GSFuncType = new GSType<GSFunc>({
    name: "__gsfunc",
    test: GSFunc.is
});
export const GSMethodType = new GSType<GSMethod>({
    name: "__gsmethod",
    test: GSMethod.is
});

export const GSAnyType = new GSType<unknown>({
    name: "any",
    test: (_v): _v is unknown => true
});
export const GSEntityType = new GSType<{}>({
    name: "entity",
    test: (v): v is {} => !GSNullType.test(v)
});
export const GSNumType = new GSType<number>({
    name: "num",
    test: (v): v is number => typeof v == "number"
});
export const GSIntType = new GSType<number>({
    name: "int",
    test: (v): v is number => GSNumType.test(v) && Number.isInteger(v)
});
export const GSFloatType = new GSType<number>({
    name: "float",
    test: (v): v is number => GSNumType.test(v) && !Number.isInteger(v)
});
export const GSNullType = new GSType<null | undefined>({
    name: "NullType",
    test: (v): v is null | undefined => v === null || v === undefined
});
export const GSBoolType = new GSType<boolean>({
    name: "bool",
    test: (v): v is boolean => v === true || v === false
});
export const GSStringType = new GSType<string>({
    name: "string",
    test: (v): v is string => typeof v == "string"
});
export const GSArrayType = new GSType<unknown[]>({
    name: "array",
    test: (v): v is unknown[] => Array.isArray(v)
});
export const GSObjectType = new GSType<object>({
    name: "object",
    test: (v): v is object => typeof v == "object" && !GSNullType.test(v)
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
    prop: {
        toUpper: new GSMethod({
            name: "toUpper",
            args: [],
            attach: [GSStringType],
            desire: false,
            type: [GSStringType],
            body: (target) => {
                if(!GSStringType.test(target.val)) {
                    throw new GSTypMisErr("string", typeof target.val);
                }
                return target.val.toUpperCase();
            }
        }),
        toLower: new GSMethod({
            name: "toLower",
            args: [],
            attach: [GSStringType],
            desire: false,
            type: [GSStringType],
            body: (target) => {
                if (!GSStringType.test(target.val)) {
                    throw new GSTypMisErr("string", typeof target.val);
                }
                return target.val.toLowerCase();
            }
        })
    }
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