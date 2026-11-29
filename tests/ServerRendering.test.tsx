/**
 * @jest-environment node
 */
import fs from "fs";
import path from "path";
import React from "react";
import { renderToString } from "react-dom/server";

import JsonLd from "../src/JsonLd";
import RichBreadCrumbs from "../src/RichBreadCrumbs";
import RichOrganization from "../src/RichOrganization";
import RichPhotos from "../src/RichPhotos";

const extractJsonLd = (html: string) => {
  const match = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
  );
  expect(match).not.toBeNull();
  return JSON.parse(match![1]);
};

describe("server rendering", () => {
  it("has no window/document in the node test environment", () => {
    expect(typeof window).toBe("undefined");
  });

  it("emits a real JSON-LD script tag for JsonLd", () => {
    const html = renderToString(<JsonLd data={{ "@type": "Thing", name: "A" }} />);
    expect(extractJsonLd(html)).toEqual({ "@type": "Thing", name: "A" });
  });

  it("does not HTML-escape quotes and keeps hostile strings inert", () => {
    const name = `Rock "n" roll </script><script>alert(1)</script> & co`;
    const html = renderToString(<JsonLd data={{ name }} />);
    expect(html).not.toContain("&quot;");
    expect(html).not.toContain("</script><script>");
    expect(extractJsonLd(html)).toEqual({ name });
  });

  it("renders breadcrumbs from a url on the server", () => {
    const html = renderToString(
      <RichBreadCrumbs url="https://example.com/en/tattoo-studios/stockport" />
    );
    expect(extractJsonLd(html).itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tattoo Studios",
        item: "https://example.com/en/tattoo-studios",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Stockport",
        item: "https://example.com/en/tattoo-studios/stockport",
      },
    ]);
  });

  it("renders photos on the server without inventing license or creator", () => {
    const html = renderToString(
      <RichPhotos
        photo={{ contentUrl: "https://cdn.example.com/a.jpg", creditText: "X" }}
      />
    );
    const jsonLd = extractJsonLd(html);
    expect(jsonLd).not.toHaveProperty("license");
    expect(jsonLd).not.toHaveProperty("acquireLicensePage");
    expect(jsonLd).not.toHaveProperty("creator");
  });

  it("exports JsonLd for custom schema types", () => {
    const lib = require("../src");
    const html = renderToString(
      <lib.JsonLd data={{ "@type": "TattooParlor", name: "Por Vida" }} />
    );
    expect(extractJsonLd(html)).toEqual({
      "@type": "TattooParlor",
      name: "Por Vida",
    });
    expect(typeof lib.serializeJsonLd).toBe("function");
  });

  it("renders organization on the server", () => {
    const html = renderToString(
      <RichOrganization
        organization={{
          name: "Org",
          description: "An org",
          url: "https://example.com",
          logo: "https://example.com/logo.png",
          email: "hi@example.com",
          address: {
            streetAddress: "1 St",
            addressLocality: "Town",
            postalCode: "AB1 2CD",
          },
        }}
      />
    );
    expect(extractJsonLd(html).name).toBe("Org");
  });

  it("no component depends on browser globals", () => {
    const srcDir = path.join(__dirname, "..", "src");
    const offenders = fs
      .readdirSync(srcDir)
      .filter((f) => f.endsWith(".tsx"))
      .filter((f) => {
        const code = fs.readFileSync(path.join(srcDir, f), "utf8");
        return /\bwindow\b|\bdocument\.|["']use client["']/.test(code);
      });
    expect(offenders).toEqual([]);
  });
});
