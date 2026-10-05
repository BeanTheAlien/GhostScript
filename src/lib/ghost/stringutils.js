"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toTitle = exports.toLower = exports.toUpper = void 0;
const module_dev_1 = require("../../module_dev");
const types_1 = require("./types");
const toUpper = new module_dev_1.GSMethod({
    gsMethodAttach: types_1.gsString,
    gsMethodArgs: [],
    gsMethodBody: (tg) => tg.toUpperCase(),
    gsMethodDesire: false,
    gsMethodName: "toUpper",
    gsMethodType: types_1.gsString
});
exports.toUpper = toUpper;
const toLower = new module_dev_1.GSMethod({
    gsMethodAttach: types_1.gsString,
    gsMethodArgs: [],
    gsMethodBody: (tg) => tg.toLowerCase(),
    gsMethodDesire: false,
    gsMethodName: "toLower",
    gsMethodType: types_1.gsString
});
exports.toLower = toLower;
const toTitle = new module_dev_1.GSMethod({
    gsMethodAttach: types_1.gsString,
    gsMethodArgs: [],
    gsMethodBody: (tg) => tg.replace(/\w\S*/g, (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()),
    gsMethodDesire: false,
    gsMethodName: "toTitle",
    gsMethodType: types_1.gsString
});
exports.toTitle = toTitle;
