import { Event, WithContext } from "schema-dts";
import React, { FC } from "react";
import { EventOfferType, RichEventProps } from "@/types/event";
import JsonLd from "./JsonLd";

const offer = (o: EventOfferType) => ({
  "@type": "Offer",
  price: o.price,
  priceCurrency: o.currency,
  url: o.url,
  availability: o.availability && `https://schema.org/${o.availability}`,
  validFrom: o.validFrom,
});

const RichEvent: FC<RichEventProps> = ({ event, ScriptWrap, extra }) => {
  const {
    name,
    startDate,
    endDate,
    location,
    onlineUrl,
    eventStatus,
    eventAttendanceMode,
    offers,
    url,
    description,
    performer,
    organizer,
    image,
  } = event;

  const place = location && {
    "@type": "Place",
    name: location.name,
    address: location.address,
  };
  const virtual = onlineUrl
    ? { "@type": "VirtualLocation", url: onlineUrl }
    : undefined;
  const locations = [place, virtual].filter(Boolean);

  const attendanceMode =
    eventAttendanceMode ??
    (place && virtual
      ? "MixedEventAttendanceMode"
      : virtual
        ? "OnlineEventAttendanceMode"
        : undefined);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    startDate,
    endDate,
    eventStatus: eventStatus && `https://schema.org/${eventStatus}`,
    eventAttendanceMode:
      attendanceMode && `https://schema.org/${attendanceMode}`,
    location: locations.length > 1 ? locations : locations[0],
    offers: Array.isArray(offers) ? offers.map(offer) : offers && offer(offers),
    url,
    description,
    performer: performer && {
      "@type": "Person",
      name: performer.name,
    },
    image,
    organizer: organizer && {
      "@type": "Organization",
      name: organizer.name,
      url: organizer.url,
    },
  } as WithContext<Event>;

  return <JsonLd data={jsonLd} ScriptWrap={ScriptWrap} extra={extra} />;
};

export default RichEvent;
