export type TokenID = "num" | "id" | "str" | "opr" | "eqls" | "com" | "dot" | "semi" | "colon" | "lpr" | "rpr" | "lbk" | "rbk" | "lbr" | "rbr" | "not" | "dol" | "qmk" | "at" | "unk";
export interface Token {
    id: TokenID;
    val: string;
    ln: number;
    col: number;
}
export default async function tokenize(script: string) {
    const tks: Token[] = [];
    let i = 0;
    let ln = 1;
    let col = 0;
    while(i < script.length) {
        let c = script[i];
        // whitespace
        if(c == "\n") {
            i++;
            ln++;
            col = 0;
            continue;
        }
        if(/\s/.test(c)) {
            i++;
            col++;
            continue;
        }
        // line comments
        if(c == "/" && script[i+1] == "/") {
            while(i < script.length && script[i] != "\n") {
                i++;
            }
            i++;
            ln++;
            col = 0;
            continue;
        }
        // block comments
        if(c == "/" && script[i+1] == "*") {
            i += 2;
            col += 2;
            while(i < script.length && !(script[i] == "*" && script[i+1] == "/")) {
                if(script[i] == "\n") {
                    ln++;
                    col = 0;
                } else col++;
                i++;
            }
            i += 2;
            col += 2;
            continue;
        }
        // numbers
        if(/\d/.test(c)) {
            const sl = ln;
            const sc = col;
            let v = "";
            while(i < script.length && /\d|\./.test(script[i])) {
                v += script[i];
                col++;
                i++;
            }
            tks.push({ id: "num", val: v, ln: sl, col: sc });
            continue;
        }
        if(c == "-" && (!tks[i-1] || ["opr", "lpr"].includes(tks[i-1].id))) {
            const sl = ln;
            const sc = col;
            let v = "-";
            i++;
            while(i < script.length && /\d|\./.test(script[i])) {
                v += script[i];
                col++;
                i++;
            }
            tks.push({ id: "num", val: v, ln: sl, col: sc });
            continue;
        }
        // identifiers
        if(/[a-zA-Z_]/.test(c)) {
            let v = "";
            const sl = ln;
            const sc = col;
            while(i < script.length && /[a-zA-Z0-9_]/.test(script[i])) {
                v += script[i];
                col++;
            }
            tks.push({ id: "id", val: v, ln: sl, col: sc });
        }
        // strings
        if(c == "\"" || c == "'" || c == "`") {
            const q = c;
            let v = "";
            const sl = ln;
            const sc = col;
            i++;
            col++;
            while(i < script.length && script[i] != q) {
                if(script[i] == "\n") {
                    ln++;
                    col = 0;
                } else col++;
                v += script[i];
                i++;
            }
            i++;
            col++;
            tks.push({ id: "str", val: v, ln: sl, col: sc });
        }
        const twoChar = script.slice(i, i + 2);
        if(["==", "$=", ":=", "!=", ">=", "<=", "&&", "||", "=>"].includes(twoChar)) {
            const sl = ln;
            const sc = col;
            col += 2;
            i += 2;
            tks.push({ id: "opr", val: twoChar, ln: sl, col: sc });
            continue;
        }
        const threeChar = script.slice(i, i + 3);
        if(["===", "$==", ":==", ":=:", "!=="].includes(threeChar)) {
            const sl = ln;
            const sc = col;
            col += 3;
            i += 3;
            tks.push({ id: "opr", val: threeChar, ln: sl, col: sc });
            continue;
        }
        if("+-*/%<>^".includes(c)) {
            const sl = ln;
            const sc = col;
            col++;
            i++;
            tks.push({ id: "opr", val: c, ln: sl, col: sc });
            continue;
        }
        if(",.()[]{}!?$@".includes(c)) {
            const sl = ln;
            const sc = col;
            col++;
            i++;
            tks.push({ id: c == "," ? "com" :
                c == "." ? "dot" :
                c == "(" ? "lpr" :
                c == ")" ? "rpr" :
                c == "[" ? "lbk" :
                c == "]" ? "rbk" :
                c == "{" ? "lbr" :
                c == "}" ? "rbr" :
                c == "!" ? "not" :
                c == "?" ? "qmk" :
                c == "$" ? "dol" :
                c == "@" ? "at" :
                "unk", val: c, ln: sl, col: sc });
            continue;
        }
        const sl = ln;
        const sc = col;
        col++;
        i++;
        tks.push({ id: "unk", val: c, ln: sl, col: sc });
    }
    return tks;
}