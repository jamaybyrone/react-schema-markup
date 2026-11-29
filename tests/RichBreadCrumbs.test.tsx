import "@testing-library/jest-dom";
import { render } from "@testing-library/react";

import React from "react";

import RichBreadCrumbs from "../src/RichBreadCrumbs";
import { RichBreadCrumbDataProps } from "../src/types/breadcrumb";

const setup = (props: Partial<RichBreadCrumbDataProps>, url: string) =>
  render(
    <RichBreadCrumbs {...({ ...props, url } as RichBreadCrumbDataProps)} />
  );
const testCases = [
  {
    scenario: "renders breadcrumb correctly without trailing slash",
    locationOverride: "http://localhost/en/products/something",
    props: {},
    expectedJsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "http://localhost",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "http://localhost/en/products",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Something",
          item: "http://localhost/en/products/something",
        },
      ],
    },
  },
  {
    scenario:
      "renders breadcrumb with trailing slash when includeTrailingSlash is true",
    locationOverride: "http://localhost/en/products/something/",
    props: { includeTrailingSlash: true },
    expectedJsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "http://localhost/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: "http://localhost/en/products/",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Something",
          item: "http://localhost/en/products/something/",
        },
      ],
    },
  },
  {
    scenario: "handles unsupported locales",
    locationOverride: "http://localhost/es/products",
    props: { supportedLocales: ["fr", "de"] },
    expectedJsonLd: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "http://localhost",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Es",
          item: "http://localhost/es",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Products",
          item: "http://localhost/es/products",
        },
      ],
    },
  },
];

describe("RichBreadCrumbData", () => {
  it.each(testCases)(
    "$scenario",
    ({ locationOverride, props, expectedJsonLd }) => {
      const { container } = setup(props, locationOverride);

      const scriptTag = container.querySelector("script");
      expect(scriptTag).toBeInTheDocument();

      const jsonLd = JSON.parse(scriptTag?.textContent || "{}");
      expect(jsonLd).toEqual(expectedJsonLd);
    }
  );

  it("renders an explicit items trail", () => {
    const { container } = render(
      <RichBreadCrumbs
        items={[
          { name: "Home", url: "https://example.com" },
          { name: "Stockport Studio", url: "https://example.com/stockport" },
        ]}
      />
    );
    const jsonLd = JSON.parse(
      container.querySelector("script")?.textContent || "{}"
    );
    expect(jsonLd.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: "https://example.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Stockport Studio",
        item: "https://example.com/stockport",
      },
    ]);
  });

  it("uses a custom homeName", () => {
    const { container } = setup({ homeName: "Start" }, "https://example.com/a");
    const jsonLd = JSON.parse(
      container.querySelector("script")?.textContent || "{}"
    );
    expect(jsonLd.itemListElement[0].name).toBe("Start");
  });
});
