# Premium Lavender Jewellery Commerce

AI-assisted, multilingual jewellery commerce platform for the Indian market.

## Confirmed foundation
- PostgreSQL database.
- India-wide initial sales market.
- INR as the base catalogue and settlement currency.
- Multi-currency display and price support.
- English, Tamil and Hindi interface/content architecture.

## Technology
- Next.js App Router, React and TypeScript.
- Tailwind CSS.
- PostgreSQL and Prisma ORM.
- Provider-independent interfaces for AI search, media storage, payments and shipping.

## Getting started
1. Install Node.js LTS and PostgreSQL.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. Install dependencies with `npm install`.
4. Generate Prisma Client with `npm run db:generate`.
5. Apply the schema with `npm run db:migrate`.
6. Seed supported currencies and a default stock location with `npm run db:seed`.
7. Start the app with `npm run dev`.

## Database commands
- `npm run db:generate` — generate Prisma Client.
- `npm run db:migrate` — create/apply a development migration.
- `npm run db:deploy` — apply committed migrations in deployment.
- `npm run db:studio` — open Prisma Studio.
- `npm run db:seed` — seed currency metadata and a default stock location.

## Catalogue model
Categories support parent-child hierarchy and translations. Products have localized content and multiple sellable variants. Each variant has a unique SKU, structured attributes, one or more currency prices, media, inventory levels by location and an immutable movement ledger.

## Inventory rules
Available quantity is calculated as on-hand minus reserved. All stock mutations must be implemented in server-side database transactions and recorded as movements. AI search is read-only and cannot mutate stock.

## Currency rules
INR is the base currency. Additional enabled currencies are stored in the Currency table. Variant prices are explicitly configured per currency in minor units (paise for INR); exchange rates are recorded separately for indicative conversion. Do not silently overwrite merchant-set prices using live FX rates.

## Current implementation status
The repository contains the initial project foundation, architecture documents, Prisma schema, typed catalogue contracts, catalogue query helper and a starter storefront. A live database, admin CRUD, product import, checkout, payment and AI search are not yet deployed or production-ready.
