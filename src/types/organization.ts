import { ElementType } from "react";
import { PostalAddressType } from "@/types/common";

export interface ContactPointType {
  contactType: string;
  telephone?: string;
  email?: string;
  url?: string;
  areaServed?: string | string[];
  availableLanguage?: string | string[];
}

export interface OrganizationType {
  id?: string;
  name: string;
  alternateName?: string;
  description?: string;
  url: string;
  logo?: string;
  address?: PostalAddressType;
  email?: string;
  telephone?: string;
  contactPoint?: ContactPointType | ContactPointType[];
  sameAs?: string[];
}

export interface RichOrganizationProps {
  organization: OrganizationType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
