import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const optionRequest: SchemaObject = {
  type: 'object',
  additionalProperties: false,
  properties: {
    name: {
      type: 'string',
      description: 'The option name.',
      example: 'Color',
    },
    values: {
      type: 'array',
      description: 'The values the option accepts.',
      items: {
        type: 'string',
      },
      example: [
        'Blue',
        'Red',
      ],
    },
  },
};

export const ref = createComponentRef(__filename);
export default optionRequest;
