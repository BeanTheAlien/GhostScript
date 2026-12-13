import { GDocDocType, GDocKey, GDocKeyID } from "../api/gdoc";

export interface GSObjDef {
    /**
     * The internal name of the object.
     */
    name: string;
    /**
     * Documentation to include on this object.
     * 
     * Refer to the GSDoc API for details.
     */
    doc?: GDocDocType;
}
export class GSObj implements GSObjDef {
    name: string;
    doc: GDocDocType;
    constructor(src: GSObjDef) {
        this.name = src.name;
        this.doc = src.doc || "<GDoc::NoDoc>";
    }
    static is(v: unknown): v is GSObj {
        return v instanceof GSObj;
    }
    /**
     * Returns whether this object and another
     * object are equal, either in the form of
     * being the exact same object, or containing
     * the same declared name.
     * @param other Another GSObj.
     * @returns Whether they are equal.
     */
    eqls(other: GSObj) {
        return this === other || this.name == other.name;
    }
}

// === intrinsic properties (avoid rewriting the same props) ===
interface __IntrinsicDesire {
    /**
     * Whether the value should be desired (softly type-enforced).
     */
    desire: boolean;
}
interface __IntrinsicVal {
    /**
     * The value of this object. It is unknown until narrowed by a GSType test.
     */
    val: unknown;
}
interface __IntrinsicType {
    /**
     * The types of the value of this object.
     */
    type: GSType[];
}
interface __IntrinsicTypeOnce {
    /**
     * The type of the value of this object.
     */
    type: GSType[];
}
interface __IntrinsicAttach {
    /**
     * What types this object should attach to (exposed sources).
     */
    attach: GSType[];
}
interface __IntrinsicMods {
    /**
     * Modifiers to be applied to this object.
     */
    mod: GSMod[];
}
interface __IntrinsicSuper<T> {
    /**
     * The super types of this object.
     */
    super: T[];
}
interface __IntrinsicProp {
    // all properties should map
    // to a GhostScript Object
    /**
     * The properties apart of this object.
     * 
     * Every property should map to a GhostScript object.
     * 
     * When properties are retrieved, they are automatically deconstructed.
     * Properties set are automatically reconstructed.
     */
    prop: Record<string, GSObj>;
}
// === end intrinsic properties ===

export interface GSTypeDef<T = unknown> extends GSObjDef {
    /**
     * Tests whether a value is an instance of this type.
     * 
     * A successful test narrows the value to the type parameter `T`.
     * @param value The value received.
     * @example Example type check.
     * ```
     * // --- index.ts ---
     * // in local module 'foo'
     * // (assume module is properly defined)
     * import { GSType } from "@beanthealien/ghostscript";
     * export const foo = new GSType({
     *     name: "FooType",
     *     test: (v) => typeof v == "string" && v == "foo"
     * });
     * console.log(foo.test("foo")); // true
     * console.log(foo.test("hello")); // false
     * 
     * // --- Foo.gst ---
     * import "local:foo"; // import local foo module
     * // (use 'local:' to specify to only check locally)
     * // (see Import Directive > Pathing)
     * println("foo" is FooType); // true
     * println("hello" is FooType); // false
     * println("foo".is(FooType)); // true
     * println("hello".is(FooType)); // false
     * ```
     */
    test(value: unknown): value is T;
}
export class GSType<T = unknown> extends GSObj implements GSTypeDef<T> {
    test: GSTypeDef<T>["test"];
    constructor(src: GSTypeDef<T>) {
        super(src);
        this.test = src.test;
    }
    static is(v: unknown): v is GSType<unknown> {
        return v instanceof GSType;
    }
    static of<T = unknown>(src: { name: string } & Partial<GSTypeDef<T>>): GSType<T> {
        return new GSType<T>({
            name: src.name,
            doc: src.doc,
            test: src.test || ((_value): _value is T => false)
        });
    }
}
export interface GSModDef extends GSObjDef, __IntrinsicAttach {}
export class GSMod extends GSObj implements GSModDef {
    attach: GSType[];
    constructor(src: GSModDef) {
        super(src);
        this.attach = src.attach;
    }
    static is(v: unknown): v is GSMod {
        return v instanceof GSMod;
    }
    static of(src: { name: string } & Partial<GSModDef>) {
        return new GSMod({
            name: src.name,
            doc: src.doc,
            attach: src.attach || []
        });
    }
}
export interface GSVarDef extends GSObjDef, __IntrinsicDesire, __IntrinsicType, __IntrinsicVal, __IntrinsicMods {}
export class GSVar extends GSObj implements GSVarDef {
    desire: boolean;
    type: GSType[];
    val: unknown;
    mod: GSMod[];
    constructor(src: GSVarDef) {
        super(src);
        this.desire = src.desire;
        this.type = src.type;
        this.val = src.val;
        this.mod = src.mod;
    }
    static is(v: unknown): v is GSVar {
        return v instanceof GSVar;
    }
    static of(src: { name: string, type: GSType[] } & Partial<GSVarDef>) {
        return new GSVar({
            name: src.name,
            doc: src.doc,
            type: src.type,
            desire: src.desire || false,
            val: src.val || null,
            mod: src.mod || []
        });
    }
}
export interface GSArgDef extends GSVarDef {
    spread: boolean;
}
export class GSArg extends GSVar implements GSArgDef {
    spread: boolean;
    constructor(src: GSArgDef) {
        super(src);
        this.spread = src.spread;
    }
    static of(src: { name: string, type: GSType[] } & Partial<GSArgDef>) {
        return new GSArg({
            name: src.name,
            doc: src.doc,
            type: src.type,
            desire: src.desire || false,
            val: src.val || null,
            mod: src.mod || [],
            spread: src.spread || false
        });
    }
}
/**
 * Defines a function.
 */
