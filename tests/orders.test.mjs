import test from "node:test";
import assert from "node:assert/strict";
import {
  placeOrder,
  readOrders,
  deleteOrder,
  STORAGE_KEY,
} from "../public/orders.js";
const storage = () => {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
  };
};
const choice = { size: "M", quantity: "2", pairing: "Navy" };
test("save and reload preserves exact reference, total and choices", () => {
  const s = storage();
  const order = placeOrder(s, choice);
  assert.equal(order.totalCents, 5600);
  assert.deepEqual(readOrders(s), [order]);
  assert.equal(order.demoName, "Demo Student");
});
test("invalid size and quantity never write orders", () => {
  for (const changed of [
    { size: "" },
    { quantity: 0 },
    { quantity: 11 },
    { quantity: 1.5 },
    { quantity: "" },
    { pairing: "fake" },
  ]) {
    const s = storage();
    assert.throws(() => placeOrder(s, { ...choice, ...changed }));
    assert.deepEqual(readOrders(s), []);
  }
});
test("separate orders have different references", () => {
  const s = storage();
  assert.notEqual(
    placeOrder(s, choice).reference,
    placeOrder(s, choice).reference,
  );
});
test("corrupted history is not overwritten", () => {
  const s = storage();
  s.setItem(STORAGE_KEY, "broken");
  assert.throws(() => placeOrder(s, choice));
  assert.equal(s.getItem(STORAGE_KEY), "broken");
});
test("tampered totals are refused", () => {
  const s = storage();
  const order = placeOrder(s, choice);
  s.setItem(STORAGE_KEY, JSON.stringify([{ ...order, totalCents: 1 }]));
  assert.throws(() => readOrders(s));
});
test("storage failure is reported to caller", () => {
  const s = {
    getItem: () => null,
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.throws(() => placeOrder(s, choice), /blocked/);
});

test("deleting one order preserves the others and survives reading again", () => {
  const s = storage();
  const first = placeOrder(s, choice);
  const second = placeOrder(s, { ...choice, quantity: "1" });
  assert.equal(deleteOrder(s, first.reference), true);
  assert.deepEqual(readOrders(s), [second]);
  assert.equal(deleteOrder(s, first.reference), false);
  assert.equal(deleteOrder(s, second.reference), true);
  assert.deepEqual(readOrders(s), []);
});
test("failed or corrupt storage never reports a successful deletion", () => {
  const s = storage();
  const order = placeOrder(s, choice);
  const blocked = {
    ...s,
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.throws(() => deleteOrder(blocked, order.reference), /blocked/);
  assert.deepEqual(readOrders(s), [order]);
  s.setItem(STORAGE_KEY, "broken");
  assert.throws(() => deleteOrder(s, order.reference));
  assert.equal(s.getItem(STORAGE_KEY), "broken");
});
