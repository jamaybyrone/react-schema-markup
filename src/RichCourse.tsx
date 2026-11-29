import { Course, WithContext } from "schema-dts";
import React, { FC } from "react";
import { RichCourseProps } from "@/types/course";
import JsonLd from "./JsonLd";

const RichCourse: FC<RichCourseProps> = ({ course, ScriptWrap, extra }) => {
  const {
    name,
    description,
    providerName,
    providerUrl,
    courseCode,
    price,
    currency = "USD",
    ratingValue,
    ratingCount,
  } = course;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    courseCode,
    provider: {
      "@type": "Organization",
      name: providerName,
      sameAs: providerUrl,
    },
    offers: price
      ? {
          "@type": "Offer",
          price,
          priceCurrency: currency,
        }
      : undefined,
    aggregateRating:
      ratingValue != null && ratingCount
        ? {
            "@type": "AggregateRating",
            ratingValue,
            ratingCount,
          }
        : undefined,
  } as WithContext<Course>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichCourse;
