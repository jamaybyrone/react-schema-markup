/**
 * @jest-environment node
 */
import React, { ReactElement } from "react";
import { renderToString } from "react-dom/server";

import RichArticle from "../src/RichArticle";
import RichEvent from "../src/RichEvent";
import RichFaqs from "../src/RichFaqs";
import RichLocalBusiness from "../src/RichLocalBusiness";
import RichOrganization from "../src/RichOrganization";
import RichProduct from "../src/RichProduct";
import RichWebSite from "../src/RichWebSite";

const jsonOf = (el: ReactElement) => {
  const html = renderToString(el);
  const m = html.match(/<script[^>]*>([\s\S]*?)<\/script>/);
  return JSON.parse(m![1]);
};

describe("extra", () => {
  it("merges extra fields over the generated object", () => {
    const json = jsonOf(
      <RichFaqs
        faqs={[{ question: "Q", answer: "A" }]}
        extra={{ "@id": "https://e.com/#faq", inLanguage: "en-GB" }}
      />,
    );
    expect(json["@id"]).toBe("https://e.com/#faq");
    expect(json.inLanguage).toBe("en-GB");
    expect(json["@type"]).toBe("FAQPage");
  });

  it("lets extra override generated fields", () => {
    const json = jsonOf(
      <RichWebSite
        website={{ name: "W", url: "https://e.com" }}
        extra={{ "@type": "WebSite", name: "Override" }}
      />,
    );
    expect(json.name).toBe("Override");
  });
});

describe("RichOrganization", () => {
  it("renders with only name and url", () => {
    const json = jsonOf(
      <RichOrganization organization={{ name: "O", url: "https://e.com" }} />,
    );
    expect(json).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "O",
      url: "https://e.com",
    });
  });

  it("renders id, telephone, full address and contact points", () => {
    const json = jsonOf(
      <RichOrganization
        organization={{
          id: "https://e.com/#org",
          name: "O",
          url: "https://e.com",
          telephone: "+44 161 000 0000",
          address: {
            streetAddress: "1 St",
            addressLocality: "Stockport",
            addressRegion: "Greater Manchester",
            postalCode: "SK3 9AT",
            addressCountry: "GB",
          },
          contactPoint: { contactType: "bookings", email: "b@e.com" },
        }}
      />,
    );
    expect(json["@id"]).toBe("https://e.com/#org");
    expect(json.telephone).toBe("+44 161 000 0000");
    expect(json.address).toEqual({
      "@type": "PostalAddress",
      streetAddress: "1 St",
      addressLocality: "Stockport",
      addressRegion: "Greater Manchester",
      postalCode: "SK3 9AT",
      addressCountry: "GB",
    });
    expect(json.contactPoint).toEqual({
      "@type": "ContactPoint",
      contactType: "bookings",
      email: "b@e.com",
    });
  });
});

describe("RichLocalBusiness", () => {
  it("renders the new fields", () => {
    const json = jsonOf(
      <RichLocalBusiness
        business={{
          id: "https://e.com/stockport#business",
          name: "Por Vida Tattoo Stockport",
          businessType: "TattooParlor",
          url: "https://e.com/stockport",
          email: "s@e.com",
          image: ["https://e.com/a.jpg", "https://e.com/b.jpg"],
          hasMap: "https://maps.google.com/?cid=1",
          address: {
            streetAddress: "23 Castle St",
            addressLocality: "Stockport",
            postalCode: "SK3 9AT",
            addressCountry: "GB",
          },
          openingHoursSpecification: [
            {
              dayOfWeek: ["Tuesday", "Wednesday"],
              opens: "10:00",
              closes: "18:00",
            },
          ],
          parentOrganization: "https://e.com/#org",
          aggregateRating: { ratingValue: 4.9, reviewCount: 120 },
        }}
      />,
    );
    expect(json["@type"]).toBe("TattooParlor");
    expect(json["@id"]).toBe("https://e.com/stockport#business");
    expect(json.image).toHaveLength(2);
    expect(json.hasMap).toBe("https://maps.google.com/?cid=1");
    expect(json.openingHoursSpecification).toEqual([
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday"],
        opens: "10:00",
        closes: "18:00",
      },
    ]);
    expect(json.parentOrganization).toEqual({ "@id": "https://e.com/#org" });
    expect(json.aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: 4.9,
      reviewCount: 120,
    });
    expect(json).not.toHaveProperty("sameAs");
  });
});

