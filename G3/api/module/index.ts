export namespace Module {
    /**
     * The type of a module, based on the import path.
     * 
     * If the type is "remote", the path started with:
     * * http
     * * https
     * * ws
     * * localhost
     * 
     * And will be resolved over fetch request.
     * 
     * If the type is "local", the path started with "local:",
     * and did not match the previous condition.
     * 
     * If the type is "gs", the path is to a GS module,
     * and did not match any of the previous conditions.
     * 
     * If the inferred type is "gs", and there is no GS module
     * present, then a NotFoundError will be thrown.
     */
    export type ModuleType = "remote" | "local" | "gs";
    export function moduleType(modulePath: string): ModuleType {
        return modulePath.startsWith("http") ||
            modulePath.startsWith("ws") ||
            modulePath.startsWith("localhost") ?
                "remote" :
            modulePath.startsWith("local") ?
                "local" :
                "gs";
    }
}
