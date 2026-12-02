import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const option: SchemaObject = {
  type: 'object',
  properties: {
    id: {
      type: 'string',
      nullable: true,
      description: 'The option identifier.',
      example: '5d1e7a9b-0000-4000-8000-000000000004',
    },
    name: {
      type: 'string',
      nullable: true,
      description: 'The option name.',
      example: 'Color',
    },
    values: {
      type: 'array',
      nullable: true,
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
export default option;
