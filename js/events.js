/* ---------- Persistent Booking State ---------- */
function getBookings() {
  return JSON.parse(localStorage.getItem("eventBookings") || "[]");
}

function saveBookings(bookings) {
  localStorage.setItem("eventBookings", JSON.stringify(bookings));
}

/* ---------- Booking Handling ---------- */
function addBooking(eventItem) {
  const bookings = getBookings();
  bookings.push(eventItem);
  saveBookings(bookings);

  // Update the shared cart count (so header shows it too)
  updateCartCount();
  showBookingToast(`${eventItem.name} reserved successfully!`);
}

/* ---------- Visual Confirmation ---------- */
function showBookingToast(message) {
  let toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}

/* ---------- Cart Count Sync ---------- */
function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
  const bookings = getBookings();
  const total = cartItems.length + bookings.length;

  document.querySelectorAll("#cartCount").forEach((el) => {
    el.textContent = total;
  });
}

/* ---------- Event Listener Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  document.querySelectorAll(".event-card .buy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".event-card");
      const name = card.querySelector("h3").textContent.trim();
      const priceText = btn.textContent.match(/\$([\d.]+)/);
      const price = priceText ? parseFloat(priceText[1]) : 0;

      const eventItem = { id: name.replace(/\s+/g, "-").toLowerCase(), name, price };
      addBooking(eventItem);
    });
  });
});

/* ---------- Contact Events Modal + Dummy API Simulation ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("contactEventsBtn");
  const modal = document.getElementById("contactModal");
  const closeBtns = document.querySelectorAll(".modal-close");
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // --- Open modal ---
  openBtn?.addEventListener("click", () => {
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  });

  // --- Close modal ---
  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modal.style.display = "none";
      document.body.style.overflow = "";
      formStatus.textContent = "";
    });
  });

  // --- Simulated backend API endpoint ---
  async function fakeSendMail(payload) {
    // simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // emulate backend JSON response
    return {
      success: true,
      to: "events@beanboutique.com",
      message: `Mail queued to Events Team from ${payload.name} <${payload.email}>`,
      statusCode: 200
    };
  }

  // --- Handle form submission ---
  form?.addEventListener("submit", async e => {
    e.preventDefault();

    const name = form.contactName.value.trim();
    const email = form.contactEmail.value.trim();
    const message = form.contactMessage.value.trim();

    // basic client validation
    if (!name || !email || !message) {
      formStatus.textContent = "⚠️ Please fill in all fields.";
      formStatus.style.color = "#d9534f";
      return;
    }

    formStatus.textContent = "⏳ Sending your message...";
    formStatus.style.color = "#a67c52";

    try {
      // send fake JSON POST to our simulated API
      const response = await fakeSendMail({ name, email, message });

      if (response.success) {
        formStatus.textContent = `✅ Message sent successfully to ${response.to}!`;
        formStatus.style.color = "#4CAF50";
        form.reset();

        // optionally store last sent message for confirmation
        localStorage.setItem("lastSentMessage", JSON.stringify({
          name, email, message, timestamp: new Date().toISOString()
        }));

        // auto-close after 2 seconds
        setTimeout(() => {
          modal.style.display = "none";
          document.body.style.overflow = "";
          formStatus.textContent = "";
        }, 2000);
      } else {
        throw new Error("Server responded with failure");
      }

    } catch (err) {
      formStatus.textContent = "❌ Failed to send message. Try again later.";
      formStatus.style.color = "#d9534f";
    }
  });
});
