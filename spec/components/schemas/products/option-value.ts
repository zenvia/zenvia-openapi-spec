import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const optionValue: SchemaObject = {
  type: 'object',
  properties: {
    optionId: {
      type: 'string',
      description: 'The option identifier.',
      example: '5d1e7a9b-0000-4000-8000-000000000004',
    },
    name: {
      type: 'string',
      description: 'The option name.',
      example: 'Color',
    },
    value: {
      type: 'string',
      description: 'The option value of this variation.',
      example: 'Blue',
    },
  },
};

export const ref = createComponentRef(__filename);
export default optionValue;
