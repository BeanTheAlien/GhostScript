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