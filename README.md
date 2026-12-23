# Billions waitlist page

A single-file landing page. No build step: everything is in `index.html`.

## View it locally

Open `index.html` in a browser. You need an internet connection for the fonts and the physics library (Matter.js).

## Put it live with GitHub Pages

1. Go to **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick **main** and **/ (root)**, then **Save**.

## Before launch

- **Connect the form.** Sign-ups are not saved until `ENDPOINT`, near the top of the main script in `index.html`, is set to a sign-up URL. The page sends a JSON POST:
  - on joining: `{ "phone": "+919876543210", "stage": "Strategist" }` (`stage` is `null` if it was not shared)
  - on answering the follow-up question: `{ "phone": "+919876543210", "messiest": "Too many apps" }`
  - The URL must allow requests from the page's domain (CORS).
- Add the registration numbers and a privacy policy link to the footer.
- Get compliance sign-off, especially on the private markets copy.

## Where to edit

| What | Where in `index.html` |
| --- | --- |
| Objects in the pile | `ITEMS` |
| Wealth stages | `ST` |
| Assets, minimums and launch status | `AS` |
| Colours | `:root` at the top |
