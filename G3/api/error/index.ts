import { Token } from "../tokens";

class __Err extends Error {
    constructor(name: string, message: string) {
        super(message);
        this.name = name;
    }
}
export class NoFileSpecErr extends __Err {
    constructor() {
        super("NoFileSpecifiedError", "No file was specified for execution.");
    }
}
export class NotFoundErr extends __Err {
    constructor(path: string) {
        super("NotFoundError", `No file or directory was found at the path '${path}'.`);
    }
}
export class BadManfErr extends __Err {
    constructor(mod: string) {
        super("BadManifestError", `Bad manifest received for module '${mod}'.`);
    }
}
export class NoRecurErr extends __Err {
    constructor(mod: string) {
        super("NoRecursionError", `Cannot recurse module '${mod}' files/bundle because it was remote-loaded.`);
    }
}
export class UnsupFmtErr extends __Err {
    constructor(fmt: string, exp: string) {
        super("UnsupportedFormatError", `Format '${fmt}' is not supported; expected ${exp}.`);
    }
}
export class BadRemErr extends __Err {
    constructor(rmt: string) {
        super("BadRemoteError", `Remote scripts cannot contain import/export. Found import/export in '${rmt}'.`);
    }
}

// --- GS errors ---
class GSErr extends __Err {
    constructor(tk: Token, name: string, message: string) {
        super(name, `${message} (at ln ${tk.ln}, col ${tk.col})`);
    }
}
/**
 * Thrown when the input type does not match the expected type.
 * 
 * Does not mean that the value is not assignable.
 * 
 * For not assignable, see {@link GSNotAsgnErr | NotAssignableError}.
 */
export class GSTypMisErr extends GSErr {
    constructor(t: Token, expType: string, inType: string) {
        super(t, "TypeMismatchError", `Expected type '${expType}' does not match received type '${inType}'.`);
    }
}
/**
 * Thrown when the input val is not assignable to the expected type (e.g., float arg receives int).
 * 
 * Does not mean types differ.
 * 
 * For type differ, see {@link GSTypMisErr | TypeMismatchError}.
 */
export class GSNotAsgnErr extends GSErr {
    constructor(t: Token, expTyp: string, inVal: string) {
        super(t, "NotAssignableError", `Value '${inVal}' cannot be assigned to type '${expTyp}'.`);
    }
}
export class GSUnexpTermErr extends GSErr {
    constructor(t: Token, type: string) {
        super(t, "UnexpectedTerminationError", `Unexpected termination of '${type}'.`);
    }
}
export class GSUnexpTkErr extends GSErr {
    constructor(t: Token) {
        super(t, "UnexpectedTokenError", `Unexpected token with value '${t.val}'.`);
    }
}
export class GSUntermErr extends GSErr {
    constructor(t: Token, type: string, close: string) {
        super(t, "UnterminatedExpressionError", `Expression of type '${type}' never terminated; requires '${close}'.`);
    }
}