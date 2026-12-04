document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".mobile-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Consultation Intake Form Handler
  const forms = document.querySelectorAll("form[data-consultation-form]");
  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = form.querySelector(".status-banner");
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting request...";
      if (statusEl) {
        statusEl.className = "status-banner";
        statusEl.style.display = "none";
      }

      try {
        // Attempts Cloudflare Pages Function (/api/consultation) first
        const res = await fetch("/api/consultation", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          if (statusEl) {
            statusEl.className = "status-banner success";
            statusEl.innerHTML =
              "<strong>Consultation request received.</strong> Our Mississauga family law intake team will review your details and reach out shortly to confirm your consultation time.";
          }
          form.reset();
        } else {
          throw new Error("Endpoint not configured yet");
        }
      } catch (err) {
        // Graceful fallback if deployed statically before email API keys are added
        const subject = encodeURIComponent(
          `Family Law Consultation Request: ${payload.matter || "General Inquiry"} - ${payload.name || ""}`
        );
        const body = encodeURIComponent(
          `Name: ${payload.name || ""}\nPhone: ${payload.phone || ""}\nEmail: ${payload.email || ""}\nCity: ${payload.city || ""}\nMatter Type: ${payload.matter || ""}\nPreferred Contact: ${payload.contact_method || "Phone / Email"}\n\nSummary:\n${payload.message || ""}`
        );

        if (statusEl) {
          statusEl.className = "status-banner success";
          statusEl.innerHTML = `<strong>Ready to send:</strong> Click <a href="mailto:info@lawbooth.ca?subject=${subject}&body=${body}" style="text-decoration:underline;font-weight:600;">here to dispatch via your email client</a>, or <a href="https://wa.me/19055952500?text=${body}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">send directly via WhatsApp (905-595-2500)</a>.`;
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  });
});
