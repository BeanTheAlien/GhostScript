# Module Contrib
When contributing a module, you should include a new directory with the module name (e.g., 'ghost').

In the directory, include a manifest file called **index.json**.

If the module is a bundle (other modules appear inside of it), you should include a **bundle** property (imports all sub-modules when importing just that module; e.g., if I have a module 'hello' that bundles 'foo' and 'bar', importing 'hello' imports 'foo' and 'bar').

To bundle *all* sub-modules, use the ALL operator (`*`).

Otherwise, include a **files** property. This specifies the files included as part of the module.

To export *all* files, use the ALL operator (`*`).

To include a description on the module, specify the **ds** property. When hovering over the module (if ds is specified), there will be a tooltip with the description.

The manifest should follow the GhostScript Module Manifest Schema:
```json
{
    "module": "<string>",
    "ds": "<string>?",
    "bundle": "<\"*\" | string[]>?",
    "files": "<\"*\" | string[]>?"
}
```

If neither bundle or files are included, or both bundle and files are included, the processor will throw an BadManifestError.