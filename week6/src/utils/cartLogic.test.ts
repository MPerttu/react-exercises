// src/utils/cartLogic.test.ts
import { expect, test } from "vitest";
import { calculateTotal } from "./cartLogic";

test("calculates the sum of normal prices", () => {
  const prices = [10.0, 5.0];
  expect(calculateTotal(prices)).toBe(15.0); // 15€, no discount
});

test("applies a 10% discount if sum is over 20€", () => {
  const prices = [15.0, 10.0]; // Sum is 25€
  expect(calculateTotal(prices)).toBe(22.5); // 25€ - 10% = 22.50€
});

test("returns 0 for an empty cart", () => {
  expect(calculateTotal([])).toBe(0);
});
