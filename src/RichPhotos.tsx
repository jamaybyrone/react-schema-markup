import { ImageObject, WithContext } from "schema-dts";
import React, { FC } from "react";
import { RichPhotoProps } from "@/types/photos";
import JsonLd from "./JsonLd";

// Default license URLs are built from the photo's own origin, so this works
// on the server without any browser globals.
const originOf = (url: string): string => {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};

const RichPhotos: FC<RichPhotoProps> = ({ photo, ScriptWrap }) => {
  const {
    contentUrl,
    creditText,
    license,
    acquireLicensePage,
    copyrightNotice,
    creatorName,
  } = photo;
  const domain = originOf(contentUrl);

  const jsonLd: WithContext<ImageObject> = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl,
    license: license ?? `${domain}/license`,
    acquireLicensePage: acquireLicensePage ?? `${domain}/license`,
    creditText,
    copyrightNotice,
    creator: {
      "@type": "Person",
      name: creatorName,
    },
  };

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} />;
};

export default RichPhotos;
