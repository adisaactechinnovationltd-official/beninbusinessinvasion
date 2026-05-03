// ================================
// PRICING MAP
// ================================
const prices = {
    Standard: 5000,
    Business: 15000,
    VIP: 35000,
    Corporate: 100000
};

// ================================
// AUTO SELECT TICKET FROM URL (?tier=VIP)
// ================================
const params = new URLSearchParams(window.location.search);
const tier = params.get("tier");

if (tier && document.getElementById("ticket")) {
    document.getElementById("ticket").value = tier;
}

// ================================
// FORM HANDLER
// ================================
const form = document.getElementById("registrationForm");
const msg = document.getElementById("payment-msg");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const full_name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const ticket_type = document.getElementById("ticket").value;

    const amount = prices[ticket_type];

    // Basic validation
    if (!full_name || !email || !phone) {
        msg.innerHTML = "❌ Please fill all fields";
        return;
    }

    if (!amount) {
        msg.innerHTML = "❌ Invalid ticket selected";
        return;
    }

    msg.innerHTML = "Processing payment...";

    try {
        // Call your backend (Next.js API)
        const res = await fetch("http://localhost:3000/api/initiate-payment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                full_name,
                email,
                phone,
                ticket_type,
                amount
            })
        });

        const data = await res.json();

        if (!res.ok) {
            console.error(data);
            msg.innerHTML = "❌ Failed to initialize payment";
            return;
        }

        const checkoutUrl = data?.data?.checkout_url;

        if (!checkoutUrl) {
            msg.innerHTML = "❌ Payment link not received";
            return;
        }

        // Redirect user to Korapay checkout
        window.location.href = checkoutUrl;

    } catch (error) {
        console.error(error);
        msg.innerHTML = "❌ Network error. Try again.";
    }
});