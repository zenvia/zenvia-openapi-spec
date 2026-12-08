import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as mediaRef } from './media';
import { ref as optionValueRef } from './option-value';
import { ref as statusRef } from './status';

const variation: SchemaObject = {
  type: 'object',
  properties: {
    id: {
      type: 'string',
      description: 'The variation identifier.',
      example: '9a2b4c6d-0000-4000-8000-000000000002',
    },
    externalId: {
      type: 'string',
      description: 'The variation identifier in the client system.',
      example: 'SHIRT-001-BLUE-M',
    },
    title: {
      type: 'string',
      description: 'The variation title.',
      example: 'Blue shirt M',
    },
    shortDescription: {
      type: 'string',
      description: 'The short description of the product.',
      example: 'Cotton shirt',
    },
    longDescription: {
      type: 'string',
      description: 'The long description of the product.',
      example: 'Basic cotton shirt, available in several colors.',
    },
    url: {
      type: 'string',
      description: 'The variation page URL.',
      example: 'https://shop.example.com/shirt?color=blue',
    },
    imageUrl: {
      type: 'string',
      description: 'The URL of the main image of the variation.',
      example: 'https://cdn.example.com/shirt-blue.png',
    },
    medias: {
      type: 'array',
      description: 'The variation medias.',
      items: { $ref: mediaRef },
    },
    sku: {
      type: 'string',
      description: 'The variation SKU.',
      example: 'SHIRT-BLUE-M',
    },
    quantityStock: {
      type: 'integer',
      format: 'int32',
      description: 'The quantity in stock.',
      example: 10,
    },
    price: {
      type: 'integer',
      format: 'int64',
      description: 'The price, in cents.',
      example: 4990,
    },
    status: { $ref: statusRef },
    optionValues: {
      type: 'array',
      description: 'The option values of this variation.',
      items: { $ref: optionValueRef },
    },
  },
};

export const ref = createComponentRef(__filename);
export default variation;
