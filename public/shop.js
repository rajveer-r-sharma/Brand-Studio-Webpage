"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const bagTotal = document.querySelector("#bag-total");
  const unitPriceCents = 2800;
  const money = (cents) => `$${(cents / 100).toFixed(2)} USD`;
  const clearBag = document.querySelector("#clear-bag");
  const sizes = ["S", "M", "L", "XL"];
  const bag = [];

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
    bagTotal.textContent = money(bag.length * unitPriceCents);
    clearBag.disabled = bag.length === 0;
    bagItems.replaceChildren();
    const quantities = new Map();
    for (const entry of bag) {
      quantities.set(entry, (quantities.get(entry) || 0) + 1);
    }
    for (const [entry, quantity] of quantities) {
      const [size, color] = entry.split("/");
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${size} · Quantity ${quantity} · ${money(unitPriceCents)} each · Subtotal ${money(quantity * unitPriceCents)}`;
      if (color) item.append(` · Styling idea: ${color} trousers`);
      bagItems.append(item);
    }
  };

  const look = document.querySelector("#look");
  let pairing = "";
  document.querySelectorAll('input[name="pairing"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      pairing = radio.value;
      look.hidden = false;
      look.querySelector(".outfit-trousers").src =
        pairing === "Black"
          ? "assets/trousers-black.svg"
          : "assets/trousers-navy.svg";
      document.querySelector("#look-caption").textContent =
        `White tee with ${pairing.toLowerCase()} trousers`;
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    bag.push(`${selected.value}/${pairing}`);
    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your demo bag has ${bag.length} ${itemWord}. Demo total: ${money(bag.length * unitPriceCents)}.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  clearBag.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });
})();
