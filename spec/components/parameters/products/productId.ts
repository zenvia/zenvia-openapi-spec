import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const productId: ParameterObject = {
  name: 'productId',
  in: 'path',
  required: true,
  description: 'The product identifier.',
  schema: {
    type: 'string',
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: '7c1e0f3a-0000-4000-8000-000000000001',
  },
};

export const ref = createComponentRef(__filename);
export default productId;
