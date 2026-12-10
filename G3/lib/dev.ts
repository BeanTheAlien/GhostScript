interface GSObjDef {
    name: string;
}
class GSObj implements GSObjDef {
    name: string;
    constructor(src: GSObjDef) {
        this.name = src.name;
    }
}
interface GSTypeDef extends GSObjDef {
    test(value: unknown): boolean;
}
class GSType extends GSObj implements GSTypeDef {
    test: GSTypeDef["test"];
    constructor(src: GSTypeDef) {
        super(src);
        this.test = src.test;
    }
}
interface GSModDef extends GSObjDef {
    attach: GSType[];
}
class GSMod extends GSObj implements GSModDef {
    attach: GSType[];
    constructor(src: GSModDef) {
        super(src);
        this.attach = src.attach;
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
    type: GSType;
}
// === end intrinsic properties ===
interface GSVarDef extends GSObjDef, __IntrinsicDesire, __IntrinsicType, __IntrinsicVal {}
class GSVar extends GSObj implements GSVarDef {
    desire: boolean;
    type: GSType;
    val: any;
    constructor(src: GSVarDef) {
        super(src);
        this.desire = src.desire;
        this.type = src.type;
        this.val = src.val;
    }
}
interface GSArgDef extends GSVarDef {}
class GSArg extends GSVar {}