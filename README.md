# `react-schema-markup`

`react-schema-markup` is a simple and flexible Node package that allows React developers to easily generate structured data for Google Search and other search engines. It provides React components for various schema types, helping you to enrich your website with structured data and enhance your presence in search results, including rich results like carousels, product listings, and more.

This package aims to streamline the integration of [Google's Structured Data](https://developers.google.com/search/docs/appearance/structured-data) into your React app with pre-built React components that generate valid JSON-LD markup.

---

## Features

- **Easy to Use**: Integrates seamlessly with React, with no extra setup or boilerplate.
- **Supports Multiple Schema Types**: Provides components for 23 types of structured data (e.g., `Product`, `Breadcrumb`, `FAQ`, `LocalBusiness`).
- **SEO-Optimized**: Helps improve your website's visibility in search engines with structured data, enabling rich snippets, carousels, and more.
- **Server-rendered**: JSON-LD is in the initial HTML, with no client-side JavaScript needed. Works in React Server Components and client components alike.
- **Fully Customizable**: Every component takes an `extra` prop for fields it doesn't cover, and `JsonLd` renders any schema type you like.
- **Small & Lightweight**: No runtime dependencies beyond React.
- **Automatic Breadcrumbs**: `<RichBreadCrumbs url={pageUrl} />` generates breadcrumb schema data from the page URL.

---

## Installation

```bash
npm install react-schema-markup
# or
yarn add react-schema-markup
# or
pnpm add react-schema-markup
```

`react` (18 or 19) is a peer dependency, so it must be installed in your app.

---

## Supported Schema Types

- [Article / BlogPosting](https://developers.google.com/search/docs/appearance/structured-data/article) — `RichArticle`
- [Breadcrumbs](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) — `RichBreadCrumbs`
- [Claim Review (fact check)](https://developers.google.com/search/docs/appearance/structured-data/factcheck) — `RichClaimReview`
- [Course](https://developers.google.com/search/docs/appearance/structured-data/course) — `RichCourse`
- [Dataset](https://developers.google.com/search/docs/appearance/structured-data/dataset) — `RichDataset`
- [Discussion Forum](https://developers.google.com/search/docs/appearance/structured-data/discussion-forum) — `RichDiscussionForumPosting`
- [Events](https://developers.google.com/search/docs/appearance/structured-data/event) — `RichEvent`
- [Faqs](https://developers.google.com/search/docs/appearance/structured-data/faqpage) — `RichFaqs`
- [Job Posting](https://developers.google.com/search/docs/appearance/structured-data/job-posting) — `RichJobPosting`
- [Learning Resource / Practice Problems](https://developers.google.com/search/docs/appearance/structured-data/practice-problems) — `RichLearningResource`
- [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business) — `RichLocalBusiness`
- [Movie](https://schema.org/Movie) — `RichMovie`
- [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) — `RichOrganization`
- [Photo](https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata) — `RichPhotos`
- [Product](https://developers.google.com/search/docs/appearance/structured-data/product) — `RichProduct`
- [Profile Page](https://developers.google.com/search/docs/appearance/structured-data/profile-page) — `RichProfilePage`
- [Recipe](https://developers.google.com/search/docs/appearance/structured-data/recipe) — `RichRecipe`
- [Review / Rating](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) — `RichReview`
- [Software App](https://developers.google.com/search/docs/appearance/structured-data/software-app) — `RichSoftwareApplication`
- [Speakable](https://developers.google.com/search/docs/appearance/structured-data/speakable) — `RichSpeakable`
- [Vehicle Listing](https://developers.google.com/search/docs/appearance/structured-data/vehicle-listing) — `RichVehicle`
- [Video](https://developers.google.com/search/docs/appearance/structured-data/video) — `RichVideo`
- [WebSite](https://developers.google.com/search/docs/appearance/site-names) — `RichWebSite`

Anything else: use [`JsonLd`](#any-other-schema-type-jsonld).

### Rich result availability
Google has stopped showing, or limited, rich results for some of these types. The markup is still valid schema.org and can still help search engines understand the page, but don't expect a rich result. Check [Google's search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) for the current list.

- **Claim Review, Course Info, Vehicle Listing:** Google announced in June 2025 that these rich results are being phased out.
- **FAQ:** rich results are only shown for well-known government and health sites (since 2023).
- **Sitelinks search box** (`RichWebSite`'s `searchUrlTemplate`): retired in 2024. `RichWebSite` is still useful for [site names](https://developers.google.com/search/docs/appearance/site-names) via `name` and `alternateName`.

---

## Usage

Each component takes a single object prop (e.g. `organization`, `product`, `event`) that is turned into JSON-LD. For more examples, see the tests folder.

### Server rendering (Next.js App Router and others)
Render the components directly. They output a plain `<script type="application/ld+json">`, which is what [Next.js recommends for JSON-LD](https://nextjs.org/docs/app/guides/json-ld):

```tsx
import { RichOrganization } from 'react-schema-markup'

export default function Page() {
  return (
    <RichOrganization
      organization={{ name: 'Casa Bonita', url: 'https://casabonita.com' }}
    />
  )
}
```

> **Don't pass `next/script` as `ScriptWrap`.** `next/script` injects the tag client-side, so the JSON-LD would be missing from the server HTML. `ScriptWrap` is deprecated and kept only for backwards compatibility.

### Adding fields: `extra`
Every component accepts an `extra` prop, which is shallow-merged over the generated object (so it can also override generated fields). Use it for anything a component doesn't cover, such as linking nodes with `@id`:

```tsx
<RichProduct
  product={product}
  extra={{ '@id': 'https://example.com/p/1#product', color: 'Black' }}
/>
```

### Any other schema type: `JsonLd`
For a schema type without a dedicated component, use `JsonLd` directly. It renders on the server and escapes the output so a value like `</script>` can't break out of the tag:

```tsx
import { JsonLd } from 'react-schema-markup'

<JsonLd data={{ '@context': 'https://schema.org', '@type': 'TattooParlor', name: 'Example' }} />
```

`serializeJsonLd(data)` is exported too, if you need the escaped string yourself.

---

## Components

### `RichBreadCrumbs`

Pass the page's absolute `url` and the trail is derived from its path:
```tsx
import { RichBreadCrumbs } from 'react-schema-markup'

<RichBreadCrumbs url="https://www.example.com/tester/big/spender" />
```

Or pass an explicit trail with `items`:
```tsx
<RichBreadCrumbs
  items={[
    { name: 'Home', url: 'https://www.example.com' },
    { name: 'Stockport Studio', url: 'https://www.example.com/stockport' }
  ]}
/>
```

Props:
- `url` or `items`: one of the two is required.
- `homeName`: name of the first crumb when using `url`. Defaults to `"Home"`.
- `supportedLocales`: defaults to `["en", "fr", "es", "de"]`. A leading locale segment is left out of the trail (but kept in the URLs).
- `includeTrailingSlash`: defaults to `false`.

The helper `breadcrumbsFromUrl(url, options)` is exported too, and returns the `{ name, url }[]` trail.

Given this url: https://www.example.com/tester/big/spender

This will produce:
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.example.com" },
    { "@type": "ListItem", "position": 2, "name": "Tester", "item": "https://www.example.com/tester" },
    { "@type": "ListItem", "position": 3, "name": "Big", "item": "https://www.example.com/tester/big" },
    { "@type": "ListItem", "position": 4, "name": "Spender", "item": "https://www.example.com/tester/big/spender" }
  ]
}
```

Given this url which has a locale of en: https://www.example.com/en/tester

This will produce:
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.example.com" },
    { "@type": "ListItem", "position": 2, "name": "Tester", "item": "https://www.example.com/en/tester" }
  ]
}
```

If your url is like: https://www.example.com/subdirectory/cat

and you expect it to return:
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.example.com" },
    { "@type": "ListItem", "position": 2, "name": "Cat", "item": "https://www.example.com/subdirectory/cat" }
  ]
}
```
Then this isn't for you and you're not invited to my birthday party, sort your directories out. (Or pass `items` and build the trail yourself.)

### `RichOrganization`

```tsx
import { RichOrganization } from 'react-schema-markup'

<RichOrganization
  organization={{
    id: 'https://casabonita.com/#organization',
    name: 'Casa Bonita',
    url: 'https://casabonita.com',
    logo: 'https://casabonita.com/logo.png',
    telephone: '+1-303-555-0100',
    address: {
      streetAddress: '6715 W Colfax Ave',
      addressLocality: 'Lakewood',
      addressRegion: 'CO',
      postalCode: '80214',
      addressCountry: 'US'
    },
    contactPoint: { contactType: 'customer service', email: 'hola@casabonita.com' },
    sameAs: ['https://www.instagram.com/casabonita/']
  }}
/>
```
Only `name` and `url` are required. `id` is output as `@id`, so other nodes can point at it. `contactPoint` takes one object or an array.

### `RichLocalBusiness`

```tsx
import { RichLocalBusiness } from 'react-schema-markup'

<RichLocalBusiness
  business={{
    id: 'https://casabonita.com/lakewood#business',
    name: 'Casa Bonita',
    businessType: 'Restaurant',
    url: 'https://casabonita.com',
    telephone: '+1-303-555-0100',
    priceRange: '$$',
    image: ['https://casabonita.com/front.jpg', 'https://casabonita.com/cliffs.jpg'],
    address: {
      streetAddress: '6715 W Colfax Ave',
      addressLocality: 'Lakewood',
      addressRegion: 'CO',
      postalCode: '80214',
      addressCountry: 'US'
    },
    geo: { latitude: 39.7413, longitude: -105.0827 },
    hasMap: 'https://maps.google.com/?cid=123',
    openingHoursSpecification: [
      { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '11:00', closes: '21:00' },
      { dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '22:00' }
    ],
    parentOrganization: 'https://casabonita.com/#organization'
  }}
/>
```
Props:
- `business.businessType`: defaults to `"LocalBusiness"`. Set it to any [schema.org LocalBusiness subtype](https://schema.org/LocalBusiness) (e.g. `"Restaurant"`, `"TattooParlor"`, `"MovingCompany"`).
- `business.openingHoursSpecification`: structured hours, which Google prefers. `openingHours` (free text, e.g. `["Mo-Su 11:00-21:00"]`) still works.
- `business.parentOrganization`: an `@id` string, or `{ id, name, url }`.
- Also: `email`, `description`, `aggregateRating`, `sameAs`.

### `RichWebSite`

Gives Google your [site name](https://developers.google.com/search/docs/appearance/site-names). Put it on the home page.
```tsx
import { RichWebSite } from 'react-schema-markup'

<RichWebSite
  website={{
    name: 'Casa Bonita',
    alternateName: 'CB',
    url: 'https://casabonita.com'
  }}
/>
```
`website.searchUrlTemplate` (e.g. `"https://casabonita.com/search?q={search_term_string}"`) still adds a `SearchAction`, but Google retired the sitelinks search box in 2024.

### `RichProduct`

```tsx
import { RichProduct } from 'react-schema-markup'

<RichProduct
  product={{
    name: 'Sopapilla Flag',
    description: 'Raise it for more sopapillas.',
    brand: 'Casa Bonita',
    sku: 'FLAG-01',
    price: '9.99',
    currency: 'USD',
    availability: 'InStock',
    url: 'https://casabonita.com/shop/flag',
    image: 'https://casabonita.com/shop/flag.jpg',
    aggregateRating: { ratingValue: 4.6, reviewCount: 120 },
    reviews: [{ authorName: 'Chip McElroy', ratingValue: 5 }]
  }}
/>
```
Props:
- `product.availability`: `InStock`, `OutOfStock`, `PreOrder`, `BackOrder`, `LimitedAvailability`, `InStoreOnly`, `OnlineOnly`, `SoldOut` or `Discontinued`.
- `product.itemCondition`: defaults to `"NewCondition"`.
- Also: `gtin`, `mpn`, `priceValidUntil`, `offersUrl`, `sellerName`.
- Merchant-listing details such as shipping and returns go in via `extra` (pass a full `offers` object).

### `RichArticle`

Generates structured data for an article or blog post.
```tsx
import { RichArticle } from 'react-schema-markup'

<RichArticle
  article={{
    headline: 'Cliff Divers Report Surprisingly Good Water Pressure',
    description: 'An investigation into the caves beneath Lakewood.',
    image: 'https://casabonita.com/news/cliff-divers.jpg',
    authorName: 'Chip McElroy',
    publisherName: 'Casa Bonita Gazette',
    publisherLogo: 'https://casabonita.com/logo.png',
    datePublished: '2026-01-05',
    url: 'https://casabonita.com/news/cliff-divers'
  }}
/>
```
Props:
- `article.articleType` (`"Article" | "BlogPosting" | "NewsArticle"`): defaults to `"Article"`.
- `article.dateModified`: defaults to `article.datePublished`.
- `article.authors`: use instead of `authorName` for several authors, each a person or an organization: `[{ name: 'Chip McElroy', url: '...' }, { name: 'Gazette Staff', type: 'Organization' }]`.

### `RichReview`

Generates structured data for a single review and its rating.
```tsx
import { RichReview } from 'react-schema-markup'

<RichReview
  review={{
    itemReviewedName: 'Casa Bonita',
    itemReviewedType: 'LocalBusiness',
    authorName: 'Chip McElroy',
    reviewBody: 'The cliff divers alone are worth the trip.',
    ratingValue: 4
  }}
/>
```
Props:
- `review.itemReviewedType`: defaults to `"Product"`.
- `review.bestRating` / `review.worstRating`: default to `5` and `1`.

Google ignores reviews a business publishes about itself, so don't use this for your own business.

### `RichEvent`

```tsx
import { RichEvent } from 'react-schema-markup'

<RichEvent
  event={{
    name: 'Cliff Diving Gala',
    startDate: '2026-06-01T19:00',
    url: 'https://casabonita.com/events/gala',
    location: { name: 'Casa Bonita', address: '6715 W Colfax Ave, Lakewood, CO' },
    onlineUrl: 'https://casabonita.com/live',
    eventStatus: 'EventScheduled',
    offers: { price: '25.00', currency: 'USD', availability: 'InStock' }
  }}
/>
```
Props:
- `event.location` (a venue) and/or `event.onlineUrl` (a virtual location). With both, the event is marked mixed attendance; with only `onlineUrl`, online. Set `eventAttendanceMode` yourself to override.
- `event.eventStatus`: `EventScheduled`, `EventCancelled`, `EventMovedOnline`, `EventPostponed` or `EventRescheduled`.
- `event.offers`: one offer or an array.
- Also: `endDate`, `description`, `performer`, `organizer`, `image`.

### `RichFaqs`

```tsx
import { RichFaqs } from 'react-schema-markup'

<RichFaqs
  faqs={[
    { question: 'Is the cliff real?', answer: 'It is a very convincing faux cliff.' },
    { question: 'Are sopapillas unlimited?', answer: 'Raise the flag and find out.' }
  ]}
/>
```

### `RichRecipe`
```tsx
import { RichRecipe } from 'react-schema-markup'

<RichRecipe
  recipe={{
    name: 'Casa Bonita Sopapillas',
    image: 'https://casabonita.com/sopapillas.jpg',
    authorName: 'Chip McElroy',
    recipeIngredient: ['2 cups flour', '1 tbsp honey'],
    recipeInstructions: ['Mix the dough.', 'Fry until golden.']
  }}
/>
```

### `RichVideo`
```tsx
import { RichVideo } from 'react-schema-markup'

<RichVideo
  video={{
    name: 'Cliff Diving 101',
    thumbnailUrl: 'https://casabonita.com/thumb.jpg',
    uploadDate: '2026-01-01'
  }}
/>
```

### `RichJobPosting`
```tsx
import { RichJobPosting } from 'react-schema-markup'

<RichJobPosting
  job={{
    title: 'Cliff Diver',
    description: 'Must be unafraid of faux caves.',
    datePosted: '2026-01-01',
    hiringOrganizationName: 'Casa Bonita',
    jobLocation: { addressLocality: 'Lakewood', addressCountry: 'US' }
  }}
/>
```
Set `job.remote` to `true` instead of `jobLocation` for telecommute roles.

### `RichSoftwareApplication`
```tsx
import { RichSoftwareApplication } from 'react-schema-markup'

<RichSoftwareApplication
  app={{
    name: 'Casa Bonita Cliff Diver Tracker',
    operatingSystem: 'iOS',
    applicationCategory: 'LifestyleApplication',
    ratingValue: 4.2,
    ratingCount: 850
  }}
/>
```
A rating is required. If you don't have real ratings, describe the app with `JsonLd` instead rather than inventing one.

### `RichCourse`
```tsx
import { RichCourse } from 'react-schema-markup'

<RichCourse
  course={{
    name: 'Intro to Cliff Diving',
    description: 'Learn the basics of faux-cave cliff diving.',
    providerName: 'Casa Bonita University'
  }}
/>
```

### `RichClaimReview`
```tsx
import { RichClaimReview } from 'react-schema-markup'

<RichClaimReview
  claimReview={{
    url: 'https://casabonita.com/fact-check/cliff-divers',
    claimReviewed: "Casa Bonita's cliff divers use a real cliff.",
    authorName: 'Casa Bonita Fact Check',
    ratingValue: 2,
    alternateName: 'Mostly False'
  }}
/>
```

### `RichVehicle`
```tsx
import { RichVehicle } from 'react-schema-markup'

<RichVehicle
  vehicle={{
    name: '2023 Sopapilla Wagon',
    brand: 'CasaMotors',
    model: 'Sopapilla Wagon',
    price: '18999.00',
    currency: 'USD',
    url: 'https://casabonita.com/vehicles/sopapilla-wagon'
  }}
/>
```

### `RichProfilePage`
```tsx
import { RichProfilePage } from 'react-schema-markup'

<RichProfilePage
  profile={{
    url: 'https://casabonita.com/profiles/chip',
    personName: 'Chip McElroy',
    interactionCount: 4200
  }}
/>
```
`profile.interactionType` defaults to `"FollowAction"`.

### `RichDiscussionForumPosting`
```tsx
import { RichDiscussionForumPosting } from 'react-schema-markup'

<RichDiscussionForumPosting
  posting={{
    url: 'https://casabonita.com/forum/posts/1',
    text: 'Best table for cliff-diving views?',
    authorName: 'Chip McElroy',
    datePublished: '2026-01-20',
    upvoteCount: 42
  }}
/>
```

### `RichLearningResource`
```tsx
import { RichLearningResource } from 'react-schema-markup'

<RichLearningResource
  resource={{
    name: 'Cliff Diving Safety Handout',
    url: 'https://casabonita.com/learn/safety',
    educationalLevel: 'Beginner'
  }}
/>
```
Set `resource.resourceType` to `"Quiz"` for practice-problem style content. Defaults to `"LearningResource"`.

### `RichSpeakable`
```tsx
import { RichSpeakable } from 'react-schema-markup'

<RichSpeakable
  speakable={{
    url: 'https://casabonita.com/news/cliff-divers',
    cssSelectors: ['.headline', '.summary']
  }}
/>
```

### `RichMovie`
```tsx
import { RichMovie } from 'react-schema-markup'

<RichMovie
  movie={{
    name: 'Casa Bonita: The Motion Picture',
    directorName: 'Chip McElroy',
    ratingValue: 3.8,
    ratingCount: 500
  }}
/>
```

### `RichDataset`
```tsx
import { RichDataset } from 'react-schema-markup'

<RichDataset
  dataset={{
    name: 'Sopapilla Consumption 2020–2026',
    description: 'Monthly sopapillas served, by flag raises.',
    url: 'https://casabonita.com/data/sopapillas',
    creatorName: 'Casa Bonita Analytics',
    license: 'https://creativecommons.org/licenses/by/4.0/',
    keywords: ['sopapillas', 'flags']
  }}
/>
```

### `RichPhotos`
Image license metadata for a single photo.
```tsx
import { RichPhotos } from 'react-schema-markup'

<RichPhotos
  photo={{
    contentUrl: 'https://casabonita.com/photos/cliff-dive.jpg',
    creditText: 'Chip McElroy',
    creatorName: 'Chip McElroy',
    copyrightNotice: '© 2026 Casa Bonita'
  }}
/>
```
`license` and `acquireLicensePage` are only output when you pass them. Together they enable Google's "Licensable" badge in Google Images.

---

## Exported types

Every component's prop types are exported (e.g. `OrganizationType`, `LocalBusinessType`, `ProductType`), along with helper types such as `PostalAddressType`, `ContactPointType`, `OpeningHoursSpecificationType`, `DayOfWeek`, `AggregateRatingType`, `AgentType`, `ItemAvailability`, `ItemCondition`, `EventStatus` and `EventAttendanceMode`.

```ts
import type { LocalBusinessType, OpeningHoursSpecificationType } from 'react-schema-markup'
```

---

## Upgrading from 1.x

2.0 renders every component on the server. The breaking changes:

- **`RichBreadCrumbs` needs `url` or `items`.** It no longer reads `window.location`; without either it renders nothing.
- **Drop `ScriptWrap={Script}`.** It's deprecated; with `next/script` the JSON-LD never reaches the server HTML. Render the components directly.
- **`react` is a peer dependency.** Install it in your app (you almost certainly already have it).
- **`RichPhotos` no longer invents license URLs.** `license` and `acquireLicensePage` used to default to `<origin>/license`; pass them explicitly if you have a license page.
- **`RichProduct` no longer defaults `sellerName` to "Default Seller" or `currency` to "USD".** Pass real values.
- **Empty arrays are left out.** For example, an empty `sameAs` is no longer output as `[]`.
- **Zero and empty values no longer leak.** A `ratingCount` of `0`, or an empty `price`, now omits that block instead of outputting a bare `0` or `""`.

---

## Contributing
I welcome contributions to improve this project! If you'd like to contribute:

Fork the repository.
1. Clone your fork and create a new branch for your feature or bugfix.
2. Install dependencies and make your changes.
3. Write tests for new features and ensure all tests pass and that the test data is not in the least bit professional.
4. Open a pull request with a clear description of your changes.
