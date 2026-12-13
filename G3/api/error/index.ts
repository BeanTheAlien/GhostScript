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

// --- GS errors ---
/**
 * Thrown when the input type does not match the expected type.
 * 
 * Does not mean that the value is not assignable.
 * 
 * For not assignable, see {@link GSNotAsgnErr | NotAssignableError}.
 */
export class GSTypMisErr extends __Err {
    constructor(expType: string, inType: string) {
        super("TypeMismatchError", `Expected type '${expType}' does not match received type '${inType}'.`);
    }
}
/**
 * Thrown when the input val is not assignable to the expected type (e.g., float arg receives int).
 * 
 * Does not mean types differ.
 * 
 * For type differ, see {@link GSTypMisErr | TypeMismatchError}.
 */
export class GSNotAsgnErr extends __Err {
    constructor(expTyp: string, inVal: string) {
        super("NotAssignableError", `Value '${inVal}' cannot be assigned to type '${expTyp}'.`);
    }
}