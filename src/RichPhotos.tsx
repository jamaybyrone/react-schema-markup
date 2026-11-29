import { ImageObject, WithContext } from "schema-dts";
import React, { FC } from "react";
import { RichPhotoProps } from "@/types/photos";
import JsonLd from "./JsonLd";

const RichPhotos: FC<RichPhotoProps> = ({ photo, ScriptWrap, extra }) => {
  const {
    contentUrl,
    creditText,
    license,
    acquireLicensePage,
    copyrightNotice,
    creatorName,
  } = photo;

  const jsonLd: WithContext<ImageObject> = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl,
    license,
    acquireLicensePage,
    creditText,
    copyrightNotice,
    creator: creatorName ? { "@type": "Person", name: creatorName } : undefined,
  };

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichPhotos;
