import { readFileSync } from "fs";
import { NoFileSpecErr } from "../api/error";
import ManageFlags from "../api/flags";
import tokenize from "../api/tokens";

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
    dirty: MF.has("--dirty", "-D")
} as const;

// for the sake of readability
async function main() {
    if(!Flags.file) throw new NoFileSpecErr();
    const script = readFileSync(Flags.file, "utf8");
    const token = await tokenize(script);
}
main();