import { describe, it, expect } from "vitest";
import crypto from "crypto";
import { calculateOrderTotals } from "../pricing";
import {
  verifyRazorpaySignature,
  verifyRazorpayWebhookSignature,
} from "../razorpay";

describe("Pricing & Stock Validation", () => {
  it("calculates subtotal and applies flat shipping below threshold", () => {
    const res = calculateOrderTotals([
      { variantId: "v1", quantity: 1, unitPriceInr: 1450, stock: 10 },
    ]);
    expect(res.subtotalInr).toBe(1450);
    expect(res.shippingInr).toBe(149);
    expect(res.totalInr).toBe(1599);
  });

  it("applies complimentary shipping at or above ₹2,999", () => {
    const res = calculateOrderTotals([
      { variantId: "v1", quantity: 2, unitPriceInr: 2150, stock: 10 },
    ]);
    expect(res.subtotalInr).toBe(4300);
    expect(res.shippingInr).toBe(0);
    expect(res.totalInr).toBe(4300);
  });

  it("throws on insufficient stock", () => {
    expect(() =>
      calculateOrderTotals([
        { variantId: "v1", quantity: 5, unitPriceInr: 2000, stock: 2 },
      ])
    ).toThrow("Insufficient stock");
  });
});

describe("Razorpay Signature Verification", () => {
  it("verifies valid HMAC-SHA256 payment signature", () => {
    const secret = "test_secret_123";
    const orderId = "order_ABC";
    const paymentId = "pay_XYZ";
    const sig = crypto
      .createHmac("sha256", secret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    expect(
      verifyRazorpaySignature({
        razorpayOrderId: orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: sig,
        secretOverride: secret,
      })
    ).toBe(true);
  });

  it("rejects tampered payment signature", () => {
    expect(
      verifyRazorpaySignature({
        razorpayOrderId: "order_ABC",
        razorpayPaymentId: "pay_XYZ",
        razorpaySignature: "invalid_sig_000",
        secretOverride: "test_secret_123",
      })
    ).toBe(false);
  });

  it("verifies valid webhook signature", () => {
    const secret = "wh_secret_456";
    const payload = JSON.stringify({ event: "payment.captured" });
    const sig = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    expect(verifyRazorpayWebhookSignature(payload, sig, secret)).toBe(true);
  });
});
