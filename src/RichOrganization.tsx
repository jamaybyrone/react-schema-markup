import { Organization as Org, WithContext } from "schema-dts";
import React, { FC } from "react";
import { ContactPointType, RichOrganizationProps } from "@/types/organization";
import { nonEmpty, postalAddress } from "./schemaHelpers";
import JsonLd from "./JsonLd";

const contactPoint = (point: ContactPointType) => ({
  "@type": "ContactPoint",
  ...point,
});

const RichOrganization: FC<RichOrganizationProps> = ({
  organization,
  ScriptWrap,
  extra,
}) => {
  const {
    id,
    name,
    alternateName,
    description,
    url,
    logo,
    address,
    email,
    telephone,
    contactPoint: contactPoints,
    sameAs,
  } = organization;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": id,
    name,
    alternateName,
    description,
    url,
    logo,
    address: postalAddress(address),
    email,
    telephone,
    contactPoint: Array.isArray(contactPoints)
      ? nonEmpty(contactPoints.map(contactPoint))
      : contactPoints && contactPoint(contactPoints),
    sameAs: nonEmpty(sameAs),
  } as WithContext<Org>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichOrganization;
