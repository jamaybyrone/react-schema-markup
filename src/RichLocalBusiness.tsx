import { LocalBusiness, WithContext } from "schema-dts";
import React, { FC } from "react";
import {
  OpeningHoursSpecificationType,
  OrganizationReference,
  RichLocalBusinessProps,
} from "@/types/localBusiness";
import { aggregateRating, nonEmpty, postalAddress } from "./schemaHelpers";
import JsonLd from "./JsonLd";

const organizationReference = (org?: OrganizationReference) => {
  if (!org) {
    return undefined;
  }
  if (typeof org === "string") {
    return { "@id": org };
  }
  return {
    "@type": "Organization",
    "@id": org.id,
    name: org.name,
    url: org.url,
  };
};

const openingHoursSpecification = (spec: OpeningHoursSpecificationType) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: spec.dayOfWeek,
  opens: spec.opens,
  closes: spec.closes,
  validFrom: spec.validFrom,
  validThrough: spec.validThrough,
});

const RichLocalBusiness: FC<RichLocalBusinessProps> = ({
  business,
  ScriptWrap,
  extra,
}) => {
  const {
    id,
    name,
    businessType = "LocalBusiness",
    description,
    url,
    telephone,
    email,
    image,
    priceRange,
    address,
    geo,
    hasMap,
    openingHours,
    openingHoursSpecification: hoursSpec,
    parentOrganization,
    aggregateRating: rating,
    sameAs,
  } = business;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": businessType,
    "@id": id,
    name,
    description,
    url,
    telephone,
    email,
    image,
    priceRange,
    address: postalAddress(address),
    geo: geo && {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    hasMap,
    openingHours: nonEmpty(openingHours),
    openingHoursSpecification: nonEmpty(
      hoursSpec?.map(openingHoursSpecification),
    ),
    parentOrganization: organizationReference(parentOrganization),
    aggregateRating: aggregateRating(rating),
    sameAs: nonEmpty(sameAs),
  } as WithContext<LocalBusiness>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichLocalBusiness;
