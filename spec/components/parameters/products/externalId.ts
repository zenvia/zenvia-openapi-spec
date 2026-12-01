import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const externalId: ParameterObject = {
  name: 'externalId',
  in: 'query',
  required: false,
  description: 'Filter by the product identifier in the client system.',
  schema: {
    type: 'string',
  },
};

export const ref = createComponentRef(__filename);
export default externalId;
