import { ElementType } from "react";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbBaseProps {
  /** Name of the first crumb when deriving from `url`. Defaults to "Home". */
  homeName?: string;
  supportedLocales?: string[];
  includeTrailingSlash?: boolean;
  /** @deprecated Renders client-side with wrappers like next/script. */
  ScriptWrap?: ElementType;
}

/** Explicit breadcrumb trail. */
interface BreadcrumbItemsProps extends BreadcrumbBaseProps {
  items: BreadcrumbItem[];
  url?: never;
}

/** Absolute URL of the current page; the trail is derived from its path. */
interface BreadcrumbUrlProps extends BreadcrumbBaseProps {
  url: string;
  items?: never;
}

export type RichBreadCrumbDataProps = BreadcrumbItemsProps | BreadcrumbUrlProps;
