import {
  money,
  UNIT_CENTS,
  readOrders,
  placeOrder,
  deleteOrder,
  validateChoice,
} from "./orders.js";
const form = document.querySelector("#checkout-form");
const stepped = document.body.dataset.flow === "steps";
const choices = document.querySelector("#choices");
const review = document.querySelector("#review");
const confirm = document.querySelector("#confirm-order");
const next = document.querySelector("#review-order");
const back = document.querySelector("#edit-order");
const error = document.querySelector("#checkout-error");
const status = document.querySelector("#order-status");
const summary = document.querySelector("#order-summary");
const total = document.querySelector("#order-total");
const history = document.querySelector("#order-list");
const historyError = document.querySelector("#history-error");
let completed = false;
let currentSavedReference = null;
function choice() {
  return {
    size: form.elements.size.value,
    quantity: form.elements.quantity.value,
    pairing: form.elements.pairing.value,
  };
}
function updateSummary() {
  const value = choice();
  const invalid = validateChoice(value);
  total.textContent =
    Number.isInteger(Number(value.quantity)) &&
    Number(value.quantity) >= 1 &&
    Number(value.quantity) <= 10
      ? money(Number(value.quantity) * UNIT_CENTS)
      : "Choose a valid quantity";
  summary.textContent = invalid
    ? "Choose a size and valid quantity to review your order."
    : `${value.quantity} white T-shirt${Number(value.quantity) === 1 ? "" : "s"} · Size ${value.size}${value.pairing ? ` · Styling idea: ${value.pairing} trousers` : ""}`;
  const preview = document.querySelector("#pairing-preview");
  preview.hidden = !value.pairing;
  preview.textContent = value.pairing
    ? `Outfit idea: white tee with ${value.pairing.toLowerCase()} trousers. Trousers are not part of this demo order.`
    : "";
}
function showHistory() {
  history.replaceChildren();
  try {
    const orders = readOrders(localStorage);
    historyError.textContent = "";
    document.querySelector("#empty-history").hidden = orders.length > 0;
    for (const order of orders.toReversed()) {
      const item = document.createElement("li");
      const heading = document.createElement("strong");
      heading.textContent = order.reference;
      const detail = document.createElement("p");
      detail.textContent = `${order.quantity} white T-shirt${order.quantity === 1 ? "" : "s"} · Size ${order.size} · ${money(order.totalCents)} · ${order.demoName}${order.pairing ? ` · ${order.pairing} trousers styling idea` : ""}`;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Delete saved order";
      remove.setAttribute(
        "aria-label",
        `Delete saved order ${order.reference}`,
      );
      remove.addEventListener("click", () => {
        if (
          !window.confirm(
            `Delete demo order ${order.reference} (${money(order.totalCents)}) from this browser? This cannot be undone. Nothing was charged.`,
          )
        )
          return;
        try {
          deleteOrder(localStorage, order.reference);
          if (currentSavedReference === order.reference) {
            status.textContent =
              "This demo order was deleted from this browser. Nothing was charged.";
            currentSavedReference = null;
          }
          showHistory();
          document.querySelector("#history-status").textContent =
            `Demo order ${order.reference} deleted from this browser.`;
          document.querySelector("#history").focus();
        } catch {
          historyError.textContent =
            "The order could not be deleted. Storage may be blocked or damaged. No deletion was confirmed.";
          historyError.focus();
        }
      });
      item.append(heading, detail, remove);
      history.append(item);
    }
  } catch {
    document.querySelector("#empty-history").hidden = true;
    historyError.textContent =
      "Saved orders are unavailable. Storage may be blocked or saved data may be damaged. No saved data has been overwritten.";
  }
}
function showError(message) {
  error.textContent = message;
  error.hidden = false;
  error.focus();
}
form.addEventListener("input", () => {
  error.hidden = true;
  updateSummary();
});
next.addEventListener("click", () => {
  const invalid = validateChoice(choice());
  if (invalid) return showError(invalid);
  choices.hidden = true;
  review.hidden = false;
  next.hidden = true;
  back.hidden = false;
  document.querySelector("#review-heading").focus();
});
back.addEventListener("click", () => {
  choices.hidden = false;
  review.hidden = true;
  next.hidden = false;
  back.hidden = true;
  form.elements.size.focus();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (completed) return;
  if (stepped && review.hidden) {
    next.click();
    return;
  }
  const invalid = validateChoice(choice());
  if (invalid) return showError(invalid);
  try {
    const order = placeOrder(localStorage, choice());
    completed = true;
    currentSavedReference = order.reference;
    error.hidden = true;
    const savedHeading = document.createElement("h2");
    savedHeading.textContent = "Your demo order is saved";
    const savedReference = document.createElement("p");
    savedReference.textContent = `Order reference: ${order.reference}`;
    const savedTotal = document.createElement("p");
    savedTotal.className = "total";
    savedTotal.textContent = `Total: ${money(order.totalCents)}`;
    const savedNote = document.createElement("p");
    savedNote.textContent =
      "You're finished. Nothing was charged. Your order is saved in this browser. Reload and find the same reference and total in Order history.";
    const historyLink = document.createElement("a");
    historyLink.href = "#history";
    historyLink.textContent = "View saved order in history";
    status.replaceChildren(
      savedHeading,
      savedReference,
      savedTotal,
      savedNote,
      historyLink,
    );
    choices.hidden = true;
    review.hidden = true;
    next.hidden = true;
    confirm.disabled = true;
    form.querySelectorAll("select, input").forEach((field) => {
      field.disabled = true;
    });
    back.hidden = true;
    document.querySelector("#new-order").hidden = false;
    showHistory();
    status.focus();
  } catch {
    showError(
      "Your order could not be saved. Browser storage may be blocked, full or damaged. Nothing was charged. Resolve storage access before trying again.",
    );
  }
});
document.querySelector("#new-order").addEventListener("click", () => {
  completed = false;
  currentSavedReference = null;
  form.reset();
  form.querySelectorAll("select, input").forEach((field) => {
    field.disabled = false;
  });
  confirm.disabled = false;
  status.textContent = "";
  choices.hidden = false;
  review.hidden = stepped;
  next.hidden = !stepped;
  back.hidden = true;
  document.querySelector("#new-order").hidden = true;
  updateSummary();
  form.elements.size.focus();
});
choices.hidden = false;
review.hidden = stepped;
next.hidden = !stepped;
back.hidden = true;
updateSummary();
showHistory();
