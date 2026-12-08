import { ParameterObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const variationId: ParameterObject = {
  name: 'variationId',
  in: 'path',
  required: true,
  description: 'The variation identifier.',
  schema: {
    type: 'string',
    pattern: '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$',
    example: '9a2b4c6d-0000-4000-8000-000000000002',
  },
};

export const ref = createComponentRef(__filename);
export default variationId;
