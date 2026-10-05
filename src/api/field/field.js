"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const main_beta_1 = require("../../main-beta");
const module_dev_1 = require("../../module_dev");
const complex_1 = require("../complex/complex");
const errors_1 = require("../errors");
const Inst = (v, ctor) => v instanceof ctor || main_beta_1.runtime.get(v) instanceof ctor;
class Field {
    test;
    min;
    max;
    def;
    constructor(test, min, max, def) {
        this.test = test;
        this.min = min;
        this.max = max;
        this.def = def;
    }
}
class TypeField extends Field {
    constructor() {
        super((v) => Inst(v, module_dev_1.GSType), 1, Infinity, null);
    }
}
class ComplexField extends Field {
    constructor() {
        super((v) => Inst(v, complex_1.Complex), 1, 1, null);
    }
}
function getField(tks, i) {
    // since we assume i points to the '<'
    // increment i by one to skip it
    i++;
    const out = [];
    // since we assume there is a field
    // continue searching until we hit a '>'
    while (i < tks.length) {
        const tk = tks[i];
        if (tk.id == "opr" && tk.val == ">")
            return { out, next: i + 1 };
        out.push(tk);
        i++;
    }
    // otherwise, the field does not exist (hit end of file)
    throw new errors_1.UnterminatedError(tks[i], ">");
}
