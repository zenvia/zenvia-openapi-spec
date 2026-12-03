import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const media: SchemaObject = {
  type: 'object',
  properties: {
    id: {
      type: 'string',
      nullable: true,
      description: 'The media identifier.',
      example: '3f0c5b2e-0000-4000-8000-000000000003',
    },
    type: {
      type: 'string',
      nullable: true,
      description: 'The media type.',
      example: 'image',
    },
    url: {
      type: 'string',
      nullable: true,
      description: 'The media URL.',
      example: 'https://cdn.example.com/shirt-blue.png',
    },
    main: {
      type: 'boolean',
      description: 'Whether this is the main media.',
      example: true,
    },
  },
};

export const ref = createComponentRef(__filename);
export default media;
