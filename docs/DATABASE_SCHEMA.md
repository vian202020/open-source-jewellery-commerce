# Database Schema Reference

## Core entities
- Currency and ExchangeRate: enabled currencies, base currency and timestamped FX observations.
- Category and CategoryTranslation: hierarchical taxonomy and localized names.
- Product and ProductTranslation: product identity, publication state, verified material fields and localized copy.
- ProductVariant: sellable SKU, finish and structured attributes.
- VariantPrice: explicitly maintained price per currency, stored as integer minor units.
- ProductMedia: ordered product images and accessible alt text.
- StockLocation and InventoryLevel: location-specific on-hand, reserved and reorder quantities.
- InventoryMovement: append-only record of receipts, adjustments, reservations, releases, sales, returns and transfers.

## Key constraints
- Product slug, category slug and SKU are unique.
- One translation per entity and locale.
- One active price record per variant and currency.
- One inventory balance per variant and location.
- Movement idempotency keys prevent duplicate stock operations.
- Product material claims require an explicit verification flag; a flag is not a substitute for retaining supplier evidence.

## Monetary representation
Store money as integer minor units (for example INR paise) to avoid floating-point errors. Currency minor-unit metadata is stored on Currency. Conversion rates are decimal values with a timestamp and source. Conversion is for display/estimation only unless a separately configured transaction price is maintained.

## Inventory consistency
The InventoryLevel row is the current balance. InventoryMovement is the audit ledger. Stock mutations must lock or atomically update the balance row, validate non-negative quantities, and append the movement in the same database transaction. Reservations must be released on order expiry/cancellation.

## Deployment note
The schema is a starting migration source. Run Prisma validation, generate a reviewed SQL migration against a real PostgreSQL instance, and test migrations/backups before production.
