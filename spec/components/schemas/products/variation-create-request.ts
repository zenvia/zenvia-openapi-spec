import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as mediaRequestRef } from './media-request';
import { ref as optionValueRequestRef } from './option-value-request';
import { ref as statusRef } from './status';

const variationCreateRequest: SchemaObject = {
  type: 'object',
  additionalProperties: false,
  required: [
    'externalId',
    'price',
  ],
  properties: {
    externalId: {
      type: 'string',
      description: 'The variation identifier in the client system.',
      example: 'SHIRT-001-BLUE-M',
    },
    sku: {
      type: 'string',
      description: 'The variation SKU.',
      example: 'SHIRT-BLUE-M',
    },
    title: {
      type: 'string',
      description: 'The variation title.',
      example: 'Blue shirt M',
    },
    price: {
      type: 'integer',
      format: 'int64',
      description: 'The price, in cents. `0` is accepted.',
      example: 4990,
    },
    url: {
      type: 'string',
      description: 'The variation page URL.',
      example: 'https://shop.example.com/shirt?color=blue',
    },
    quantityStock: {
      type: 'integer',
      format: 'int32',
      description: 'The quantity in stock.',
      example: 10,
    },
    status: { $ref: statusRef },
    optionValues: {
      type: 'array',
      description: 'The option values of this variation.',
      items: { $ref: optionValueRequestRef },
    },
    medias: {
      type: 'array',
      description: 'The variation medias.',
      items: { $ref: mediaRequestRef },
    },
  },
};

export const ref = createComponentRef(__filename);
export default variationCreateRequest;
