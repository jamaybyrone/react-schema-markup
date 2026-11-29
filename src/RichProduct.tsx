import { Product, WithContext } from "schema-dts";
import React, { FC } from "react";
import { ProductReviewType, RichProductProps } from "@/types/product";
import { aggregateRating, nonEmpty } from "./schemaHelpers";
import JsonLd from "./JsonLd";

const review = (r: ProductReviewType) => ({
  "@type": "Review",
  author: { "@type": "Person", name: r.authorName },
  reviewRating: {
    "@type": "Rating",
    ratingValue: r.ratingValue,
    bestRating: r.bestRating,
    worstRating: r.worstRating,
  },
  reviewBody: r.reviewBody,
  datePublished: r.datePublished,
});

const RichProduct: FC<RichProductProps> = ({ product, ScriptWrap, extra }) => {
  const {
    name,
    description,
    sku,
    gtin,
    mpn,
    brand,
    price,
    currency,
    priceValidUntil,
    url,
    image,
    availability = "InStock",
    itemCondition = "NewCondition",
    offersUrl,
    sellerName,
    aggregateRating: rating,
    reviews,
  } = product;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    sku,
    gtin,
    mpn,
    brand: {
      "@type": "Brand",
      name: brand,
    },
    offers: {
      "@type": "Offer",
      url: offersUrl ?? url,
      priceCurrency: currency,
      price,
      priceValidUntil,
      itemCondition: `https://schema.org/${itemCondition}`,
      availability: `https://schema.org/${availability}`,
      seller: sellerName
        ? { "@type": "Organization", name: sellerName }
        : undefined,
    },
    aggregateRating: aggregateRating(rating),
    review: nonEmpty(reviews?.map(review)),
    image,
    url,
  } as WithContext<Product>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichProduct;
