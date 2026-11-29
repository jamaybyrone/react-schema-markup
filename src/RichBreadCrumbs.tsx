import { WithContext, BreadcrumbList, ListItem } from "schema-dts";
import React, { FC } from "react";
import { BreadcrumbItem, RichBreadCrumbDataProps } from "@/types/breadcrumb";
import JsonLd from "./JsonLd";

const toTitle = (segment: string) =>
  decodeURIComponent(segment)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const breadcrumbsFromUrl = (
  url: string,
  {
    homeName = "Home",
    supportedLocales = ["en", "fr", "es", "de"],
    includeTrailingSlash = false,
  }: Pick<
    RichBreadCrumbDataProps,
    "homeName" | "supportedLocales" | "includeTrailingSlash"
  > = {},
): BreadcrumbItem[] => {
  const { origin, pathname } = new URL(url);
  const slash = includeTrailingSlash ? "/" : "";
  const pathSegments = pathname
    .split("/")
    .filter((segment) => segment.length > 0);

  const hasLocale =
    pathSegments.length > 0 && supportedLocales.includes(pathSegments[0]);
  const baseIndex = hasLocale ? 1 : 0;

  const crumbs = pathSegments.slice(baseIndex).map((segment, index) => ({
    name: toTitle(segment),
    url: `${origin}/${pathSegments
      .slice(0, baseIndex + index + 1)
      .join("/")}${slash}`,
  }));

  return [{ name: homeName, url: origin + slash }, ...crumbs];
};

const RichBreadCrumbs: FC<RichBreadCrumbDataProps> = ({
  items,
  url,
  ScriptWrap,
  extra,
  ...options
}) => {
  const breadcrumbs = items ?? (url ? breadcrumbsFromUrl(url, options) : []);

  if (breadcrumbs.length === 0) {
    return null;
  }

  const jsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, index): ListItem => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichBreadCrumbs;
