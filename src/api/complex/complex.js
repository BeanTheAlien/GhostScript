"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComplexMethod = exports.ComplexFunc = exports.ComplexObject = exports.ComplexArray = exports.Complex = void 0;
class Complex {
    fields;
    constructor(fields) {
        this.fields = fields;
    }
}
exports.Complex = Complex;
class ComplexArray extends Complex {
}
exports.ComplexArray = ComplexArray;
class ComplexObject extends Complex {
}
exports.ComplexObject = ComplexObject;
class ComplexFunc extends Complex {
}
exports.ComplexFunc = ComplexFunc;
class ComplexMethod extends Complex {
}
exports.ComplexMethod = ComplexMethod;
