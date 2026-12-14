import { GSObj } from "../../lib/dev";

export type GSScope = Record<string, GSObj>;
export class Runtime {
    scope: { global: GSScope } & Record<string, GSScope>;
    constructor() {
        this.scope = {
            global: {}
        };
    }
}
const runtime = new Runtime();
export default runtime;