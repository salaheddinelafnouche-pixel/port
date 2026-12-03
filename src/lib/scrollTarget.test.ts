import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { elementIdFromHash } from './scrollTarget.ts';

describe('elementIdFromHash', () => {
  it('returns a simple id from the location hash', () => {
    assert.equal(elementIdFromHash('#about-contact'), 'about-contact');
    assert.equal(elementIdFromHash('#approach'), 'approach');
  });

  it('rejects a hash that is not a single element id', () => {
    assert.equal(elementIdFromHash('#foo, body'), null);
    assert.equal(elementIdFromHash('#<img'), null);
    assert.equal(elementIdFromHash('#main:1'), null);
    assert.equal(elementIdFromHash('#'), null);
    assert.equal(elementIdFromHash(''), null);
    assert.equal(elementIdFromHash('#123'), null);
  });
});
