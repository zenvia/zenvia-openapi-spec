import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const marketplace: ParameterObject = {
  name: 'marketplace',
  in: 'query',
  required: false,
  description: 'Filter by one or more marketplaces (repeat the parameter for multiple values, e.g. marketplace=OWN&marketplace=SHOPIFY). Without it, products from every marketplace are listed.',
  schema: {
    type: 'array',
    items: {
      type: 'string',
      enum: [
        'OWN',
        'SHOPIFY',
      ],
    },
  },
};

export const ref = createComponentRef(__filename);
export default marketplace;
