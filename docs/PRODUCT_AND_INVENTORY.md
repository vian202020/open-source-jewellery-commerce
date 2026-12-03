# Product Catalogue and Inventory Foundation

## Catalogue hierarchy
- Category and optional subcategory.
- Product: customer-facing identity and descriptive content.
- Variant: selectable attributes such as finish, size or design.
- SKU: unique sellable stock-keeping unit for each inventory-controlled variant.
- Media: product images with ordering and descriptive alt text.

## Core product fields
- Stable product ID and unique slug.
- Product name and description in English, Tamil and Hindi where available.
- Category, brand/collection and tags.
- Material and verified material claims.
- Finish: gold tone, silver tone, or another configured finish.
- Care instructions and dimensions where relevant.
- Publication state: draft, active, archived.
- SEO title/description and image alt text.

## Variant and SKU rules
- Each sellable variant has a unique SKU.
- Variant attributes are structured, not embedded only in free text.
- Each variant can have explicitly maintained prices in multiple enabled currencies.
- INR is the base catalogue and settlement currency; other currencies may be enabled for display or separately configured prices.
- Supplier cost and margin are private administrative fields.
- Barcode and supplier reference are optional.
- Do not claim 316L stainless steel, anti-tarnish performance, nickel-free status or water resistance without supplier evidence and an internal verification record.

## Inventory model
Track inventory by SKU and stock location. Store on-hand and reserved quantities, with available quantity derived as on-hand minus reserved. Every receipt, adjustment, reservation, release, sale and return creates an immutable inventory movement with reason, actor and timestamp.

## Operational safeguards
- Prevent negative stock unless an authorized adjustment workflow explicitly permits it.
- Use database transactions for stock reservation and order confirmation.
- Maintain low-stock thresholds per SKU.
- Keep a reason and actor for manual adjustments.
- Reconcile physical counts against system balances.
- Never let AI search update inventory.

## Initial acceptance criteria
- Products can have multiple variants and media.
- Every active variant has a unique SKU and a configured customer-facing price.
- Search and category pages show only published products.
- Out-of-stock status is derived from inventory.
- Inventory changes are traceable and auditable.
- Currency display is explicit and does not imply that FX conversion is a confirmed transaction price.
