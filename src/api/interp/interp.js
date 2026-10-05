"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.interp = interp;
const main_beta_js_1 = require("../../main-beta.js");
const module_dev_js_1 = require("../../module_dev.js");
const lookup_js_1 = require("../lookup/lookup.js");
const parser_js_1 = require("../parser/parser.js");
//<T extends keyof NodeMap>(node: NodeMap[T]["node"])
function interp(node) {
    const t = node.type;
    if (t == "Literal")
        return node.val;
    if (t == "Id") {
        if (main_beta_js_1.runtime.has(node.val))
            return main_beta_js_1.runtime.get(node.val);
        return undefined;
    }
    if (t == "MemberExpr") {
        // Evaluate left side (the object)
        const obj = interp(node.val.obj);
        // property node is usually { type: 'Id', val: 'propName' }
        const propName = node.val.prop;
        if (obj == null) {
            console.error("MemberExpression: target is null/undefined", node);
            throw new Error("Cannot access property of null/undefined");
        }
        // normal JS property access
        return obj[propName];
    }
    if (t == "CallExpr") {
        // If callee is a MemberExpression, handle as method/JS-method
        if (node.val.callee.type == "MemberExpression") {
            // evaluate object (target) first
            const targetValue = interp(node.val.callee.object);
            // get property name
            const methodName = node.val.callee.prop && node.val.callee.prop.val;
            const args = node.val.args.map(interp);
            // First try Ghost method (GSMethod lookup)
            const gsMethod = (0, lookup_js_1.findMethod)(targetValue, methodName);
            if (gsMethod) {
                return (0, lookup_js_1.runMethod)(gsMethod, targetValue, ...args);
            }
            // Fallback: JS property on object, call it with correct this
            const maybeFn = targetValue && targetValue[methodName];
            if (typeof maybeFn == "function") {
                return maybeFn.apply(targetValue, args);
            }
            console.error("CallExpression: method not found:", methodName, "on", targetValue, "node:", node);
            throw new Error(`Method '${methodName}' not found on target.`);
        }
        // Otherwise callee is not a member expression (e.g. Identifier or nested CallExpression)
        // Evaluate callee to a value
        const calleeVal = interp(node.val.callee);
        const args = node.val.args.map(interp);
        // If calleeVal is a plain JS function, call it
        if (typeof calleeVal == "function") {
            return calleeVal(...args);
        }
        // If calleeVal looks like a GSFunc (has gsFuncBody), use runFunc
        if (calleeVal && calleeVal.gsFuncBody) {
            return (0, lookup_js_1.runFunc)(calleeVal, ...args);
        }
        // If callee is a name (string) try to resolve from runtime.scope or modules (defensive)
        if (typeof calleeVal == "string") {
            // try to find a GS function by that name
            const fn = (0, lookup_js_1.findFunction)(calleeVal);
            if (fn)
                return (0, lookup_js_1.runFunc)(fn, ...args);
            // try JS global in runtime.scope
            if (main_beta_js_1.runtime.scope && main_beta_js_1.runtime.scope[calleeVal] && typeof main_beta_js_1.runtime.scope[calleeVal] == "function") {
                return main_beta_js_1.runtime.scope[calleeVal](...args);
            }
        }
        console.error("CallExpression: cannot call calleeVal:", calleeVal, "node:", node);
        throw new Error(`Cannot call '${String(calleeVal)}'`);
    }
    if (t == "Dec")
        main_beta_js_1.runtime.set(node.val, undefined);
    if (t == "Assignment") {
        const nm = node.val[0];
        const vl = node.val[1];
        main_beta_js_1.runtime.set(nm, interp(vl));
    }
    if (t == "ArrayExpr")
        return node.val.map(interp);
    if (t == "BlockStm")
        node.val.forEach(interp);
    const __declarationParseParams = (params) => params.map((p) => {
        const parsed = (0, parser_js_1.parseParam)(p);
        return new module_dev_js_1.GSArg({ gsArgName: parsed.name, gsArgVal: parsed.val, gsArgDesire: parsed.desire, gsArgType: parsed.type });
    });
    if (t == "FuncDec" || t == "MethodDec") {
        const { mods, name, params } = node.val[0];
        const bodyNode = node.val[1];
        const body = bodyNode.node.val;
        const ents = {};
        const __args = __declarationParseParams(params);
        const d = mods.includes("desire");
        const e = main_beta_js_1.runtime.scope.entity;
        const __resolveFormalArgs = (args, formal) => {
            formal.forEach((arg, i) => {
                const v = args[i] !== undefined ? args[i] : arg.gsArgVal;
                arg.gsArgVal = v;
            });
        };
        const __setFormalArgs = (formal) => {
            formal.forEach(f => {
                if (main_beta_js_1.runtime.has(f.gsArgName))
                    ents[f.gsArgName] = main_beta_js_1.runtime.scope[f.gsArgName];
                main_beta_js_1.runtime.scope[f.gsArgName] = f.gsArgVal;
            });
        };
        const __runBody = (nodes) => nodes.forEach(n => interp(n));
        const __postExecRemoveFormal = (formal) => {
            formal.forEach(f => {
                if (Object.hasOwn(ents, f.gsArgName))
                    main_beta_js_1.runtime.scope[f.gsArgName] = ents[f.gsArgName];
                else
                    delete main_beta_js_1.runtime.scope[f.gsArgName];
            });
        };
        const __runThroughExec = (formal, body) => {
            __setFormalArgs(formal);
            __runBody(body);
            __postExecRemoveFormal(formal);
        };
        if (t == "FuncDec") {
            const gsf = new module_dev_js_1.GSFunc({
                gsFuncDesire: d,
                gsFuncType: e,
                gsFuncName: name,
                gsFuncArgs: __args,
                gsFuncBody: (...args) => {
                    const formal = [...gsf.gsFuncArgs];
                    __resolveFormalArgs(args, formal);
                    __runThroughExec(formal, body);
                }
            });
            main_beta_js_1.runtime.scope[name] = gsf;
        }
        else {
            const gsm = new module_dev_js_1.GSMethod({
                gsMethodDesire: d,
                gsMethodType: e,
                gsMethodName: name,
                gsMethodAttach: e,
                gsMethodArgs: __args,
                gsMethodBody: (target, ...args) => {
                    const formal = [...gsm.gsMethodArgs];
                    __resolveFormalArgs(args, formal);
                    main_beta_js_1.runtime.scope["target"] = target;
                    __runThroughExec(formal, body);
                    delete main_beta_js_1.runtime.scope["target"];
                }
            });
            main_beta_js_1.runtime.scope[name] = gsm;
        }
        return;
    }
}
