import { GSType, GSVar, GSMod } from "../../dev";

const GSConstMod = new GSMod({
    name: "const"
});

const GSAnyType = new GSType({
    name: "any",
    test: () => true
});

const GSNullType = new GSType({
    name: "NullType",
    test: (v) => v === null || v === undefined
});
const GSNull = new GSVar({
    name: "null",
    type: GSNullType,
    val: null,
    mod: [GSConstMod]
});