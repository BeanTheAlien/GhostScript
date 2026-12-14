import { Module } from "../module";
import { Token } from "../tokens";
import parseImport from "./parse-import";

export interface ParseIDTypeMap {
    literal: unknown;
    id: string;
    assign: unknown;
    call: { call: Node, args: NodeBody[] };
    "prop-get": { obj: Node, prop: string };
    "prop-set": { obj: Node, prop: string, val: unknown };
    declare: unknown;
    "func-declare": unknown;
    "method-declare": unknown;
    "prop-access": unknown;
}
export interface Node<T extends ParseID = ParseID, V = ParseIDTypeMap[T & keyof ParseIDTypeMap]> {
    node: { type: T, val: V };
    next: number;
}
export interface NodeBody<T extends ParseID = ParseID, V = ParseIDTypeMap[T & keyof ParseIDTypeMap]> {
    type: T;
    val: V;
}
export type ParseID = "literal" | "id" | "assign" | "call" | "prop-get" | "prop-set" | "declare" | "func-declare" | "method-delcare" | "prop-access";

export default async function parser(tks: Token[]) {
    //
}