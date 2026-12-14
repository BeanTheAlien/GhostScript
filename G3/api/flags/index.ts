export default function ManageFlags(arg: string[]) {
    return {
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
}