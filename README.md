# Billions waitlist pages

Two landing pages, one file each. No build step.

| Page | For | Address | File |
| --- | --- | --- | --- |
| HENRY | High earners whose money has become messy after the first crore | `/henry/` | `henry/index.html` |
| HNI | People at or near accreditation who want private markets, PMS and a wealth manager | `/hni/` | `hni/index.html` |

The main address (`/`) sends people to `/henry/`, so older links still work. Change that in the root `index.html`.

## Before launch

- **Connect the forms.** Sign-ups are not saved until `ENDPOINT`, near the top of the main script in each page, is set to a sign-up URL. Each page sends a JSON POST:
  - HENRY: `{ "page": "henry", "name": "...", "phone": "+919876543210", "networth": "₹1 Cr to ₹8 Cr" }`, then `{ "page": "henry", "phone": "...", "messiest": "Too many apps" }` if they answer the follow-up
  - HNI: `{ "page": "hni", "name": "...", "phone": "...", "networth": "₹5 Cr to ₹7.5 Cr", "status": "About ₹70 L from accreditation" }`, then `{ "page": "hni", "phone": "...", "call": "Weekday evenings" }`
  - Mobile number, name and net worth range are all required. Nothing is sent until all three are given
  - `status` is `null` if the person did not use the sliders or chose not to share the result
  - The URL must allow requests from the page's domain (CORS)
- Add the registration numbers and a privacy policy link to both footers.
- Get compliance sign-off, especially on private markets, accreditation and "How is Billions paid?".

## Where to edit

| What | HENRY | HNI |
| --- | --- | --- |
| Story objects / dots | `ITEMS` | `lay()` (dot positions for each scene), `LAB` and `SRC` (labels and sources) |
| Interactive section | `ST` (stages), `AS` (assets) | `RT` (SEBI accreditation routes) |
| Colours | `:root` at the top | `:root` at the top |

## Facts to keep current on the HNI page

- Active companies: 22,23,344 on 30 November 2026, Ministry of Corporate Affairs home page
- Listed companies: about 5,900 on BSE or NSE, August 2026
- Accreditation routes: SEBI circular HO/19/34/11(6)2026-AFD-POD1/I/25244/2026, 5 November 2026
