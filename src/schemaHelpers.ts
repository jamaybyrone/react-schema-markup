import {
  AgentType,
  AggregateRatingType,
  PostalAddressType,
} from "@/types/common";

export const nonEmpty = <T>(items?: T[]): T[] | undefined =>
  items && items.length > 0 ? items : undefined;

export const postalAddress = (address?: PostalAddressType) =>
  address && {
    "@type": "PostalAddress",
    streetAddress: address.streetAddress,
    addressLocality: address.addressLocality,
    addressRegion: address.addressRegion,
    postalCode: address.postalCode,
    addressCountry: address.addressCountry,
  };

export const aggregateRating = (rating?: AggregateRatingType) =>
  rating && {
    "@type": "AggregateRating",
    ratingValue: rating.ratingValue,
    ratingCount: rating.ratingCount,
    reviewCount: rating.reviewCount,
    bestRating: rating.bestRating,
    worstRating: rating.worstRating,
  };

export const agent = ({ name, url, type = "Person" }: AgentType) => ({
  "@type": type,
  name,
  url,
});
