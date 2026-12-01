import { PathItemObject, OperationObject } from 'openapi3-ts';
import { ref as productId } from '../../components/parameters/products/productId';
import { ref as errorResponseRef } from '../../components/responses/error';
import { ref as productRef } from '../../components/schemas/products/product';
import { ref as productPatchRequestRef } from '../../components/schemas/products/product-patch-request';
import { ref as productReplaceRequestRef } from '../../components/schemas/products/product-replace-request';

const get: OperationObject = {
  summary: 'Retrieve a product',
  description: 'Retrieve a product, with its variations, by its id.',
  tags: [
    'Products',
  ],
  responses: {
    '200': {
      description: 'Product retrieved successfully.',
      content: {
        'application/json': {
          schema: { $ref: productRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const put: OperationObject = {
  summary: 'Replace a product',
  description: 'Replace a product and its variations. Only OWN products can be changed.',
  tags: [
    'Products',
  ],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: productReplaceRequestRef },
      },
    },
  },
  responses: {
    '200': {
      description: 'Product replaced successfully.',
      content: {
        'application/json': {
          schema: { $ref: productRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const patch: OperationObject = {
  summary: 'Update a product',
  description: 'Update only the informed fields of a product. Variations are changed through their own endpoints. Only OWN products can be changed.',
  tags: [
    'Products',
  ],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: productPatchRequestRef },
      },
    },
  },
  responses: {
    '200': {
      description: 'Product updated successfully.',
      content: {
        'application/json': {
          schema: { $ref: productRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const remove: OperationObject = {
  summary: 'Remove a product',
  description: 'Remove a product and its variations. Only OWN products can be removed.',
  tags: [
    'Products',
  ],
  responses: {
    '204': {
      description: 'Product removed successfully.',
    },
    default: { $ref: errorResponseRef },
  },
};

const path: PathItemObject = {
  get,
  put,
  patch,
  delete: remove,
  parameters: [
    { $ref: productId },
  ],
};

export default path;
