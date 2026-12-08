import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as mediaRequestRef } from './media-request';
import { ref as optionRequestRef } from './option-request';
import { ref as statusRef } from './status';
import { ref as variationCreateRequestRef } from './variation-create-request';

const productCreateRequest: SchemaObject = {
  type: 'object',
  additionalProperties: false,
  required: [
    'externalId',
    'title',
    'shortDescription',
    'currency',
    'variations',
  ],
  properties: {
    externalId: {
      type: 'string',
      description: 'The product identifier in the client system.',
      example: 'SHIRT-001',
    },
    title: {
      type: 'string',
      pattern: '\\S',
      description: 'The product title. It cannot be blank.',
      example: 'Basic shirt',
    },
    shortDescription: {
      type: 'string',
      pattern: '\\S',
      description: 'The product short description. It cannot be blank.',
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
      pattern: '\\S',
      description: 'The currency of the prices. It cannot be blank.',
      example: 'BRL',
    },
    status: { $ref: statusRef },
    medias: {
      type: 'array',
      description: 'The product medias.',
      items: { $ref: mediaRequestRef },
    },
    options: {
      type: 'array',
      description: 'The product options.',
      items: { $ref: optionRequestRef },
    },
    variations: {
      type: 'array',
      description: 'The product variations.',
      minItems: 1,
      items: { $ref: variationCreateRequestRef },
    },
  },
};

export const ref = createComponentRef(__filename);
export default productCreateRequest;
