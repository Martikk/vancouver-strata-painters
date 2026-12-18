# Metro Vancouver interior painting

## Local search review

This is a qualitative review of public service pages. It does not establish search volume, market share, pricing or Harbourline’s credentials.

| Local example | What a visitor can learn | Decision for Harbourline |
| --- | --- | --- |
| [Yaletown Painting](https://www.yaletownpainting.com/) | Households and businesses can identify their property type, including condos, offices and retail. | Lead with interior painting and put homes and commercial spaces beside rental and strata work. Exclude exteriors. |
| [Rent Ready in White Rock](https://rent-ready.ca/our-services/) | A rental repaint sits within a wider handover between tenants. | Ask for move-out and key return dates. Keep the offer limited to painting. |
| [Colour Craft in Vancouver](https://colourcraftpainting.com/locations/vancouver/strata-painting) | Council needs a defined scope, resident access arrangements and paperwork. | Give managers a printable checklist. Invite requests for documentation without claiming coverage. |

The opportunity is a clear answer for someone who needs one interior painted. A homeowner can ask for a bedroom, a business can describe opening hours and a manager can specify one lobby. Each can reach the same quote form. Office and retail are illustrative commercial interiors. Confirm any exclusions before publication.

## Search intent and page changes

Following [Google’s SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), use one descriptive primary heading and useful service descriptions. Keep the content on one page until distinct projects support more detailed pages.

| Location | Change and reason |
| --- | --- |
| Homepage title, description, social image and H1 | Target “interior painters in Metro Vancouver”. Remove the outdated parkade and building repaint offer from link previews. |
| Header, hero, footer and mobile actions | Use the form for enquiries because the phone number and email are unverified. Replace timing and city counts with an interactive colour illustration. It is a concept, not a completed project or a paint matching tool. |
| Services | Pair house and condo, office and retail, tenant turnover and strata common-area language with details needed to quote each job. Link each to the form. |
| Planning, formerly Why us | Keep the existing #why-us anchor so saved links work. Replace speculative trust claims and a sample testimonial with a checklist for scope, access, finishes and approvals. |
| Process | Keep the illustrated strata example and describe the five steps without promising a completion date. |
| Projects | Remove the #projects section and navigation item while all examples are placeholders. Keep source assets for future owner-approved cases. |
| FAQ and service area | Explain price factors, dates, commercial access and the full-building exclusion. Request the municipality instead of advertising an unconfirmed list. |
| Quote, success, error and /thanks | Add residential and business property types, scopes and roles. Keep all four steps and the existing API. Remove unverified contact options and response times. |
| /summary | Keep the printable page focused on suites and common areas. Replace insurance assertions with council questions. |
| URLs and structured data | Keep page paths. Use the existing Pages site as the fallback canonical origin until a domain is confirmed. NEXT_PUBLIC_SITE_URL takes precedence. Align service and FAQ data with visible text, omit unverified contacts and use Metro Vancouver for coverage. |

## Before launch and measurement

Confirm the trading name, service boundaries, quote inbox delivery and canonical hostname. Test delivery with an approved enquiry on production. Collect authentic photos, permission and a short scope description for each project. Keep any guarantees or insurance limits unpublished until verified.

After deployment, inspect the homepage and sitemap in Search Console. Compare impressions, clicks and enquiries across four equal periods by service group. Once analytics is selected, measure quote starts and successful submissions by service without sending contact details or addresses to analytics.

## Colour study and visual direction

[Central City Paints in Surrey](https://centralcitypaints.ca/colors) lists 16 popular colours. The first five are whites or off-whites by my classification. Five more have “Gray” in their name. That counts entries on one retailer’s page, not litres sold or a representative survey. I could not verify a citywide sales breakdown by paint colour.

[CertaPro Vancouver](https://certapro.com/vancouver/community/popular-colours-in-the-vancouver-area/) highlights light neutrals, sand and earthy greens. [Domicile](https://domicile.construction/benjamin-moore-off-white-colors/) discusses undertones in local light. [Benjamin Moore Canada](https://www.benjaminmoore.com/en-ca/paint-colours/most-popular) provides additional context for white, grey, blue and green families.

Keep the four sample names and swatches from the supplied design. Try Porcelain for continuity with trim, Sandstone beside oak, Sea glass for contrast with walnut, and North Shore as a cooler feature wall. These are digital concepts. Compare physical samples under daylight and evening light before ordering.

The hero now uses a generated room visualisation with separate back and side wall masks. The controls support an enlarged view and comparison so visitors can inspect contrast against the same furniture. The scroll sequence uses a three-dimensional CSS building model. Service cards use a quieter neutral background to keep the palette in the room. No additional page routes or runtime dependencies.

### Ceiling and lighting

[Benjamin Moore Canada’s ceiling guide](https://www.benjaminmoore.com/en-ca/project-ideas-inspiration/interiors/ceiling-ideas-inspiration) describes light ceilings, matching wall and ceiling colours, and ultra-flat finishes. It also recommends sampling in the actual room because exposure changes the result. The preview therefore separates the ceiling from the walls and lets visitors compare against the original. It models colour changes under a fixed light, not different sheens or a calibrated product match.

## Visual redesign

- Header and hero. The room film fills the right side and blends into a deep green reading area. The headline keeps the geographic search phrase. The introduction lists example jobs to make the audience clear.
- Mobile. Separate text from the roller and use the persistent quote action to avoid duplicating it above the colour controls. The council document remains available from navigation, planning and the footer.
- Services. Four illustrated rows replace the uniform cards. A line explains where the links lead. The generated interiors are labelled visualisations and are excluded from project claims.
- Planning and FAQ. A warm neutral planning section separates services from the process. A pale green FAQ and wider rows help distinguish common questions. The quote card uses the same paper ground and retains its existing backend.
- Process. The revised heading describes the sequence. The elevation moves closer as work progresses, resolving to an illustrative lobby at sign-off. The existing single scroll loop controls all movement. Reduced motion retains the numbered list and static room tools without loading the film.
- URLs. No new routes, domain changes or redirects. The new interior sheet is a local WebP asset. Native anchor navigation replaces forced smooth scrolling so browser jumps remain immediate.

## Budget calculator

The new #estimate anchor between Services and Planning gives visitors a budget before asking them for contact details. The header, desktop hero and mobile action bar link to it. The council handout stays available under Planning, in mobile navigation and in the footer. No page URLs changed.

[Even Better Painting](https://ebpainting.ca/painting-pricing-vancouver/) publishes separate local ranges for four surfaces, including labour and two coats. The calculator follows that one schedule so visitors can reproduce the arithmetic. [Horizon Painting](https://horizonpainting.ca/painting-cost-vancouver/) lists a higher wall range. These are different companies with different scopes. This is neither a market average nor an approved Harbourline price list. Replace assumptions and explanatory copy together once pricing is confirmed. No price is written to business schema.

The form receives an editable note when a visitor follows the estimate CTA. Nothing is submitted by the calculator. Retain the direct quote link for projects that need assessment.

## Service pages and preview

- /residential-painting covers homes, condos and move dates. The rental card targets #planning on that page to avoid a duplicate page.
- /commercial-painting explains access and operating constraints for offices and shops.
- /strata-painting defines individual common-area and suite scope and links to the council handout.
- The service cards lead to the appropriate page with direct quote and calculator links. Each page has its own title, description, canonical URL, Open Graph metadata, Service schema and sitemap entry.
- The calculator shows the same budget beside the surface choices and in the detailed breakdown. Its perspective room highlights selected surface categories. The room represents scope only and does not infer dimensions.
- A local photo can be traced one region at a time. The before/after control compares the original with a simulated tint. The photo is not included in the lead. The editable project note includes the selected preview shade.

## Paint studio and brand update

- Keep the #estimate URL and combine the selections, live model, colour schedule and totals. The Coast, Forest, Earth and Inlet schemes are original digital examples. Individual selections override a combination. A local photo stays out of both the PDF and the quote.
- The budget PDF uses the Vancouver calendar date, selected surfaces and approximate rates. It is generated on demand by pdf-lib, a new dependency that supports client-side downloads with selectable text and vector samples.
- The proposed H monogram uses a wave for the crossbar. It replaces the generic roller in the header, footer, site icon and share artwork. The name still awaits approval.
- Overlapping transitions in the process stage keep the step copy visible at the boundaries. The roller graphic uses the existing scroll loop.
- /metro-vancouver is the only new area URL. It covers local access and booking questions for the confirmed region. No individual municipal coverage has been inferred. The sitemap and service-area links use the same list.
- Optional analytics uses NEXT_PUBLIC_GA4_ID at build time. Leave unset unless the owner supplies the measurement ID of an existing property. Without it the site only queues events locally. When configured, opt in via the footer and confirm in GA4 Realtime. The setting persists in local storage. Changing it reloads the page.
- A funnel can use estimate_start, palette_applied, estimate_pdf, estimate_to_quote, quote_start and generate_lead. The last event is emitted after an accepted form response, not a confirmed sale or verified email delivery. The local name is quote_submit_success. For conversion rates count sessions, since several actions can repeat. No image bytes, contact fields or note text are included in these events.
