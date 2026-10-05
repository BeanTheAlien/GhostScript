"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.prompt = exports.println = exports.print = exports.ghostmodule = void 0;
const module_dev_1 = require("../../module_dev");
const internal_1 = require("./internal");
const types_1 = require("./types");
const readline = __importStar(require("readline"));
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const ghostmodule = internal_1.internal.createModuleDeclaration("print", "Printing functions.", "1.0.0", "BeanTheAlien", "ghost", false, "printing");
exports.ghostmodule = ghostmodule;
const __msgArg = new module_dev_1.GSArg({
    gsArgDesire: false,
    gsArgName: "message",
    gsArgType: types_1.gsAny,
    gsArgVal: ""
});
const __printingFuncFactory = (name, body) => new module_dev_1.GSFunc({
    gsFuncDesire: false,
    gsFuncType: types_1.gsVoid,
    gsFuncName: name,
    gsFuncArgs: [__msgArg],
    gsFuncBody: body
});
const print = __printingFuncFactory("print", (...msg) => process.stdout.write(internal_1.internal.convertUnsafeArrayToString(msg)));
exports.print = print;
const println = __printingFuncFactory("println", (...msg) => console.log(internal_1.internal.convertUnsafeArrayToString(msg)));
exports.println = println;
const prompt = new module_dev_1.GSFunc({
    gsFuncDesire: false,
    gsFuncType: types_1.gsString,
    gsFuncName: "prompt",
    gsFuncArgs: [new module_dev_1.GSArg({
            gsArgDesire: false,
            gsArgName: "question",
            gsArgType: types_1.gsAny,
            gsArgVal: ""
        })],
    gsFuncBody: async (q) => await new Promise(r => rl.question(q, r))
});
exports.prompt = prompt;
