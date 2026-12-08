const form = document.getElementById("order-form");
const drinkSelect = document.getElementById("drink");
const quantityInput = document.getElementById("quantity");
const totalOutput = document.getElementById("total");
const messageOutput = document.getElementById("message");

function calculateOrder() {
  totalOutput.textContent = "$0.00";

  const drinkValue = drinkSelect.value;
  if (drinkValue === "") {
    messageOutput.textContent = "Please choose a drink.";
    return;
  }

  const quantityValue = quantityInput.value;
  const price = Number(drinkValue);
  const quantity = Number(quantityValue);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
    messageOutput.textContent = "Enter a whole-number quantity from 1 to 10.";
    return;
  }

  const drinkName = drinkSelect.options[drinkSelect.selectedIndex].text;
  const total = price * quantity;

  totalOutput.textContent = `$${total.toFixed(2)}`;
  messageOutput.textContent = `${quantity} × ${drinkName}`;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  calculateOrder();
});
