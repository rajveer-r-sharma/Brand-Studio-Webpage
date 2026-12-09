export const STORAGE_KEY = "classStapleDemoOrdersV1";
export const UNIT_CENTS = 2800;
export const money = (cents) => `$${(cents / 100).toFixed(2)}`;
export function validateChoice({ size, quantity, pairing }) {
  if (!["S", "M", "L", "XL"].includes(size))
    return "Choose a size before continuing.";
  if (
    !Number.isInteger(Number(quantity)) ||
    Number(quantity) < 1 ||
    Number(quantity) > 10 ||
    String(quantity).trim() === ""
  )
    return "Choose a whole-number quantity from 1 to 10.";
  if (!["", "Navy", "Black"].includes(pairing))
    return "Choose one of the listed styling options.";
  return "";
}
export function validOrder(order) {
  return Boolean(
    order &&
    typeof order === "object" &&
    typeof order.reference === "string" &&
    /^CS-[a-f0-9-]{36}$/.test(order.reference) &&
    typeof order.createdAt === "string" &&
    Number.isFinite(Date.parse(order.createdAt)) &&
    order.demoName === "Demo Student" &&
    !validateChoice(order) &&
    typeof order.quantity === "number" &&
    order.unitCents === UNIT_CENTS &&
    order.totalCents === order.quantity * UNIT_CENTS,
  );
}
export function readOrders(storage) {
  const raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  const orders = JSON.parse(raw);
  if (!Array.isArray(orders) || !orders.every(validOrder))
    throw new Error(
      "Saved demo orders could not be read. No orders were overwritten.",
    );
  return orders;
}
export function placeOrder(storage, choice) {
  const error = validateChoice(choice);
  if (error) throw new Error(error);
  const orders = readOrders(storage);
  const order = {
    reference: `CS-${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
    demoName: "Demo Student",
    size: choice.size,
    quantity: Number(choice.quantity),
    pairing: choice.pairing,
    unitCents: UNIT_CENTS,
    totalCents: UNIT_CENTS * Number(choice.quantity),
  };
  storage.setItem(STORAGE_KEY, JSON.stringify([...orders, order]));
  return order;
}

export function deleteOrder(storage, reference) {
  const orders = readOrders(storage);
  const remaining = orders.filter((order) => order.reference !== reference);
  if (remaining.length === orders.length) return false;
  storage.setItem(STORAGE_KEY, JSON.stringify(remaining));
  return true;
}
