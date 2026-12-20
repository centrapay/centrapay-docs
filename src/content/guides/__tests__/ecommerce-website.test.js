import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const guidePath = path.resolve(__dirname, '..', 'ecommerce-website.mdoc');
const guide = fs.readFileSync(guidePath, 'utf8');

describe('ecommerce guide sample backend', () => {
  it('does not mass-assign the browser request body into the Centrapay request', () => {
    expect(guide).not.toContain('...req.body');
  });

  it('pins configId and derives the payment value from server-side order state', () => {
    expect(guide).toContain('const createPaymentRequestFields = new Set([');
    expect(guide).toContain('configId: CENTRAPAY_MERCHANT_CONFIG_ID');
    expect(guide).toContain('value: { amount: order.totalAmount, currency: order.currency }');
    expect(guide).toContain('externalRef: order.id');
  });

  it('does not send client-controlled amounts in the browser examples', () => {
    expect(guide).not.toMatch(/value:\s*\{\s*amount:\s*['"]100['"]/);
    expect(guide).toContain('orderId: \'order-123\'');
  });

  it('verifies the paid amount and merchant config before fulfilment', () => {
    expect(guide).toContain('paymentRequest.status === \'paid\'');
    expect(guide).toContain('paymentRequest.configId === CENTRAPAY_MERCHANT_CONFIG_ID');
    expect(guide).toContain('paymentRequest.value?.amount === order.totalAmount');
  });
});
