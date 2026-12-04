export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const { name, email, phone, city, matter, contact_method, message } = data;

    if (!name || !phone || !email) {
      return new Response(JSON.stringify({ error: "Name, phone, and email are required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Optional: If you add RESEND_API_KEY in Cloudflare Pages Environment Variables, it emails info@lawbooth.ca automatically
    if (context.env && context.env.RESEND_API_KEY) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Law Booth Intake <intake@lawbooth.ca>",
          to: ["info@lawbooth.ca"],
          reply_to: email,
          subject: `New Family Law Consultation Request: ${name} (${matter || "Family Law"})`,
          text: [
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Email: ${email}`,
            `City: ${city || "Not specified"}`,
            `Matter: ${matter || "Not specified"}`,
            `Preferred Contact: ${contact_method || "Not specified"}`,
            ``,
            `Details:`,
            `${message || "No additional details provided."}`,
          ].join("\n"),
        }),
      });

      if (!emailRes.ok) {
        return new Response(JSON.stringify({ error: "Failed to dispatch email." }), {
          status: 502,
          headers: { "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Return 501 so front-end triggers the direct mailto / WhatsApp handoff if no API key is set yet
    return new Response(JSON.stringify({ fallback: true }), {
      status: 501,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Invalid request payload." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}
