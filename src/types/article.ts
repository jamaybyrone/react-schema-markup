import { ElementType } from "react";
import { AgentType } from "@/types/common";

interface ArticleBaseType {
  headline: string;
  description?: string;
  image: string | string[];
  publisherName: string;
  publisherLogo: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  articleType?: "Article" | "BlogPosting" | "NewsArticle";
}

interface ArticleSingleAuthorType extends ArticleBaseType {
  authorName: string;
  authorUrl?: string;
  authors?: never;
}

interface ArticleAuthorsType extends ArticleBaseType {
  authors: AgentType[];
  authorName?: never;
  authorUrl?: never;
}

export type ArticleType = ArticleSingleAuthorType | ArticleAuthorsType;

export interface RichArticleProps {
  article: ArticleType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
