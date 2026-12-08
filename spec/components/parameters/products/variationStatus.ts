import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';
import { ref as statusRef } from '../../schemas/products/status';

const variationStatus: ParameterObject = {
  name: 'variationStatus',
  in: 'query',
  required: false,
  description: 'Filter the variations returned in each product by one or more statuses (repeat the parameter for multiple values, e.g. variationStatus=ACTIVE&variationStatus=INACTIVE). It does not remove products from the list. Without it, every variation is returned.',
  schema: {
    type: 'array',
    items: { $ref: statusRef },
  },
};

export const ref = createComponentRef(__filename);
export default variationStatus;
