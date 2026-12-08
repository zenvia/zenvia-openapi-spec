import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const page: ParameterObject = {
  name: 'page',
  in: 'query',
  required: false,
  description: 'The page number to retrieve (1-based).',
  schema: {
    type: 'integer',
    minimum: 1,
    default: 1,
  },
};

export const ref = createComponentRef(__filename);
export default page;
