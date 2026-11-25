// tslint:disable:max-line-length
import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../../../utils/ref';
import { ref as baseRef } from './button-item-base';

const catalogButton: SchemaObject = {
  type: 'object',
  allOf: [{
    $ref: baseRef,
  }],
};

export const ref = createComponentRef(__filename);
export default catalogButton;
