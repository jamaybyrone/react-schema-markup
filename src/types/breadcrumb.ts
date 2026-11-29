import { ElementType } from "react";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbBaseProps {
  homeName?: string;
  supportedLocales?: string[];
  includeTrailingSlash?: boolean;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}

interface BreadcrumbItemsProps extends BreadcrumbBaseProps {
  items: BreadcrumbItem[];
  url?: never;
}

interface BreadcrumbUrlProps extends BreadcrumbBaseProps {
  url: string;
  items?: never;
}

export type RichBreadCrumbDataProps = BreadcrumbItemsProps | BreadcrumbUrlProps;
