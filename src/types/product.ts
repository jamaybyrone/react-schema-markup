import { ElementType } from "react";
import { AggregateRatingType } from "@/types/common";

export type ItemAvailability =
  | "InStock"
  | "OutOfStock"
  | "PreOrder"
  | "BackOrder"
  | "LimitedAvailability"
  | "InStoreOnly"
  | "OnlineOnly"
  | "SoldOut"
  | "Discontinued";

export type ItemCondition =
  | "NewCondition"
  | "UsedCondition"
  | "RefurbishedCondition"
  | "DamagedCondition";

export interface ProductReviewType {
  authorName: string;
  ratingValue: number;
  bestRating?: number;
  worstRating?: number;
  reviewBody?: string;
  datePublished?: string;
}

export interface ProductType {
  name: string;
  description: string;
  sku?: string;
  gtin?: string;
  mpn?: string;
  brand: string;
  price: string;
  currency: string;
  priceValidUntil?: string;
  url: string;
  image: string | string[];
  availability: ItemAvailability;
  itemCondition?: ItemCondition;
  offersUrl?: string;
  sellerName?: string;
  aggregateRating?: AggregateRatingType;
  reviews?: ProductReviewType[];
}

export interface RichProductProps {
  product: ProductType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
