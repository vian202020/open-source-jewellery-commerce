# Product Import Template

Use one row per sellable SKU. Repeat product-level fields for each variant row, or normalize before import.

| Field | Required | Example / rule |
|---|---|---|
| product_slug | Yes | stable-lavender-earrings |
| category_slug | Yes | earrings |
| name_en | Yes | Product name in English |
| name_ta | Recommended | Tamil product name |
| name_hi | Recommended | Hindi product name |
| description_en | Recommended | Accurate product details |
| description_ta | Optional | Human-reviewed translation |
| description_hi | Optional | Human-reviewed translation |
| sku | Yes | Unique SKU per variant |
| finish | Yes | gold-tone / silver-tone / other |
| material | If known | Only supplier-supported claims |
| material_verified | Yes | true only after evidence review |
| attributes_json | Yes | JSON object, e.g. size/design |
| price_inr | Yes | INR amount, imported as paise |
| image_urls | Recommended | Approved product image URLs |
| stock_location | Yes | Warehouse/location code |
| opening_stock | Yes | Non-negative integer |
| reorder_level | Recommended | Non-negative integer |
| status | Yes | DRAFT until content and claims reviewed |

Do not upload fabricated product data or supplier claims. Keep supplier cost and margin in a restricted administrative import, never in customer-facing catalogue files.
