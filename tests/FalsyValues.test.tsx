/**
 * @jest-environment node
 */
import React, { ReactElement } from "react";
import { renderToString } from "react-dom/server";

import RichClaimReview from "../src/RichClaimReview";
import RichCourse from "../src/RichCourse";
import RichMovie from "../src/RichMovie";
import RichProfilePage from "../src/RichProfilePage";
import RichRecipe from "../src/RichRecipe";
import RichSoftwareApplication from "../src/RichSoftwareApplication";
import RichVehicle from "../src/RichVehicle";
import RichWebSite from "../src/RichWebSite";

const jsonOf = (el: ReactElement) => {
  const html = renderToString(el);
  const m = html.match(/<script[^>]*>([\s\S]*?)<\/script>/);
  return JSON.parse(m![1]);
};

// Falsy-but-present values (0, "") must never leak into the output as a bare
// primitive where schema.org expects an object.
describe("falsy values", () => {
  it("RichCourse omits offers for empty price and rating for zero count", () => {
    const json = jsonOf(
      <RichCourse
        course={{
          name: "C",
          description: "D",
          providerName: "P",
          price: "",
          ratingValue: 4,
          ratingCount: 0,
        }}
      />
    );
    expect(json).not.toHaveProperty("offers");
    expect(json).not.toHaveProperty("aggregateRating");
  });

  it("RichCourse keeps a zero ratingValue when there are ratings", () => {
    const json = jsonOf(
      <RichCourse
        course={{
          name: "C",
          description: "D",
          providerName: "P",
          ratingValue: 0,
          ratingCount: 3,
        }}
      />
    );
    expect(json.aggregateRating).toEqual({
      "@type": "AggregateRating",
      ratingValue: 0,
      ratingCount: 3,
    });
  });

  it("RichMovie omits rating for zero count and director for empty name", () => {
    const json = jsonOf(
      <RichMovie
        movie={{ name: "M", directorName: "", ratingValue: 5, ratingCount: 0 }}
      />
    );
    expect(json).not.toHaveProperty("aggregateRating");
    expect(json).not.toHaveProperty("director");
  });

  it("RichRecipe omits nutrition for empty calories and rating for zero count", () => {
    const json = jsonOf(
      <RichRecipe
        recipe={{
          name: "R",
          image: "i.jpg",
          authorName: "A",
          recipeIngredient: [],
          recipeInstructions: [],
          calories: "",
          ratingValue: 5,
          ratingCount: 0,
        }}
      />
    );
    expect(json).not.toHaveProperty("nutrition");
    expect(json).not.toHaveProperty("aggregateRating");
  });

  it("RichProfilePage keeps a zero interaction count as an object", () => {
    const json = jsonOf(
      <RichProfilePage
        profile={{
          url: "https://e.com/u",
          personName: "P",
          interactionCount: 0,
          interactionType: "FollowAction",
        }}
      />
    );
    expect(json.mainEntity.interactionStatistic).toEqual({
      "@type": "InteractionCounter",
      interactionType: "https://schema.org/FollowAction",
      userInteractionCount: 0,
    });
  });

  it("RichSoftwareApplication omits offers for empty price", () => {
    const json = jsonOf(
      <RichSoftwareApplication
        app={{
          name: "A",
          operatingSystem: "iOS",
          applicationCategory: "GameApplication",
          price: "",
          ratingValue: 4,
          ratingCount: 10,
        }}
      />
    );
    expect(json).not.toHaveProperty("offers");
  });

  it("RichClaimReview omits claim author for empty name", () => {
    const json = jsonOf(
      <RichClaimReview
        claimReview={{
          url: "https://e.com/c",
          claimReviewed: "C",
          authorName: "A",
          claimAuthorName: "",
          ratingValue: 1,
          alternateName: "False",
        }}
      />
    );
    expect(json.itemReviewed).not.toHaveProperty("author");
  });

  it("RichVehicle keeps zero mileage and omits seller for empty name", () => {
    const json = jsonOf(
      <RichVehicle
        vehicle={{
          name: "V",
          brand: "B",
          model: "M",
          price: "1",
          currency: "GBP",
          url: "https://e.com/v",
          mileageFromOdometer: 0,
          mileageUnit: "SMI",
          sellerName: "",
        }}
      />
    );
    expect(json.mileageFromOdometer).toEqual({
      "@type": "QuantitativeValue",
      value: 0,
      unitCode: "SMI",
    });
    expect(json.offers).not.toHaveProperty("seller");
  });

  it("RichWebSite omits potentialAction for empty searchUrlTemplate", () => {
    const json = jsonOf(
      <RichWebSite
        website={{ name: "W", url: "https://e.com", searchUrlTemplate: "" }}
      />
    );
    expect(json).not.toHaveProperty("potentialAction");
  });
});
