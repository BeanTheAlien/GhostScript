"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.internal = void 0;
const module_dev_1 = require("../../module_dev");
const types_1 = require("./types");
const internal = {
    convertToString: (v) => v === null ? "null" : v === undefined ? "undefined" : typeof v == "string" ? v : JSON.stringify(v),
    convertUnsafeArrayToString: (v) => v.map(internal.convertToString).join(""),
    createModuleDeclaration: (name, desc, ver, author, root, reqroot, defroot, deps) => {
        return { name, desc, version: ver, author, root, reqroot, defroot, deps };
    },
    convertToArray: (v) => Array.isArray(v) ? v : (v != undefined ? [v] : []),
    factory: {
        __cleanOpts: (opts) => {
            return { name: opts.name };
        },
        __cleanTypedOpts: (opts) => {
            return { ...internal.factory.__cleanOpts(opts), type: opts.type ?? types_1.gsAny, des: opts.des ?? false };
        },
        __cleanAtcOpts: (opts) => {
            return { atc: opts.atc ?? types_1.gsAny };
        },
        __cleanFuncOpts: (opts) => {
            return { arg: internal.convertToArray(opts.arg), body: opts.body, ...internal.factory.__cleanTypedOpts(opts) };
        },
        __cleanMthOpts: (opts) => {
            return { ...internal.factory.__cleanAtcOpts(opts), ...internal.factory.__cleanFuncOpts(opts) };
        },
        __cleanVarOpts: (opts) => {
            return { mod: internal.convertToArray(opts.mod), val: opts.val, ...internal.factory.__cleanTypedOpts(opts) };
        },
        __cleanModOpts: (opts) => {
            return { ...internal.factory.__cleanAtcOpts(opts), ...internal.factory.__cleanOpts(opts), get: () => { }, set: () => { } };
        },
        createFunc: (opts) => {
            const o = internal.factory.__cleanFuncOpts(opts);
            return new module_dev_1.GSFunc({
                gsFuncName: o.name,
                gsFuncArgs: o.arg,
                gsFuncType: o.type,
                gsFuncDesire: o.des,
                gsFuncBody: o.body
            });
        },
        createMthd: (opts) => {
            const o = internal.factory.__cleanMthOpts(opts);
            return new module_dev_1.GSMethod({
                gsMethodName: o.name,
                gsMethodArgs: o.arg,
                gsMethodType: o.type,
                gsMethodDesire: o.des,
                gsMethodAttach: o.atc,
                gsMethodBody: o.body
            });
        },
        createVar: (opts) => {
            const o = internal.factory.__cleanVarOpts(opts);
            return new module_dev_1.GSVar({
                gsVarDesire: o.des,
                gsVarMods: o.mod,
                gsVarName: o.name,
                gsVarType: o.type,
                gsVarVal: o.val
            });
        },
        createMod: (opts) => {
            const o = internal.factory.__cleanModOpts(opts);
            return new module_dev_1.GSMod({
                gsModAttach: o.atc,
                gsModGet: o.get,
                gsModName: o.name,
                gsModSet: o.set
            });
        }
    }
};
exports.internal = internal;
