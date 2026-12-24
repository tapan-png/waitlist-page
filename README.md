# Billions waitlist pages

Landing pages for two audiences. Plain HTML, no build step.

| Page | For | Address | Folder |
| --- | --- | --- | --- |
| HENRY | High earners past their first crore | `/henry/` | `henry/` (five versions) |
| HNI | People at or near accreditation who want private markets, PMS and a wealth manager | `/hni/` | `hni/` |

The main address (`/`) sends people to `/henry/`, so older links still work. Change that in the root `index.html`.

## The five HENRY versions

| Version | Address | Story | Leads with | Calculator |
| --- | --- | --- | --- | --- |
| V1 | `/henry/` | Money gets messy after the first crore | Everything in one place | What opens up at your net worth |
| V2 | `/henry/v2/` | The night shift: you're up, your money isn't | Idle cash, PMS, US stocks | The hours your money covers |
| V3 | `/henry/v3/` | A free Tuesday: what the money is for | Goals and the full picture | Days a week you've bought back |
| V4 | `/henry/v4/` | Customer to owner, told on a receipt | US stocks, private markets | Print your own day |
| V5 | `/henry/v5/` | One fund, nine times | Tracking and analysis | Stack your own funds |

- `henry/versions.js` holds the V1 to V5 switch and the sign-up URL for all five. **Set `showSwitch: false` before real visitors arrive.**
- `henry/base.css` and `henry/base.js` are shared by V2 to V5: colours, join form, app mock-up, trust, questions and footer. V1 keeps its own copy of these.
- Every sign-up carries its `version`, so you can compare how each story does.

## Before launch

- **Connect the forms.** Sign-ups are not saved until a sign-up URL is set: `endpoint` in `henry/versions.js` for HENRY, `ENDPOINT` near the top of the main script for HNI. Each page sends a JSON POST:
  - HENRY: `{ "page": "henry", "version": "v3", "name": "...", "phone": "+919876543210", "networth": "₹1 Cr to ₹8 Cr" }`, then if they answer the follow-up, `{ "page": "henry", "version": "v3", "phone": "...", "question": "...", "answer": "..." }` (V1 sends `"messiest": "..."` instead of `question` and `answer`)
  - HNI: `{ "page": "hni", "name": "...", "phone": "...", "networth": "₹5 Cr to ₹7.5 Cr", "status": "About ₹70 L from accreditation" }`, then `{ "page": "hni", "phone": "...", "call": "Weekday evenings" }`
  - Mobile number, name and net worth range are all required. Nothing is sent until all three are given
  - `status` is `null` if the person did not use the sliders or chose not to share the result
  - The URL must allow requests from the page's domain (CORS)
- Add the registration numbers and a privacy policy link to both footers.
- Get compliance sign-off, especially on private markets, accreditation and "How is Billions paid?".

## Where to edit

| What | Where |
| --- | --- |
| V1 story objects, stages, assets | `ITEMS`, `ST` and `AS` in `henry/index.html` |
| V2 floors, times, camera | `TEAM`, `AT`, `WIDE` and `TALL` (phones) in `henry/v2/index.html` |
| V3 meetings, pay split, years | `WEEK`, `PAY`, `LIFE`, `own()` in `henry/v3/index.html` |
| V4 receipt lines, things you use | `DAY` and `USE` in `henry/v4/index.html` |
| V5 funds and companies, fund rules | `FUNDS`, `CAP` and `KIND` in `henry/v5/index.html` |
| Scroll length of each state (V2, V3, V5) | `len` / `LEN`, in screens of scroll |
| HNI dots, labels, accreditation routes | `lay()`, `LAB`, `SRC` and `RT` in `hni/index.html` |

## Facts to keep current on the HENRY pages

- V2: NSE continuous trading 9:15 am to 3:30 pm (since 7 December 2026, with a closing auction after it). US main session 8:00 pm to 2:30 am IST in winter, an hour earlier from March
- V3: assumes drawing 3% of investments a year. Studies of Indian markets suggest roughly 2.6% to 3.5%
- V4: where companies of each kind are listed, December 2026
- V5: India about 3.6% of the world's stock market, US about half (Motilal Oswal, November 2026). Fund rules from SEBI's circular of 26 February 2026
- All: SEBI minimums, December 2026

## Facts to keep current on the HNI page

- Active companies: 22,23,344 on 30 November 2026, Ministry of Corporate Affairs home page
- Listed companies: about 5,900 on BSE or NSE, August 2026
- Accreditation routes: SEBI circular HO/19/34/11(6)2026-AFD-POD1/I/25244/2026, 5 November 2026
