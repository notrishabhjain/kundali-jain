import * as R from 'react/jsx-runtime';
import { jsx as one, jsxs as many } from './jsx-runtime';

export type { JSX } from 'react';
export const Fragment = R.Fragment;
/** The dev transform says whether the children were written out one by one. */
export const jsxDEV = (type: never, p: never, key: string | undefined, isStatic: boolean) =>
  (isStatic ? many : one)(type, p, key);
