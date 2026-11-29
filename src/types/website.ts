import { ElementType } from "react";

export interface WebSiteType {
  name: string;
  alternateName?: string | string[];
  url: string;
  searchUrlTemplate?: string;
}

export interface RichWebSiteProps {
  website: WebSiteType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
