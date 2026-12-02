import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as statusRef } from '../../schemas/products/status';

const status: ParameterObject = {
  name: 'status',
  in: 'query',
  required: false,
  description: 'Filter by the product status.',
  schema: { $ref: statusRef },
};

export const ref = createComponentRef(__filename);
export default status;
