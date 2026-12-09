# MyLocal — Interactive Demo Mockup

Standalone, self-contained mockup of the interactive demo intended for the MyLocal.Ar landing (`DemoInteractiva` slot). It shows, in one screen:

- **Left:** the customer experience — a phone storefront where you pick a store, add products, and place an order.
- **Right:** the owner experience — a live "Pedidos de hoy" panel that receives the order.

## Features

- Two real-style stores: **Ropa vintage / VintageStore** and **Perfumería / Beauty 23** (palette switches per store via CSS variables).
- Five-state flow: choose → confirm → delivered → manage/complete → reset.
- Demo disclaimer: nothing is sent, stores/colors are examples, no sign-up or install required.
- Zero dependencies: a single `index.html` (inline CSS + JS). Just open it in a browser.

## Run

Open `index.html` directly in any modern browser. No build, server, or install required.

## Notes

- Built as a visual/interaction mockup only — not the production integration.
- Production landing source is intentionally untouched; this folder is standalone.
