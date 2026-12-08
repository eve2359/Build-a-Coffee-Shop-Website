const form = document.getElementById("order-form");
const drinkSelect = document.getElementById("drink");
const unitPriceOutput = document.getElementById("unit-price");
const quantityInput = document.getElementById("quantity");
const errorOutput = document.getElementById("order-error");
const totalOutput = document.getElementById("total");
const messageOutput = document.getElementById("message");

function showUnitPrice() {
  const drinkValue = drinkSelect.value;
  unitPriceOutput.textContent = drinkValue === ""
    ? "Unit price: —"
    : `Unit price: $${Number(drinkValue).toFixed(2)} per cup`;
}

function calculateOrder() {
  totalOutput.textContent = "$0.00";
  messageOutput.textContent = "";
  errorOutput.textContent = "";

  const drinkValue = drinkSelect.value;
  if (drinkValue === "") {
    errorOutput.textContent = "Please choose a drink.";
    return;
  }

  const quantityValue = quantityInput.value;
  const price = Number(drinkValue);
  const quantity = Number(quantityValue);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    errorOutput.textContent = "Enter a whole-number quantity from 1 to 10.";
    return;
  }

  const drinkName = drinkSelect.options[drinkSelect.selectedIndex].text;
  const total = price * quantity;

  totalOutput.textContent = `$${total.toFixed(2)}`;
  messageOutput.textContent = `${quantity} × ${drinkName}`;
}

drinkSelect.addEventListener("change", showUnitPrice);
showUnitPrice();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  calculateOrder();
});
