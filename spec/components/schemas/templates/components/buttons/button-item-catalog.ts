// tslint:disable:max-line-length
import { SchemaObject } from 'openapi3-ts';
import { createComponentRef } from '../../../../../../utils/ref';
import { ref as baseRef } from './button-item-base';

const catalogButton: SchemaObject = {
  type: 'object',
  description: 'Must be the only button of the template, and is only allowed for templates in the MARKETING category and without a header.',
  allOf: [{
    $ref: baseRef,
  }],
};

export const ref = createComponentRef(__filename);
export default catalogButton;
