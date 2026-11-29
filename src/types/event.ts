import { ElementType } from "react";

export type EventStatus =
  | "EventScheduled"
  | "EventCancelled"
  | "EventMovedOnline"
  | "EventPostponed"
  | "EventRescheduled";

export type EventAttendanceMode =
  | "OfflineEventAttendanceMode"
  | "OnlineEventAttendanceMode"
  | "MixedEventAttendanceMode";

export interface EventOfferType {
  price: string;
  currency: string;
  url?: string;
  availability?: "InStock" | "SoldOut" | "PreOrder";
  validFrom?: string;
}

export interface RichEventType {
  name: string;
  startDate: string;
  endDate?: string;
  location?: {
    name: string;
    address: string;
  };
  onlineUrl?: string;
  eventStatus?: EventStatus;
  eventAttendanceMode?: EventAttendanceMode;
  offers?: EventOfferType | EventOfferType[];
  url: string;
  description?: string;
  performer?: {
    name: string;
  };
  organizer?: {
    name: string;
    url: string;
  };
  image?: string[];
}

export interface RichEventProps {
  event: RichEventType;
  ScriptWrap?: ElementType;
  extra?: Record<string, unknown>;
}
