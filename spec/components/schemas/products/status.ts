import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../utils/ref';

const status: SchemaObject = {
  type: 'string',
  description: 'The status.',
  enum: [
    'ACTIVE',
    'INACTIVE',
    'REMOVED',
  ],
  example: 'ACTIVE',
};

export const ref = createComponentRef(__filename);
export default status;
