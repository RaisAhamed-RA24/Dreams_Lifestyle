const servicesDiv = document.getElementById("services");
const subtotalEl = document.getElementById("subtotal");
const finalAmountEl = document.getElementById("finalAmount");
const qrSection = document.getElementById("qrSection");
const qrImage = document.getElementById("qrImage");

addService();

function addService() {
  const row = document.createElement("div");
  row.className = "service-row";

  row.innerHTML = `
    <input type="text" placeholder="Service Name (optional)">
    <input type="number" placeholder="Amount" oninput="calculateTotal()">
    <button class="remove-btn" onclick="this.parentElement.remove(); calculateTotal()">❌</button>
  `;

  servicesDiv.appendChild(row);
}

function calculateTotal() {
  let subtotal = 0;

  document.querySelectorAll(".service-row input[type='number']").forEach(input => {
    subtotal += Number(input.value || 0);
  });

  subtotalEl.textContent = subtotal.toFixed(2);

  let discount = document.getElementById("discount").value;
  let final = subtotal;

  if (discount) {
    if (discount.includes("%")) {
      final -= subtotal * (parseFloat(discount) / 100);
    } else {
      final -= parseFloat(discount);
    }
  }

  final = Math.max(final, 0);
  finalAmountEl.textContent = final.toFixed(2);

  if (final > 0) updateQR(final);
}

function generateQR() {
  const amount = Number(finalAmountEl.textContent);

  if (amount === 0) {
    alert("Total amount cannot be 0");
    return;
  }

  updateQR(amount);
}

function updateQR(amount) {
  const upi = `upi://pay?pa=lucksulai-2@okicici&pn=Dreams Beauty Care&am=${amount}&cu=INR`;
  qrImage.src =
    `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upi)}`;

  qrSection.style.display = "block";
}

function resetAll() {
  servicesDiv.innerHTML = "";
  addService();
  document.getElementById("discount").value = "";
  subtotalEl.textContent = "0";
  finalAmountEl.textContent = "0";
  qrSection.style.display = "none";
}
