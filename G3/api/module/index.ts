import { existsSync, readdir, readdirSync, readFileSync, statSync } from "fs";
import { GSObj } from "../../lib/dev";
import { BadManfErr, BadRemErr, NoRecurErr, NotFoundErr, UnsupFmtErr } from "../error";
import path from "path";
import { fileURLToPath } from "url";
import runtime from "../runtime";

export namespace Module {
    export namespace Manifest {
        export type MaybeManifest = Record<string | number, unknown>;
        interface ManifestCore extends MaybeManifest {
            module: string;
            ver?: string;
            ds?: string;
        }
        export interface BundleManifest extends ManifestCore {
            bundle: "*" | string[];
        }
        export interface FileManifest extends ManifestCore {
            files: "*" | string[];
        }
        function isBasicManifest(json: MaybeManifest): json is ManifestCore {
            return "module" in json && typeof json.module == "string";
        }
        /**
         * Returns whether the input JSON is a bundle manifest.
         * @param json The JSON input.
         * @returns Whether the JSON is a bundle manifest.
         */
        export function isBundleManifest(json: MaybeManifest): json is BundleManifest {
            return isBasicManifest(json) && ("bundle" in json && (Array.isArray(json.bundle) || json.bundle == "*"));
        }
        /**
         * Returns whether the input JSON is a file manifest.
         * @param json The JSON input.
         * @returns Whether the JSON is a file manifest.
         */
        export function isFileManifest(json: MaybeManifest): json is FileManifest {
            return isBasicManifest(json) && ("files" in json && (Array.isArray(json.files) || json.files == "*"));
        }
        /**
         * Returns whether the input JSON is a manifest or not.
         * @param json The JSON input.
         * @returns Whether the JSON input is a bundle manifest or a file manifest.
         */
        export function isManifest(json: MaybeManifest): json is BundleManifest | FileManifest {
            return isBundleManifest(json) || isFileManifest(json);
        }
    }
    export const Root = process.cwd();
    export const Lib = "/G3/lib";
    /**
     * The type of a module, based on the import path.
     * 
     * If the type is "remote", the path started with:
     * * http://
     * * https://
     * * ws://
     * * wss://
     * * localhost://
     * 
     * And will be resolved over fetch request.
     * 
     * If the type is "local", the path started with:
     * * local:
     * * file:
     * 
     * And did not match the previous condition.
     * 
     * If the type is "gs", the path is to a GS module,
     * and did not match any of the previous conditions.
     * 
     * If the inferred type is "gs", and there is no GS module
     * present, then a NotFoundError will be thrown.
     */
    export type ModuleType = "remote" | "local" | "gs";
    /**
     * Determines the expected type of the module based on the path inputted.
     * @param modulePath The path to the module (either URL, local module name or GS module name).
     * @returns The expected type of the module.
     */
    export function moduleType(modulePath: string): ModuleType {
        return modulePath.startsWith("http://") ||
            modulePath.startsWith("https://") ||
            modulePath.startsWith("ws://") ||
            modulePath.startsWith("wss://") ||
            modulePath.startsWith("localhost") ?
                "remote" :
            modulePath.startsWith("local:") ||
            modulePath.startsWith("file:") ?
                "local" :
                "gs";
    }
    interface ModuleReadResult {
        src: string;
        out: Record<string, GSObj>;
    }
    function evalModule(src: string, text: string) {
        const module: { exports: Record<string, GSObj> } = {
            exports: {}
        };
        // test for unclean import/export
        // todo: fix this
        // if(text.includes("import") || text.includes("export")) throw new BadRemErr(src);
        // call the script with module.exports exposed
        const fn = new Function("module", text);
        fn(module);
        return [{
            src,
            out: module.exports
        }];
    }
    function isOKFormat(modPath: string) {
        const ext = path.extname(modPath).toLowerCase();
        return ext == ".ts" || ext == ".js" || ext == ".txt";
    }
    function validAndEval(modPath: string, text: string) {
        if(isOKFormat(modPath)) {
            return evalModule(modPath, text);
        } else throw new UnsupFmtErr(path.extname(modPath) || "<UnknownFormat>", "ts, js, txt");
    }
    function resolveModule(root: string, moduleName: string) {
        const clean = moduleName.replace(/^\.+|\.+$/g, "");
        if(!clean) throw new NotFoundErr(moduleName);
        const nest = path.join(root, ...clean.split("."));
        if(existsSync(nest) && statSync(nest).isDirectory()) return nest;
        const flat = path.join(root, clean);
        if(existsSync(flat) && statSync(flat).isDirectory()) return flat;
        throw new NotFoundErr(moduleName);
    }
    async function readDirModule(prefix: "local:" | "", moduleName: string, root: string, visit: Set<string>) {
        const id = `${prefix}${moduleName}`;
        if(visit.has(id)) throw new NoRecurErr(id);
        visit.add(id);
        const dir = resolveModule(root, moduleName);
        const manfPath = path.join(dir, "index.json");
        if(!existsSync(manfPath)) throw new NotFoundErr(id);
        const manf = JSON.parse(readFileSync(manfPath, "utf8")) as Manifest.MaybeManifest;
        if(!Manifest.isManifest(manf)) throw new BadManfErr(id);
        const res: ModuleReadResult[] = [];
        if(Manifest.isFileManifest(manf)) {
            const ls = manf.files == "*" ?
                readdirSync(dir, { withFileTypes: true })
                .filter(x => x.isFile() && isOKFormat(x.name))
                .map(x => x.name)
                : manf.files;
            for(const f of ls) {
                const ff = path.resolve(dir, f);
                if(!existsSync(ff)) throw new NotFoundErr(f);
                res.push(...validAndEval(ff, readFileSync(ff, "utf8")));
            }
        } else if(Manifest.isBundleManifest(manf)) {
            const sub: string[] =
                manf.bundle == "*" ?
                    readdirSync(dir, { withFileTypes: true })
                    .filter(x => x.isDirectory() && existsSync(path.join(dir, x.name, "index.json")))
                    .map(x => x.name.startsWith(`${manf.module}`) ? x.name : `${moduleName}.${x.name}`) :
                    manf.bundle.map(x => x.startsWith(`${manf.module}.`) ? x : `${moduleName}.${x}`);
            for(const s of sub) {
                res.push(...(await readDirModule(prefix, s, root, visit)));
            }
        }
        return res;
    }
    /**
     * Gathers the information for module(s) based on a given module path.
     * 
     * When there is multiple modules or files bundled, the resulting results will have a length exceeding 1.
     * @param modulePath The path to the module (e.g., "ghost").
     * @param visit Already visited modules. Used for internal dev.
     * @returns The resolved module(s).
     * @example Calling an import for Ghost modules.
     * ```typescript
     * import Module from "@beanthealien/ghostscript/module-api";
     * // import "ghost" modules
     * const results = await Module.readModule("ghost");
     * console.log(results);
     * // expected:
     * // [{ src: "ghost.global", out: ... }, { src: "ghost.print", out: ... }, ...]
     * ```
     */
    export async function readModule(modulePath: string, visit = new Set<string>()): Promise<ModuleReadResult[]> {
        const type = moduleType(modulePath);
        if(type == "remote") {
            const url = modulePath.startsWith("localhost") ? `http://${modulePath}` : modulePath;
            // fetch the module
            const res = await fetch(url);
            // if the response is not OK
            // then just throw a NotFoundError
            if(!res.ok) throw new NotFoundErr(modulePath);
            // get the module text
            const text = (await res.text()).trim();
            // is it JSON?
            if(text.startsWith("{")) {
                const json = JSON.parse(text) as Manifest.MaybeManifest;
                // is it a manifest?
                if("module" in json && typeof json.module == "string") {
                    // probably a manifest
                    // is it a manifest?
                    if(!Manifest.isManifest(json)) throw new BadManfErr(json.module);
                    const item = Manifest.isFileManifest(json) ? json.files : json.bundle;
                    // prevent recursive load for STAR
                    // (cannot read remote directory)
                    if(item == "*") throw new NoRecurErr(json.module);
                    const out: ModuleReadResult[] = [];
                    for(const x of item) {
                        const r = (new URL(x, url)).toString();
                        out.push(...(await readModule(r, visit)));
                    }
                    return out;
                } else throw new BadManfErr("<NoModule>");
            } else {
                return validAndEval((new URL(url)).pathname, text);
            }
        } else if(type == "local") {
            if(modulePath.startsWith("file:")) {
                const fp = fileURLToPath(modulePath);
                if(!existsSync(fp)) throw new NotFoundErr(modulePath);
                return validAndEval(fp, readFileSync(fp, "utf8"));
            } else {
                // load local module
                const modName = modulePath.slice("local:".length);
                return readDirModule("local:", modName, Root, visit);
            }
        } else {
            return readDirModule("", modulePath, Lib, visit);
        }
    }
    export function inject(moduleDef: Record<string, GSObj>[]) {
        for(const d of moduleDef) {
            for(const [name, def] of Object.entries(d)) {
                runtime.scope.global[name] = def;
            }
        }
    }
}
