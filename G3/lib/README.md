# Module Contrib
When contributing a module, you should include a new directory with the module name (e.g., 'ghost').

In the directory, include a manifest file called **index.json**.

To include the current module version, specify the **ver** property (in MAJOR.MINOR.REVISION format). If ver is omitted, the default is `1.0.0`.

To keep old module versions around, include a **legacy** folder. Each sub-folder of legacy must be a module that maps itself to a version number.

When GhostScript receives an import directive (no version), it will import the active module. Otherwise, when a version is specified (see Import Directive > Signatures > Import Module Version), it will automatically find the matching import within legacy (if the version specified is not 'latest' or the working version), and throw a NoModuleError if not found.

If the module is a bundle (other modules appear inside of it), you should include a **bundle** property (imports all sub-modules when importing just that module; e.g., an example module 'hello' bundles modules 'hello.foo' and 'hello.bar', importing 'hello' imports 'hello.foo' and 'hello.bar').

To bundle *all* sub-modules, use the ALL operator (`*`).

Otherwise, include a **files** property. This specifies the files included as part of the module.

To export *all* files, use the ALL operator (`*`).

To include a description on the module, specify the **ds** property. When hovering over the module (if ds is specified), there will be a tooltip with the description.

The manifest should follow the GhostScript Module Manifest Schema:
```json
{
    "module": "<string>",
    "ver": "<string>?",
    "ds": "<string>?",
    "bundle": "<\"*\" | string[]>?",
    "files": "<\"*\" | string[]>?"
}
```

To include schema-aware validation, include "$schema": "https://raw.githubusercontent.com/BeanTheAlien/GhostScript/main/G3/schemas/manifest.schema.json" in your index.json file.

If neither bundle or files are included, or both bundle and files are included, the processor will throw an BadManifestError.