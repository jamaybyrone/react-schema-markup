import { Article, WithContext } from "schema-dts";
import React, { FC } from "react";
import { RichArticleProps } from "@/types/article";
import { agent } from "./schemaHelpers";
import JsonLd from "./JsonLd";

const RichArticle: FC<RichArticleProps> = ({ article, ScriptWrap, extra }) => {
  const {
    headline,
    description,
    image,
    authorName,
    authorUrl,
    authors,
    publisherName,
    publisherLogo,
    datePublished,
    dateModified,
    url,
    articleType = "Article",
  } = article;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": articleType,
    headline,
    description,
    image,
    author: authors
      ? authors.map(agent)
      : agent({ name: authorName, url: authorUrl }),
    publisher: {
      "@type": "Organization",
      name: publisherName,
      logo: {
        "@type": "ImageObject",
        url: publisherLogo,
      },
    },
    datePublished,
    dateModified: dateModified ?? datePublished,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
  } as WithContext<Article>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichArticle;
