import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const optionValueRequest: SchemaObject = {
  type: 'object',
  additionalProperties: false,
  required: [
    'name',
    'value',
  ],
  properties: {
    name: {
      type: 'string',
      description: 'The option name, as declared in the product options.',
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
export default optionValueRequest;
