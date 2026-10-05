"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const module_dev_1 = require("../../module_dev");
const internal_1 = require("./internal");
const types_1 = require("./types");
const castToString = new module_dev_1.GSMethod({
    gsMethodArgs: [],
    gsMethodAttach: types_1.gsAny,
    gsMethodBody: (tg) => internal_1.internal.convertToString(tg),
    gsMethodDesire: false,
    gsMethodName: "toString",
    gsMethodType: types_1.gsString
});