export interface GSFuncDef extends GSObjDef, __IntrinsicDesire, __IntrinsicTypeOnce {
    args: GSArg[];
    body(...args: this["args"]): unknown;
}
/**
 * The actual instance for a function.
 *
 * Contains properties representing it, which will be transposed into GS properties.
 */
export class GSFunc extends GSObj implements GSFuncDef {
    args: GSArg[];
    body: (...args: this["args"]) => unknown;
    desire: boolean;
    type: GSType[];
    constructor(src: GSFuncDef) {
        super(src);
        this.args = src.args;
        this.body = src.body;
        this.desire = src.desire;
        this.type = src.type;
    }
    static is(v: unknown): v is GSFunc {
        return v instanceof GSFunc;
    }
    static of(src: { name: string } & Partial<GSFuncDef>) {
        return new GSFunc({
            name: src.name,
            doc: src.doc,
            type: src.type || [],
            desire: src.desire || false,
            args: src.args || [],
            body: src.body || (() => null)
        });
    }
}
/**
 * Defines a method.
 */
export interface GSMethodDef extends GSFuncDef, __IntrinsicAttach {
    body(target: GSArg, ...args: this["args"]): unknown;
}
/**
 * The actual instance for a method.
 *
 * Contains properties representing it, which will be transposed into GS properties.
 *
 * When defined as a property to a class, it attaches to the classes type,
 * as well as any types specified by attach (recommended to specfiy lower-class type).
 *
 * Contains an intrinsic 'target' argument in its body,
 * which represents the GS object, passed as an argument,
 * of the object this method was called on.
 */
export class GSMethod extends GSFunc implements GSMethodDef {
    attach: GSType[];
    constructor(src: GSMethodDef) {
        super(src);
        this.attach = src.attach;
    }
    static is(v: unknown): v is GSMethod {
        return v instanceof GSMethod;
    }
    static of(src: { name: string } & Partial<GSMethodDef>) {
        return new GSMethod({
            name: src.name,
            doc: src.doc,
            type: src.type || [],
            desire: src.desire || false,
            args: src.args || [],
            body: src.body || (() => null),
            attach: src.attach || []
        });
    }
}
export interface GSIfcDef extends GSObjDef, __IntrinsicSuper<GSIfc>, __IntrinsicProp {}
export class GSIfc extends GSObj implements GSIfcDef {
    prop: Record<string, any>;
    super: GSIfc[];
    constructor(src: GSIfcDef) {
        super(src);
        this.prop = src.prop;
        this.super = src.super;
    }
}
export interface GSClassDef extends GSObjDef, __IntrinsicSuper<GSClass>, __IntrinsicProp {
    builder(...args: any[]): any;
    debuilder(): void;
    fnbuilder(...args: any[]): any;
}
export class GSClass extends GSObj implements GSClassDef {
    prop: Record<string, any>;
    super: GSClass[];
    builder: (...args: any) => any;
    debuilder: () => void;
    fnbuilder: (...args: any) => any;
    constructor(src: GSClassDef) {
        super(src);
        this.super = src.super;
        this.prop = src.prop;
        this.builder = src.builder;
        this.debuilder = src.debuilder;
        this.fnbuilder = src.fnbuilder;
    }
    static is(v: unknown): v is GSClass {
        return v instanceof GSClass;
    }
}
export interface GSPropDef extends GSObjDef, __IntrinsicAttach, __IntrinsicDesire, __IntrinsicType {
    get(): any;
    set(value: any): void;
}
export class GSProp extends GSObj implements GSPropDef {
    get: () => any;
    set: (v: any) => any;
    attach: GSType[];
    desire: boolean;
    type: GSType[];
    constructor(src: GSPropDef) {
        super(src);
        this.get = src.get;
        this.set = src.set;
        this.attach = src.attach;
        this.desire = src.desire;
        this.type = src.type;
    }
    static is(v: unknown): v is GSProp {
        return v instanceof GSProp;
    }
}
export interface GSDirDef extends GSObjDef {
    tag: string;
}
export class GSDir extends GSObj implements GSDirDef {
    tag: string;
    constructor(src: GSDirDef) {
        super(src);
        this.tag = src.tag;
    }
}
export interface GSCDirDef extends GSDirDef {
    take(...args: any[]): any;
}
export class GSCDir extends GSDir implements GSCDirDef {
    take: (...args: any[]) => any;
    constructor(src: GSCDirDef) {
        super(src);
        this.take = src.take;
    }
}
export interface GSRMDirDef extends GSDirDef {
    restrict(...args: any[]): any;
}
export class GSRMDir extends GSDir implements GSRMDirDef {
    restrict: (...args: any[]) => any;
    constructor(src: GSRMDirDef) {
        super(src);
        this.restrict = src.restrict;
    }
}
export interface GSCPDirDef extends GSDirDef {
    then(...args: any[]): void;
}
export class GSCPDir extends GSDir implements GSCPDirDef {
    then: (...args: any[]) => any;
    constructor(src: GSCPDirDef) {
        super(src);
        this.then = src.then;
    }
}
export interface GSTDirDef extends GSDirDef {
    then(...args: any[]): any;
}
export class GSTDir extends GSDir implements GSTDirDef {
    then: (...args: any[]) => any;
    constructor(src: GSTDirDef) {
        super(src);
        this.then = src.then;
    }
}
export interface GSLiteralDef extends GSObjDef, __IntrinsicVal {}
export class GSLiteral extends GSObj implements GSLiteralDef {
    val: any;
    constructor(src: GSLiteralDef) {
        super(src);
        this.val = src.val;
    }
}