describe("RichWebSite", () => {
  it("renders alternateName", () => {
    const json = jsonOf(
      <RichWebSite
        website={{
          name: "Por Vida Tattoo",
          alternateName: "PVT",
          url: "https://e.com",
        }}
      />,
    );
    expect(json.alternateName).toBe("PVT");
  });
});

describe("RichProduct", () => {
  const base = {
    name: "P",
    description: "D",
    brand: "B",
    price: "10.00",
    currency: "GBP",
    url: "https://e.com/p",
    image: "https://e.com/p.jpg",
  };

  it("supports condition, wider availability, rating and reviews", () => {
    const json = jsonOf(
      <RichProduct
        product={{
          ...base,
          gtin: "0123456789012",
          availability: "PreOrder",
          itemCondition: "RefurbishedCondition",
          priceValidUntil: "2027-01-01",
          aggregateRating: { ratingValue: 4.5, reviewCount: 8 },
          reviews: [{ authorName: "A", ratingValue: 5 }],
        }}
      />,
    );
    expect(json.gtin).toBe("0123456789012");
    expect(json.offers.availability).toBe("https://schema.org/PreOrder");
    expect(json.offers.itemCondition).toBe(
      "https://schema.org/RefurbishedCondition",
    );
    expect(json.offers.priceValidUntil).toBe("2027-01-01");
    expect(json.aggregateRating.reviewCount).toBe(8);
    expect(json.review[0]).toEqual({
      "@type": "Review",
      author: { "@type": "Person", name: "A" },
      reviewRating: { "@type": "Rating", ratingValue: 5 },
    });
  });

  it("does not invent a seller", () => {
    const json = jsonOf(
      <RichProduct product={{ ...base, availability: "InStock" }} />,
    );
    expect(json.offers).not.toHaveProperty("seller");
  });
});

describe("RichEvent", () => {
  const base = {
    name: "E",
    startDate: "2027-01-01T19:00",
    url: "https://e.com/e",
  };

  it("renders an online-only event", () => {
    const json = jsonOf(
      <RichEvent
        event={{
          ...base,
          onlineUrl: "https://e.com/live",
          eventStatus: "EventScheduled",
        }}
      />,
    );
    expect(json.location).toEqual({
      "@type": "VirtualLocation",
      url: "https://e.com/live",
    });
    expect(json.eventAttendanceMode).toBe(
      "https://schema.org/OnlineEventAttendanceMode",
    );
    expect(json.eventStatus).toBe("https://schema.org/EventScheduled");
  });

  it("renders a mixed event with offers", () => {
    const json = jsonOf(
      <RichEvent
        event={{
          ...base,
          location: { name: "Hall", address: "1 St" },
          onlineUrl: "https://e.com/live",
          offers: { price: "15", currency: "GBP", availability: "InStock" },
        }}
      />,
    );
    expect(json.location).toHaveLength(2);
    expect(json.eventAttendanceMode).toBe(
      "https://schema.org/MixedEventAttendanceMode",
    );
    expect(json.offers).toEqual({
      "@type": "Offer",
      price: "15",
      priceCurrency: "GBP",
      availability: "https://schema.org/InStock",
    });
  });
});

describe("RichArticle", () => {
  it("renders multiple authors of either type", () => {
    const json = jsonOf(
      <RichArticle
        article={{
          headline: "H",
          image: "https://e.com/i.jpg",
          publisherName: "Pub",
          publisherLogo: "https://e.com/l.png",
          datePublished: "2026-01-01",
          url: "https://e.com/a",
          authors: [
            { name: "Jo", url: "https://e.com/jo" },
            { name: "Newsroom", type: "Organization" },
          ],
        }}
      />,
    );
    expect(json.author).toEqual([
      { "@type": "Person", name: "Jo", url: "https://e.com/jo" },
      { "@type": "Organization", name: "Newsroom" },
    ]);
  });
});
