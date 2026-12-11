import { NoFileSpecErr } from "../api/error";

// process args
const [,, ...arg] = process.argv;

const ManageFlags = {
    has(flagName: string, shortHand?: string): boolean {
        return !!arg.find(x => x == flagName) || (shortHand ? this.has(shortHand) : false);
    },
    index(flagName: string) {
        return arg.findIndex(x => x == flagName);
    },
    get(flagName: string, shortHand?: string): string | undefined {
        // don't return a flag
        const ok = this.index(flagName) == -1 ? undefined : (arg[this.index(flagName) + 1].startsWith("-") ? undefined : arg[this.index(flagName + 1)]);
        return ok || (shortHand ? this.get(shortHand) : undefined);
    }
} as const;
export const Flags = {
    file: ManageFlags.get("--file", "-f"),
    safe: ManageFlags.has("--safe", "-S"),
    debug: ManageFlags.has("--debug", "-d"),
    verbose: ManageFlags.has("--verbose", "-vb"),
    vis: ManageFlags.has("--vis", "-vs"),
    visgen: ManageFlags.get("--visgen", "-vsg"),
    clean: ManageFlags.has("--clean", "-C"),
    dirty: ManageFlags.has("--dirty", "-D")
} as const;

// for the sake of readability
function main() {
    if(!Flags.file) throw new NoFileSpecErr();
}
main();