import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as mediaRef } from './media';
import { ref as optionRef } from './option';
import { ref as statusRef } from './status';
import { ref as variationRef } from './variation';

const product: SchemaObject = {
  type: 'object',
  properties: {
    id: {
      type: 'string',
      description: 'The product identifier.',
      example: '7c1e0f3a-0000-4000-8000-000000000001',
    },
    marketplace: {
      type: 'string',
      description: 'The marketplace the product comes from: `OWN` (created by the organization) or `SHOPIFY` (integrated). Only OWN products can be changed through the API.',
      example: 'OWN',
    },
    externalId: {
      type: 'string',
      description: 'The product identifier in the client system.',
      example: 'SHIRT-001',
    },
    title: {
      type: 'string',
      description: 'The product title.',
      example: 'Basic shirt',
    },
    shortDescription: {
      type: 'string',
      description: 'The product short description.',
      example: 'Cotton shirt',
    },
    longDescription: {
      type: 'string',
      description: 'The product long description.',
      example: 'Basic cotton shirt, available in several colors.',
    },
    pageUrl: {
      type: 'string',
      description: 'The product page URL.',
      example: 'https://shop.example.com/shirt',
    },
    currency: {
      type: 'string',
      description: 'The currency of the prices.',
      example: 'BRL',
    },
    status: { $ref: statusRef },
    medias: {
      type: 'array',
      description: 'The product medias.',
      items: { $ref: mediaRef },
    },
    options: {
      type: 'array',
      description: 'The product options.',
      items: { $ref: optionRef },
    },
    variations: {
      type: 'array',
      description: 'The product variations.',
      items: { $ref: variationRef },
    },
  },
};

export const ref = createComponentRef(__filename);
export default product;
