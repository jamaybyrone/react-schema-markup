export interface PostalAddressType {
  streetAddress?: string;
  addressLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
}

export interface AggregateRatingType {
  ratingValue: number;
  ratingCount?: number;
  reviewCount?: number;
  bestRating?: number;
  worstRating?: number;
}

export interface AgentType {
  name: string;
  url?: string;
  type?: "Person" | "Organization";
}
