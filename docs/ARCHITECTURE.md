# Technical Architecture

## Architecture principles
- Modular monolith first: keep deployment and operations simple while separating business domains in code.
- Type safety from browser to database.
- Server-side validation for all trusted business operations.
- Provider-independent interfaces for AI, storage, payments and shipping.
- Least-privilege access, auditability and privacy by design.
- English source keys with complete locale dictionaries for en, ta and hi.

## Proposed stack
- Next.js App Router and React for the web application.
- TypeScript for application code.
- Tailwind CSS for responsive styling.
- PostgreSQL as the system of record.
- Prisma ORM for schema and migrations.
- Zod (or equivalent) for request and form validation.
- Object storage behind a storage adapter for product and customer-uploaded media.
- Search service abstraction; begin with PostgreSQL text/attribute search and add vector or vision retrieval only when selected and evaluated.

## Application domains
- Catalogue: categories, products, variants, SKUs, attributes and media.
- Inventory: stock locations, on-hand/reserved quantities and immutable movements.
- Discovery: text search, filters, image similarity and file ingestion.
- Shopping: cart, customer profile, address, checkout and orders.
- Localization: locale routing, dictionaries, formatting and translated content.
- Administration: role-based access, catalogue operations, inventory and audit events.
- Integrations: payment, shipping, notifications, AI and storage adapters.

## AI image and file search flow
1. Validate upload type, size and authorization.
2. Store the original in private object storage with a generated identifier.
3. Scan and process the file asynchronously; extract text from supported documents and rows from supported spreadsheets.
4. For images, generate visual embeddings or image descriptors through a replaceable vision provider.
5. Search only against published/eligible catalogue records.
6. Return ranked candidates with product identifiers, match explanations and confidence signals.
7. Let the customer confirm a candidate; AI results never create products, change stock or place orders.
8. Apply retention, deletion and access controls to uploaded customer files.

## Security requirements
- Never expose secret keys in browser bundles or commit them to Git.
- Validate file MIME type, extension and size; treat uploaded content as untrusted.
- Use signed, short-lived access URLs for private media.
- Apply authentication and role-based authorization to admin operations.
- Rate-limit search and upload endpoints.
- Record privileged changes and inventory movements in an audit trail.
- Define privacy notice, retention period and deletion workflow before enabling customer uploads.

## Deployment shape
A single web application can initially serve the storefront and protected admin routes. PostgreSQL and object storage are managed services. Background processing for file extraction, image embedding and notifications should use a queue/worker when those capabilities are implemented.

## Architecture decision status
This is a proposed baseline. Hosting provider, AI/vision vendor, storage vendor, payment gateway and shipping provider remain open decisions.
