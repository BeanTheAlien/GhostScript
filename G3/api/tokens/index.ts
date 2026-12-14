export type TokenID = "num" | "id" | "str" | "opr" | "eqls" | "com" | "dot" | "semi" | "colon" | "lpr" | "rpr" | "lbk" | "rbk" | "lbr" | "rbr" | "not" | "unk";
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
        if(c == "/" && script[i+1] == "/") {
            while(i < script.length && script[i] != "\n") {
                i++;
            }
            i++;
            ln++;
            col = 0;
            continue;
        }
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
    }
}