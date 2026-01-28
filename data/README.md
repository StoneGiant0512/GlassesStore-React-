# Seed data

## Product schema (Firestore `products` collection)

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | ✓ | Product name |
| `name_lower` | string | ✓ | Lowercase of `name` (used for search) |
| `brand` | string | ✓ | Brand name |
| `price` | number | ✓ | Price (USD, integer) |
| `maxQuantity` | number | ✓ | Max purchasable quantity |
| `description` | string | ✓ | Product description |
| `keywords` | string[] | ✓ | Search keywords (min 1) |
| `sizes` | number[] | ✓ | Available sizes in mm (min 1; first is default) |
| `availableColors` | string[] | ✓ | Hex colors (min 1) |
| `image` | string | ✓ | Thumbnail image URL |
| `imageCollection` | `{ id, url }[]` | ✓ | Gallery images (can be empty) |
| `isFeatured` | boolean | | Shown on /featured and home |
| `isRecommended` | boolean | | Shown on /recommended and product page |
| `dateAdded` | number | ✓ | Timestamp (ms) |
| `quantity` | number | | Default 1 |

## Files

- **`seed-products.json`** – Array of fake products. Edit this to add or change seed data, then run `yarn seed`.

## Usage

See project [README](../README.md) → “Seed fake product data”.
