Manage the product catalog of the organization: products and their variations.

## Marketplaces

Products can be read from every marketplace: `OWN` (created by the organization, through the API or the platform) and `SHOPIFY` (synchronized from an integrated store). Only `OWN` products can be created, changed or removed: a product created through the API is always `OWN`, and a write on an integrated product fails with `INTEGRATED_PRODUCT_READ_ONLY`.

## Variations

Every product has at least one variation. A variation is identified by its `externalId` and by its combination of option values: `optionValues` is a list of `{ "name", "value" }`, where `name` is one of the product `options`.

Prices are integers, in cents.

## Medias

Products and variations accept a list of `medias`. Every media must have a `url`, and only images are supported (`type` `IMAGE`, or no `type`). The image is copied to the ZENVIA storage, so the `url` must be publicly reachable. When no media is marked as `main`, the first one becomes the main media.

## Lists

Lists are paginated with `page` (starting at 1) and `size` (default 20, max 100). The total of results is returned in the `x-total` header, and the applied page and page size in `x-page` and `x-page-size`.

The products list returns each product with its variations, like `GET /products/{productId}`. Use `variationStatus` to return only the variations with the given statuses: it filters the variations of each product and does not remove products from the list. To list the variations of a single product, use `GET /products/{productId}/variations`.

## Errors

Errors follow the format described in [Error Handling](#section/Error-Handling). Besides `VALIDATION_ERROR`, the product catalog can respond with these error codes:

- `PRODUCT_NOT_FOUND` - The product does not exist in the organization.
- `VARIATION_NOT_FOUND` - The variation does not exist in the product.
- `DUPLICATE_EXTERNAL_ID` - Another product already has the same `externalId`.
- `DUPLICATE_VARIATION_EXTERNAL_ID` - Another variation already has the same `externalId`.
- `DUPLICATE_OPTION_COMBINATION` - Another variation already has the same option values.
- `OPTION_IN_USE` - The option is used by variations of the product and its values cannot be changed.
- `LAST_VARIATION` - The last variation of a product cannot be removed.
- `INACTIVE_PRODUCT` - A variation cannot be activated while its product is not active.
- `PRODUCT_REMOVED` - The product was removed; `REMOVED` is a final status and the product cannot be changed.
- `INTEGRATED_PRODUCT_READ_ONLY` - The product comes from an integrated marketplace and cannot be changed.
- `MEDIA_UPLOAD_FAILED` - The media storage is temporarily unavailable (status `503`). Try again later.

A `VALIDATION_ERROR` lists the invalid fields in `details`, each one with a `code`, the `path` of the field and a `message`. Besides the field validations, these codes can appear there:

- `INVALID_MEDIA_URL` - The media has no `url`, is not an image, or could not be read from its `url`.
- `TOO_MANY_MEDIAS` - The request has more new medias to store than the limit per request.
