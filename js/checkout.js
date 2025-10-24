/* ---------- Bean Boutique Checkout Script ---------- */

document.addEventListener("DOMContentLoaded", () => {
  const checkoutSection = document.getElementById("checkoutSection");
  const confirmationSection = document.getElementById("confirmationSection");
  const checkoutBtn = document.createElement("button");

  // Create Checkout button dynamically (if not present)
  if (!document.getElementById("checkoutBtn")) {
    const cartSummary = document.querySelector(".cart-summary");
    checkoutBtn.id = "checkoutBtn";
    checkoutBtn.textContent = "Proceed to Checkout";
    checkoutBtn.className = "cta";
    cartSummary.appendChild(checkoutBtn);
  }

  const form = document.getElementById("checkoutForm");

  // Show checkout form
  checkoutBtn.addEventListener("click", () => {
    checkoutSection.classList.remove("hidden");
    confirmationSection.classList.add("hidden");
    checkoutSection.scrollIntoView({ behavior: "smooth" });
  });

  // Handle checkout submission
  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("custName").value.trim();
    const email = document.getElementById("custEmail").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const payment = document.getElementById("paymentMethod").value;

    if (!name || !email || !address || !payment) {
      showToast("⚠ Please fill out all checkout fields");
      return;
    }

    // Simulate checkout delay
    showToast("Processing your order...");
    setTimeout(() => {
      checkoutSection.classList.add("hidden");
      confirmationSection.classList.remove("hidden");
      localStorage.removeItem("cart");
      updateCartCount();
    }, 1500);
  });
});
