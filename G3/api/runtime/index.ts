import { GSObj } from "../../lib/dev";

export type GSScope = Record<string, GSObj>;
export class Runtime {
    scope: { global: GSScope } & Record<string, GSScope>;
    constructor() {
        this.scope = {
            global: {}
        };
    }
    new(scope: string) {
        this.scope[scope] = {};
    }
    drop(scope: string) {
        delete this.scope[scope];
    }
    set(scope: string, key: string, value: GSObj) {
        this.scope[scope][key] = value;
    }
    gset(key: string, value: GSObj) {
        this.set("global", key, value);
    }
    get(scope: string, key: string) {
        return this.scope[scope][key];
    }
    gget(key: string) {
        return this.get("global", key);
    }
}
const runtime = new Runtime();
export default runtime;