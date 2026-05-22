import type { LoaderContext, RawSourceMap } from '@rspack/core';
import flowRemoveTypes from 'flow-remove-types';
import { getOptions } from './options.js';

export const raw = false;

export default function flowLoader(this: LoaderContext, source: string) {
  this.cacheable();
  const callback = this.async();
  const options = getOptions(this);

  // `flow-remove-types` parses synchronously and throws on unsupported syntax
  // (e.g. the new Flow syntax shipped with React Native 0.80+). Without this
  // try/catch the throw escapes before `callback` is ever invoked, so the
  // webpack/rspack loader pipeline never resolves and the build hangs
  // indefinitely (commonly observed as a stall at ~10% progress). Surface the
  // error via `callback(err)` instead so the bundler can report it normally.
  try {
    const result = flowRemoveTypes(source, options);
    const sourceMap = options.pretty ? result.generateMap() : undefined;

    callback(null, result.toString(), sourceMap as RawSourceMap);
  } catch (error) {
    callback(error as Error);
  }
}
