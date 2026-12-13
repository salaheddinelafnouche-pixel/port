import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { trustedClientIp } from './contact.ts';

describe('trustedClientIp', () => {
  it('uses the platform client IP instead of a spoofed forwarding header', () => {
    const ip = trustedClientIp(
      {
        'x-forwarded-for': '1.2.3.4, 203.0.113.8',
        'x-real-ip': '203.0.113.8',
      },
      '10.0.0.1',
    );
    assert.equal(ip, '203.0.113.8');
  });

  it('ignores a client-supplied forwarding header when no platform IP is present', () => {
    const ip = trustedClientIp({ 'x-forwarded-for': '1.2.3.4' }, '10.0.0.1');
    assert.equal(ip, '10.0.0.1');
  });

  it('reads the first address from the Vercel forwarding header', () => {
    const ip = trustedClientIp(
      { 'x-vercel-forwarded-for': '198.51.100.4, 10.0.0.1' },
      '10.0.0.1',
    );
    assert.equal(ip, '198.51.100.4');
  });

  it('skips a blank platform IP and still ignores the spoofed header', () => {
    const ip = trustedClientIp(
      { 'x-real-ip': '   ', 'x-forwarded-for': '1.2.3.4' },
      '10.0.0.1',
    );
    assert.equal(ip, '10.0.0.1');
  });

  it('returns unknown when nothing identifies the client', () => {
    assert.equal(trustedClientIp({}), 'unknown');
  });
});
