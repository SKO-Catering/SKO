
// scripts.js
// Update this to the WhatsApp number you want to receive quotations at (international format, no + sign).
const WHATSAPP_NUMBER = "27670402631"; // +27 67 040 2631 -> 27670402631

// Build a URL for WhatsApp with prefilled message and open it.
function sendWhatsAppQuote(formId){
const form = document.getElementById(formId);
if(!form) return;
const name = encodeURIComponent(form.querySelector('[name="name"]').value || "Not provided");
const phone = encodeURIComponent(form.querySelector('[name="phone"]').value || "Not provided");
const guests = encodeURIComponent(form.querySelector('[name="guests"]').value || "Not specified");
const date = encodeURIComponent(form.querySelector('[name="date"]').value || "Not specified");
const eventType = encodeURIComponent(form.querySelector('[name="eventType"]').value || "Not specified");
const message = encodeURIComponent(
`Hello SKO Catering & Events,%0A` +
`I would like a quotation:%0A` +
`Name: ${decodeURIComponent(name)}%0A` +
`Phone: ${decodeURIComponent(phone)}%0A` +
`Event: ${decodeURIComponent(eventType)}%0A` +
`Guests: ${decodeURIComponent(guests)}%0A` +
`Date: ${decodeURIComponent(date)}%0A` +
`Additional: ${encodeURIComponent(form.querySelector('[name="notes"]').value || "None")}`
);

const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
window.open(url, "_blank");
}

// quick "Request Quote" buttons that open a small prefilled message (no form)
function quickWhatsApp(msg){
const text = encodeURIComponent(msg || "Hello SKO Catering & Events, I would like a quotation.");
const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
window.open(url, "_blank");
}


