import { ElementType } from "react";
import { AggregateRatingType, PostalAddressType } from "@/types/common";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface OpeningHoursSpecificationType {
  dayOfWeek: DayOfWeek | DayOfWeek[];
  opens: string;
  closes: string;
  validFrom?: string;
  validThrough?: string;
}

export type OrganizationReference =
  string | { id?: string; name?: string; url?: string };

export interface LocalBusinessType {
  id?: string;
  name: string;
  businessType?: string;
  description?: string;
  url: string;
  telephone?: string;
  email?: string;
  image?: string | string[];
  priceRange?: string;
  address: Required<
    Pick<
      PostalAddressType,
      "streetAddress" | "addressLocality" | "postalCode" | "addressCountry"
    >
  > &
    Pick<PostalAddressType, "addressRegion">;
  geo?: {
    latitude: number;
    longitude: number;
  };
  hasMap?: string;
  openingHours?: string[];
  openingHoursSpecification?: OpeningHoursSpecificationType[];
  parentOrganization?: OrganizationReference;
  aggregateRating?: AggregateRatingType;
  sameAs?: string[];
}

export interface RichLocalBusinessProps {
  business: LocalBusinessType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
