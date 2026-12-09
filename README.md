# MyLocal · Interactive Demo Mockup

Standalone mockup for the MyLocal.Ar landing `DemoInteractiva` slot. It shows, in one screen:

- **Left:** the customer experience — a phone storefront where you pick a store, add products, and go through a mostly pre-filled checkout.
- **Right:** the owner experience — a live "Pedidos de hoy" panel plus the delivery channel (WhatsApp or Mercado Pago).

## Features

- Two real stores reconstructed from their live mobile pages: **VintageStore** (vintage clothing) and **Beauty 23** (perfumes), with their real photos and prices.
- Buyer checkout with pre-filled data (name, phone, pickup) and a payment choice.
- **Pedidos por WhatsApp ($14.900):** the order closes as a prefilled `wa.me` message; cash or transfer, no Mercado Pago.
- **Tienda completa ($29.900):** the same phone redirects to a **Mercado Pago Checkout Pro** screen, where the buyer picks account money, credit card, or bank transfer; the order arrives paid to the app.
- Merchant panel: live arrival with sound, statuses (Nuevo → Confirmado → Preparando → Listo → Entregado), mark as paid, and a per-status WhatsApp message to the buyer.
- Mobile and desktop preview.

## Files

- `index.html` — shell, header, and controls.
- `styles.css` — layout, store palettes, checkout, Mercado Pago phone, panel.
- `app.js` — store data, rendering, checkout and payment logic.

## Run

Open `index.html` in any modern browser, or serve the folder. No build, server, or install required.

## Notes

Standalone demo only. The production landing source is intentionally untouched.
