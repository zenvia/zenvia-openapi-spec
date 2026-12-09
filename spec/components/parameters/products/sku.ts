import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const sku: ParameterObject = {
  name: 'sku',
  in: 'query',
  required: false,
  description: 'Filter by the variation SKU.',
  schema: {
    type: 'string',
  },
};

export const ref = createComponentRef(__filename);
export default sku;
