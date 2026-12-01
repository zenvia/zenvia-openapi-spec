import { PathItemObject, OperationObject } from 'openapi3-ts';
import { ref as page } from '../../components/parameters/products/page';
import { ref as productId } from '../../components/parameters/products/productId';
import { ref as size } from '../../components/parameters/products/size';
import { ref as sku } from '../../components/parameters/products/sku';
import { ref as status } from '../../components/parameters/products/status';
import { ref as errorResponseRef } from '../../components/responses/error';
import { ref as variationRef } from '../../components/schemas/products/variation';
import { ref as variationCreateRequestRef } from '../../components/schemas/products/variation-create-request';

const get: OperationObject = {
  summary: 'List the variations of a product',
  description: 'List the variations of a product.',
  tags: [
    'Products',
  ],
  parameters: [
    { $ref: page },
    { $ref: size },
    { $ref: status },
    { $ref: sku },
  ],
  responses: {
    '200': {
      description: 'Variations listed successfully.',
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: { $ref: variationRef },
          },
        },
      },
      headers: {
        'x-total': {
          schema: {
            description: 'The total number of variations matching the filters.',
            type: 'string',
            example: '3',
          },
        },
        'x-page': {
          schema: {
            description: 'The page number that was applied.',
            type: 'string',
            example: '1',
          },
        },
        'x-page-size': {
          schema: {
            description: 'The page size that was applied.',
            type: 'string',
            example: '20',
          },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const post: OperationObject = {
  summary: 'Create a variation',
  description: 'Add a variation to a product. Only OWN products can be changed.',
  tags: [
    'Products',
  ],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: variationCreateRequestRef },
      },
    },
  },
  responses: {
    '201': {
      description: 'Variation created successfully.',
      content: {
        'application/json': {
          schema: { $ref: variationRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const path: PathItemObject = {
  get,
  post,
  parameters: [
    { $ref: productId },
  ],
};

export default path;
