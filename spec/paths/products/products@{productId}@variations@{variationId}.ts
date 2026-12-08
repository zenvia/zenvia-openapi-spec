import { PathItemObject, OperationObject } from 'openapi3-ts';
import { ref as productId } from '../../components/parameters/products/productId';
import { ref as variationId } from '../../components/parameters/products/variationId';
import { ref as errorResponseRef } from '../../components/responses/error';
import { ref as variationRef } from '../../components/schemas/products/variation';
import { ref as variationPatchRequestRef } from '../../components/schemas/products/variation-patch-request';

const get: OperationObject = {
  summary: 'Retrieve a variation',
  description: 'Retrieve a variation of a product by its id.',
  tags: [
    'Products',
  ],
  responses: {
    '200': {
      description: 'Variation retrieved successfully.',
      content: {
        'application/json': {
          schema: { $ref: variationRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const patch: OperationObject = {
  summary: 'Update a variation',
  description: 'Update only the informed fields of a variation. Only variations of OWN products can be changed.',
  tags: [
    'Products',
  ],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: { $ref: variationPatchRequestRef },
      },
    },
  },
  responses: {
    '200': {
      description: 'Variation updated successfully.',
      content: {
        'application/json': {
          schema: { $ref: variationRef },
        },
      },
    },
    default: { $ref: errorResponseRef },
  },
};

const remove: OperationObject = {
  summary: 'Remove a variation',
  description: 'Remove a variation of a product. The last variation of a product cannot be removed. Only variations of OWN products can be removed.',
  tags: [
    'Products',
  ],
  responses: {
    '204': {
      description: 'Variation removed successfully.',
    },
    default: { $ref: errorResponseRef },
  },
};

const path: PathItemObject = {
  get,
  patch,
  delete: remove,
  parameters: [
    { $ref: productId },
    { $ref: variationId },
  ],
};

export default path;
