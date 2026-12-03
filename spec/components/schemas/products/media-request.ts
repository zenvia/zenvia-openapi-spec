import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const mediaRequest: SchemaObject = {
  type: 'object',
  additionalProperties: false,
  properties: {
    type: {
      type: 'string',
      description: 'The media type.',
      example: 'image',
    },
    url: {
      type: 'string',
      description: 'The media URL.',
      example: 'https://cdn.example.com/shirt-blue.png',
    },
    main: {
      type: 'boolean',
      description: 'Whether this is the main media. When none is main, the first one becomes the main media.',
      example: true,
    },
  },
};

export const ref = createComponentRef(__filename);
export default mediaRequest;
