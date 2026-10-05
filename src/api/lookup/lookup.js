"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runFunc = runFunc;
exports.findFunction = findFunction;
exports.findMethod = findMethod;
exports.runMethod = runMethod;
const main_beta_1 = require("../../main-beta");
const module_dev_1 = require("../../module_dev");
function runFunc(func, ...args) {
    const { gsFuncDesire, gsFuncType, gsFuncName, gsFuncArgs, gsFuncBody } = func;
    if (gsFuncArgs) {
        for (let i = 0; i < gsFuncArgs.length; i++) {
            const fArg = gsFuncArgs[i];
            const { gsArgName, gsArgVal, gsArgDesire, gsArgType } = fArg;
            const arg = args[i];
            if (arg != undefined) {
                if (gsArgType) {
                    if (!typeCheck(gsArgType, arg)) {
                        if (gsArgDesire) {
                            // need type.parseTo
                        }
                        else
                            throw new Error(`Cannot match type '${typeof arg}' to '${gsArgType.gsTypeName}'`);
                    }
                }
            }
            else if (gsArgVal != undefined)
                args[i] = gsArgVal;
        }
    }
    const res = gsFuncBody(...args);
    if (res != undefined) {
        if (gsFuncType) {
            if (!typeCheck(gsFuncType, res)) {
                if (gsFuncDesire) {
                    // need parse again
                }
                else
                    throw new Error(`Cannot match type '${typeof res}' to '${gsFuncType.gsTypeName}'`);
            }
        }
    }
    return res;
}
function runMethod(mthd, target, ...args) {
    const { gsMethodDesire, gsMethodType, gsMethodAttach, gsMethodName, gsMethodArgs, gsMethodBody } = mthd;
    if (Array.isArray(gsMethodAttach)) {
        if (!gsMethodAttach.some(a => typeCheck(a, target)))
            throw new Error(`Method '${gsMethodName}' cannot be called on target of type '${typeof target}'`);
    }
    else {
        if (!typeCheck(gsMethodAttach, target))
            throw new Error(`Method '${gsMethodName}' cannot be called on target of type '${typeof target}'`);
    }
    if (gsMethodArgs) {
        for (let i = 0; i < gsMethodArgs.length; i++) {
            const mArg = gsMethodArgs[i];
            const { gsArgName, gsArgVal, gsArgDesire, gsArgType } = mArg;
            const arg = args[i];
            if (arg != undefined) {
                if (gsArgType) {
                    if (!typeCheck(gsArgType, arg)) {
                        if (gsArgDesire) {
                            // need type.parseTo
                        }
                        else
                            throw new Error(`Cannot match type '${typeof arg}' to '${gsArgType.gsTypeName}'`);
                    }
                }
            }
            else if (gsArgVal != undefined)
                args[i] = gsArgVal;
        }
    }
    const res = gsMethodBody(target, ...args);
    if (res != undefined) {
        if (gsMethodType) {
            if (!typeCheck(gsMethodType, res)) {
                if (gsMethodDesire) {
                    // need parse again
                }
                else
                    throw new Error(`Cannot match type '${typeof res}' to '${gsMethodType.gsTypeName}'`);
            }
        }
    }
    return res;
}
function typeCheck(type, val) {
    return type.gsTypeTest(val);
}
// --- findFunction now checks runtime.scope (globals injected by reqroot:false) first,
// then modules for functions exported without reqroot. ---------------------
function findFunction(name) {
    // 1) direct global scope (injected by reqroot:false)
    if (main_beta_1.runtime.scope && main_beta_1.runtime.scope[name])
        return main_beta_1.runtime.scope[name];
    // 2) module exports for modules that didn't require root (or for namespaced modules if someone flattened them)
    for (const modName in main_beta_1.runtime.modules) {
        const mod = main_beta_1.runtime.modules[modName];
        if (!mod || !mod.exports)
            continue;
        // if module requested root, skip direct matching unless someone explicitly called without module prefix.
        if (!mod.meta || mod.meta.reqroot == false) {
            if (mod.exports[name])
                return mod.exports[name];
        }
    }
    return null;
}
function findMethod(targetType, name) {
    // resolve if it is in the public scope
    if (main_beta_1.runtime.has(name) && main_beta_1.runtime.get(name) instanceof module_dev_1.GSMethod) {
        const m = main_beta_1.runtime.scope[name];
        if (Array.isArray(m.gsMethodAttach)) {
            if (m.gsMethodAttach.some((t) => typeCheck(t, targetType)))
                return m;
        }
        else if (typeCheck(m.gsMethodAttach, targetType))
            return m;
    }
    for (const modName in main_beta_1.runtime.modules) {
        const mod = main_beta_1.runtime.modules[modName];
        if (!mod.meta.reqroot) {
            for (const key in mod.exports) {
                const m = mod.exports[key];
                if (!(m instanceof module_dev_1.GSMethod))
                    return;
                if (m.gsMethodName == name) {
                    if (Array.isArray(m.gsMethodAttach)) {
                        if (m.gsMethodAttach.some(t => typeCheck(t, targetType)))
                            return m;
                    }
                    else if (typeCheck(m.gsMethodAttach, targetType))
                        return m;
                }
            }
        }
    }
    return null;
}
