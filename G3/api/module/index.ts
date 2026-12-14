import { readFileSync } from "fs";
import { GSObj } from "../../lib/dev";
import { BadManfErr, BadRemErr, NoRecurErr, NotFoundErr, UnsupFmtErr } from "../error";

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
        return modulePath.startsWith("http") ||
            modulePath.startsWith("ws") ||
            modulePath.startsWith("localhost") ?
                "remote" :
            modulePath.startsWith("local") ||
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
    function isOKFormat(path: string) {
        return path.endsWith("ts") || path.endsWith("js") || path.endsWith("txt");
    }
    function validAndEval(path: string, text: string) {
        if(isOKFormat(path)) {
            return evalModule(path, text);
        } else throw new UnsupFmtErr("<UnknownFormat>", "ts, js, txt");
    }
    export async function readModule(modulePath: string): Promise<ModuleReadResult[]> {
        const type = moduleType(modulePath);
        if(type == "remote") {
            // fetch the module
            const res = await fetch(modulePath);
            // if the response is not OK
            // then just throw a NotFoundError
            if(!res.ok) throw new NotFoundErr(modulePath);
            // get the module text
            const text = await res.text();
            // is it JSON?
            if(text.startsWith("{")) {
                const json = JSON.parse(text) as Manifest.MaybeManifest;
                // is it a manifest?
                if("module" in json && typeof json.module == "string") {
                    // probably a manifest
                    // is it a manifest?
                    if(!Manifest.isManifest(json)) throw new BadManfErr(json.module);
                    // prevent recursive load for STAR
                    // (cannot read remote directory)
                    if((Manifest.isFileManifest(json) && json.files == "*") || (Manifest.isBundleManifest(json) && json.bundle == "*")) throw new NoRecurErr(json.module);
                    // todo: fix this
                    const out: ModuleReadResult[] = [];
                    for(const x of (Manifest.isFileManifest(json) ? json.files : json.bundle) as string[]) {
                        out.push({
                            src: modulePath + x,
                            out: Object.assign({}, ...(await readModule(modulePath + x)).map(x => x.out))
                        });
                    }
                    return out;
                } else throw new BadManfErr("<NoModule>");
            } else {
                return validAndEval(modulePath, text);
            }
        } else if(type == "local") {
            if(modulePath.startsWith("file")) {
                return validAndEval(modulePath, readFileSync(modulePath, "utf8"));
            } else {
                // discover module
                // starting from root
                // try to match 'modulePath'
            }
        }
    }
}
