import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, applyDiscount } from "../src/cart.js";

test("subtotal adds up price times quantity", () => {
  const items = [
    { price: 10, quantity: 2 },
    { price: 5, quantity: 1 },
  ];
  assert.equal(subtotal(items), 25);
});

test("subtotal returns 0 for an empty cart", () => {
  assert.equal(subtotal([]), 0);
});

test("applyDiscount takes off the percentage", () => {
  assert.equal(applyDiscount(50, 10), 45);
});

test("applyDiscount rejects invalid percentages", () => {
  assert.throws(() => applyDiscount(50, 120));
  assert.throws(() => applyDiscount(50, -5));
});
