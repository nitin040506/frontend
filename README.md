# Fernwood: frontend starter

A small plant-shop frontend in plain HTML, CSS and JavaScript. No build step.

## Run it
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Pages
- `index.html`: main page with hero and product shelf
- `login.html` / `signup.html`: account forms with inline validation
- `payment.html`: checkout with order summary and card formatting

## Files
- `styles.css`: all styling, colours and spacing live in `:root` at the top
- `script.js`: cart, validation, card formatting (demo only, no backend)

## Next steps
Replace the redirects in `script.js` with calls to your API, and never handle raw card data yourself: use a provider such as Razorpay or Stripe.
