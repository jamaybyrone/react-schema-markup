import React, { ElementType, FC } from "react";

interface JsonLdProps {
  data: object;
  extra?: Record<string, unknown>;
  ScriptWrap?: ElementType;
}

// Escape characters that could close the <script> element or confuse HTML/JS
// parsers, so a value like "</script><script>" stays inert. JSON.parse reads
// the escapes back to the original characters.
const LINE_SEPARATOR = new RegExp(String.fromCharCode(0x2028), "g");
const PARAGRAPH_SEPARATOR = new RegExp(String.fromCharCode(0x2029), "g");

export const serializeJsonLd = (data: object): string =>
  JSON.stringify(data, null, 2)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(LINE_SEPARATOR, "\\u2028")
    .replace(PARAGRAPH_SEPARATOR, "\\u2029");

const JsonLd: FC<JsonLdProps> = ({ data, extra, ScriptWrap }) => {
  const json = serializeJsonLd(extra ? { ...data, ...extra } : data);

  if (ScriptWrap) {
    // Deprecated escape hatch, kept for backwards compatibility. Wrappers
    // such as next/script inject the tag client-side, so the JSON-LD is NOT
    // in the server-rendered HTML.
    return <ScriptWrap type="application/ld+json">{json}</ScriptWrap>;
  }

  // A plain <script> lands directly in the server HTML in any React SSR setup,
  // React Server Components included. dangerouslySetInnerHTML stops React
  // from HTML-entity-escaping the JSON the way it would for text children.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
};

export default JsonLd;
