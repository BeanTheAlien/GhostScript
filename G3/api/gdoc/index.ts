export type GDocKey<T extends string> = `<GDoc::${T}>`;
/**
 * Special GDK.
 * 
 * When `<GDoc::NoDoc>` is supplied as the GDoc string,
 * then no documentation is shown when hovering over
 * the target.
 * 
 * NoDoc is the default value when creating `GSObj`s.
 */
export type GDocNoDoc = GDocKey<"NoDoc">;
export type GDocKeyID = GDocNoDoc;
export type GDocDocType = GDocKeyID | (string & {});

export type GDocParamTag = "param" | "arg";
export type GDocReturnsTag = "returns" | "return" | "ret";
export type GDocTag = GDocParamTag | GDocReturnsTag;

/**
 * GDOC DEVELOPMENT FORMAT
 */