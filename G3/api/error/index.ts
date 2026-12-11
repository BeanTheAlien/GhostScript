class __Err extends Error {
    constructor(name: string, message: string) {
        super(message);
        this.name = name;
    }
}
export class NoFileSpecErr extends __Err {
    constructor() {
        super("NoFileSpecifiedError", "No file was specified for execution.");
    }
}
export class NotFoundErr extends __Err {
    constructor(path: string) {
        super("NotFoundError", `No file or directory was found at the path '${path}'.`);
    }
}
export class BadManfErr extends __Err {
    constructor(mod: string) {
        super("BadManifestError", `Bad manifest received for module '${mod}'.`);
    }
}