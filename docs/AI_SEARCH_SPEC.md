# AI Image and File Search Specification

## Supported customer inputs (planned)
- Product photograph: JPG, PNG and WebP.
- Shopping or gift list: CSV and XLSX.
- Product reference list: plain text and supported PDF documents.
- Text query: product name, SKU, category, material, finish or descriptive terms.

The exact formats, maximum file size and processing limits must be configurable and published to customers.

## Processing pipeline
Upload API -> validation -> private object storage -> malware/content scanning -> extraction or image processing -> search index -> ranked catalogue candidates -> customer confirmation.

## Search modes
1. Text: keyword and structured attribute search.
2. Image: visual similarity against approved product images.
3. File: extract rows, product names, SKUs or descriptions, then resolve each line against the catalogue.
4. Hybrid: combine text, attributes and visual similarity where available.

## Result contract
Each result should include product ID, SKU when available, product title, variant, current published price, stock status, matched input and a confidence/relevance indicator. Explain that similarity is not a guarantee of exact identity.

## Privacy and safety
- Private by default; customer uploads are not public catalogue assets.
- Do not use customer uploads to train third-party models unless the customer has explicitly consented and the applicable provider terms permit it.
- Delete temporary files according to a documented retention policy.
- Avoid logging raw document contents or sensitive personal information.
- Reject unsupported, oversized or suspicious files with clear user-facing errors.

## Release strategy
Start with text and structured file matching. Add image embeddings after the catalogue has sufficient consistent imagery and a chosen provider has passed relevance, cost, privacy and latency evaluation.
