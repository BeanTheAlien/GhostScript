import { GDocDocType, GDocKey, GDocKeyID } from "../api/gdoc";

export interface GSObjDef {
    name: string;
    doc?: GDocDocType;
}
export class GSObj implements GSObjDef {
    name: string;
    doc: GDocDocType;
    constructor(src: GSObjDef) {
        this.name = src.name;
        this.doc = src.doc || "<GDoc::NoDoc>";
    }
}

// === intrinsic properties (avoid rewriting the same props) ===
interface __IntrinsicDesire {
    desire: boolean;
}
interface __IntrinsicVal {
    val: any;
}
interface __IntrinsicType {
    type: GSType[];
}
interface __IntrinsicTypeOnce {
    type: GSType[];
}
interface __IntrinsicAttach {
    attach: GSType[];
}
interface __IntrinsicMods {
    mod: GSMod[];
}
interface __IntrinsicSuper<T> {
    super: T[];
}
interface __IntrinsicProp {
    prop: Record<string, any>;
}
// === end intrinsic properties ===

export interface GSTypeDef extends GSObjDef {
    test(value: unknown): boolean;
}
export class GSType extends GSObj implements GSTypeDef {
    test: GSTypeDef["test"];
    constructor(src: GSTypeDef) {
        super(src);
        this.test = src.test;
    }
    static is(v: unknown) {
        return v instanceof GSType;
    }
}
export interface GSModDef extends GSObjDef, __IntrinsicAttach {}
export class GSMod extends GSObj implements GSModDef {
    attach: GSType[];
    constructor(src: GSModDef) {
        super(src);
        this.attach = src.attach;
    }
    static is(v: unknown) {
        return v instanceof GSMod;
    }
}
export interface GSVarDef extends GSObjDef, __IntrinsicDesire, __IntrinsicType, __IntrinsicVal, __IntrinsicMods {}
export class GSVar extends GSObj implements GSVarDef {
    desire: boolean;
    type: GSType[];
    val: any;
    mod: GSMod[];
    constructor(src: GSVarDef) {
        super(src);
        this.desire = src.desire;
        this.type = src.type;
        this.val = src.val;
        this.mod = src.mod;
    }
    static is(v: unknown) {
        return v instanceof GSVar;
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
}
export interface GSFuncDef extends GSObjDef, __IntrinsicDesire, __IntrinsicTypeOnce {
    args: GSArg[];
    body(...args: this["args"]): any;
}
export class GSFunc extends GSObj implements GSFuncDef {
    args: GSArg[];
    body: (...args: this["args"]) => any;
    desire: boolean;
    type: GSType[];
    constructor(src: GSFuncDef) {
        super(src);
        this.args = src.args;
        this.body = src.body;
        this.desire = src.desire;
        this.type = src.type;
    }
    static is(v: unknown) {
        return v instanceof GSFunc;
    }
}
export interface GSMethodDef extends GSFuncDef, __IntrinsicAttach {}
export class GSMethod extends GSFunc implements GSMethodDef {
    attach: GSType[];
    constructor(src: GSMethodDef) {
        super(src);
        this.attach = src.attach;
    }
    static is(v: unknown) {
        return v instanceof GSMethod;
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
    static is(v: unknown) {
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
    static is(v: unknown) {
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