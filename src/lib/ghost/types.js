"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GSUnionType = exports.gsAny = exports.gsMethod = exports.gsFunc = exports.gsArray = exports.gsBool = exports.gsString = exports.gsFloat = exports.gsInt = exports.gsNum = exports.gsEntity = exports.gsVoid = void 0;
const module_dev_1 = require("../../module_dev");
const gsVoid = new module_dev_1.GSType({
    gsTypeName: "void",
    gsTypeTest: (v) => v === null || v === undefined
});
exports.gsVoid = gsVoid;
const gsEntity = new module_dev_1.GSType({
    gsTypeName: "entity",
    gsTypeTest: (v) => !gsVoid.gsTypeTest(v)
});
exports.gsEntity = gsEntity;
const gsNum = new module_dev_1.GSType({
    gsTypeName: "num",
    gsTypeTest: (v) => typeof v == "number"
});
exports.gsNum = gsNum;
const gsInt = new module_dev_1.GSType({
    gsTypeName: "int",
    gsTypeTest: (v) => gsNum.gsTypeTest(v) && Number.isInteger(v)
});
exports.gsInt = gsInt;
const gsFloat = new module_dev_1.GSType({
    gsTypeName: "float",
    gsTypeTest: (v) => gsNum.gsTypeTest(v) && !Number.isInteger(v)
});
exports.gsFloat = gsFloat;
const gsString = new module_dev_1.GSType({
    gsTypeName: "string",
    gsTypeTest: (v) => typeof v == "string"
});
exports.gsString = gsString;
const gsBool = new module_dev_1.GSType({
    gsTypeName: "bool",
    gsTypeTest: (v) => typeof v == "boolean"
});
exports.gsBool = gsBool;
const gsArray = new module_dev_1.GSType({
    gsTypeName: "array",
    gsTypeTest: (v) => Array.isArray(v)
});
exports.gsArray = gsArray;
const gsFunc = new module_dev_1.GSType({
    gsTypeName: "func",
    gsTypeTest: (v) => typeof v == "function" || v instanceof module_dev_1.GSFunc
});
exports.gsFunc = gsFunc;
const gsMethod = new module_dev_1.GSType({
    gsTypeName: "method",
    gsTypeTest: (v) => typeof v == "function" || v instanceof module_dev_1.GSMethod
});
exports.gsMethod = gsMethod;
const gsAny = new module_dev_1.GSType({
    gsTypeName: "any",
    gsTypeTest: () => true
});
exports.gsAny = gsAny;
class GSUnionType extends module_dev_1.GSType {
    type1;
    type2;
    constructor(type1, type2, unionName) {
        super({
            gsTypeName: unionName,
            gsTypeTest: (v) => type1.gsTypeTest(type1) || type2.gsTypeTest(type2),
        });
        this.type1 = type1;
        this.type2 = type2;
    }
}
exports.GSUnionType = GSUnionType;
