import { PathItemObject, OperationObject } from 'openapi3-ts';
import { ref as externalId } from '../../components/parameters/products/externalId';
import { ref as marketplace } from '../../components/parameters/products/marketplace';
import { ref as page } from '../../components/parameters/products/page';
import { ref as size } from '../../components/parameters/products/size';
import { ref as sku } from '../../components/parameters/products/sku';
import { ref as status } from '../../components/parameters/products/status';
import { ref as variationStatus } from '../../components/parameters/products/variationStatus';
import { ref as errorResponseRef } from '../../components/responses/error';
import { ref as productRef } from '../../components/schemas/products/product';
import { ref as productCreateRequestRef } from '../../components/schemas/products/product-create-request';

const get: OperationObject = {
  summary: 'List products',
  description: 'List the products of the organization, from every marketplace (OWN and SHOPIFY) unless filtered. Each product comes with its variations, filtered by `variationStatus`.',
  tags: [
    'Products',
  ],
  parameters: [
    { $ref: page },
    { $ref: size },
    { $ref: marketplace },
    { $ref: status },
    { $ref: sku },
    { $ref: variationStatus },
    { $ref: externalId },
  ],
  responses: {
    '200': {
      description: 'Products listed successfully.',
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: { $ref: productRef },
          },
        },
      },
      headers: {
        'x-total': {
          schema: {
            description: 'The total number of products matching the filters.',
            type: 'string',
            example: '42',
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
  summary: 'Create a product',
  description: 'Create a product, with at least one variation. Products created through the API always belong to the OWN marketplace.',
  tags: [
    'Products',
  ],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: productCreateRequestRef },
      },
    },
  },
  responses: {
    '201': {
      description: 'Product created successfully.',
      content: {
        'application/json': {
          schema: { $ref: productRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const path: PathItemObject = {
  get,
  post,
};

export default path;
