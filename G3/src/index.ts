import { readFileSync } from "fs";
import { NoFileSpecErr } from "../api/error";
import ManageFlags from "../api/flags";
import tokenize from "../api/tokens";
import preprocess from "../api/process";
import parser from "../api/parser";
import interp from "../api/interp";

// process args
const [,, ...arg] = process.argv;

// create a flag manager with the args
const MF = ManageFlags(arg);
export const Flags = {
    file: MF.get("--file", "-f"),
    safe: MF.has("--safe", "-S"),
    debug: MF.has("--debug", "-d"),
    verbose: MF.has("--verbose", "-vb"),
    vis: MF.has("--vis", "-vs"),
    visgen: MF.get("--visgen", "-vsg"),
    clean: MF.has("--clean", "-C"),
    dirty: MF.has("--dirty", "-D"),
    watch: MF.has("--watch", "-W")
} as const;

// for the sake of readability
async function main() {
    if(!Flags.file) throw new NoFileSpecErr();
    // read the script
    const script = readFileSync(Flags.file, "utf8");
    // pass into the tokenizer
    const token = await tokenize(script);
    // pre-process the tokens
    // to gather important symbols
    const pre = await preprocess(token);
    // now pass into the parser
    // to finish gathering nodes
    const parse = await parser(pre);
    // then finally pass into
    // the interpreter
    for(let i = 0; i < parse.length; i++) interp(parse[i]);
}
main();