# SEO plan: Ahed (ahed.in)

Goal: when a business owner in **Kochi, Kottayam or Ahmedabad** searches for business advisory, Ahed appears,
gets the click, and the visit turns into an **enquiry** (contact form, call or WhatsApp).

This plan is written for someone learning SEO. Each phase says **what** we do, **why** it works, **who** does it,
and **how we know it's done**. Tick the boxes as we go.

---

## The basics in 2 minutes

| Term | Meaning |
|---|---|
| **SEO** | Search Engine Optimisation: making a site easy for Google to understand and trust, so it shows higher in free (non-ad) results. |
| **Keyword** | The words people type, e.g. "business consultant Kochi". Each page should clearly answer a few related keywords. |
| **Ranking / position** | Where the page appears for a keyword. Position 1–3 gets most clicks; page 2 (position 11+) gets almost none. |
| **Impression / click / CTR** | Impression = your result was shown. Click = someone clicked. CTR = clicks ÷ impressions. |
| **Title / meta description** | The blue headline and grey text in a Google result. They decide whether people click. |
| **Local SEO** | Ranking for searches with a place ("in Kochi", "near me"). Driven by the website **and** the Google Business Profile. |
| **Local pack** | The map with 3 businesses shown above normal results for local searches. Comes from Google Business Profiles. |
| **Backlink** | Another website linking to ahed.in. Each good one is like a recommendation. |
| **Citation / NAP** | A listing of the business (Justdial, Sulekha…). NAP = Name, Address, Phone: must be identical everywhere. |
| **Structured data** | Hidden, machine-readable business details on the site that Google reads (name, services, areas served). |
| **Indexing** | Google storing a page so it can show it. A page that isn't indexed can't rank. |

**Ahed's details (use exactly this everywhere):**
Name **Ahed – Always Ahead** · Phone **+91 91880 11117** · Website **https://ahed.in** ·
Email **ceo@ahed.in** · Areas **Kochi, Kottayam, Ahmedabad**

---

> **Rule:** the website's **visible text** comes from the client and is not changed without approval. Content ideas
> (FAQs, overviews, city pages, articles) are proposed first and added only once approved.
> **Meta titles, meta descriptions, alt text and structured data** are SEO and can be optimised directly.

## Phase 0 · Foundations (done)

Why: Google must be able to find, read and trust the site before anything else counts.

- [x] Own domain **ahed.in** with HTTPS
- [x] Fast site, mobile friendly, security headers
- [x] Every page pre-rendered: Google gets the full text in the first download
- [x] Own title + description + canonical address on every page
- [x] robots.txt + sitemap.xml (14 pages incl. Kochi city page), submitted in Search Console (read OK; resubmit after new pages)
- [x] Real 404s for unknown addresses
- [x] Business details for Google (Organization data) + favicon (logo now shows in Search Console)
- [x] Location shown on the site: Kochi · Kottayam · Ahmedabad
- [x] Contact form → Netlify Forms (email notifications) + WhatsApp option

---

## Phase 1 · Website: local keywords (developer)

Why: Google ranks a page for "business consultant Kochi" when the page clearly talks about that service **in that
place**. Right now the site barely mentions the cities in its titles and text.

**1a. Titles, descriptions and business details**
- [x] Meta titles and descriptions optimised (titles ≤ 60, descriptions 120–160, no city names in titles; cities in
      descriptions)
- [x] Richer business details for Google: "ProfessionalService" with services and areas served (hidden data)
- [x] Breadcrumb trail for every page and Service details on the service pages (hidden data)
- [x] Photo descriptions (alt text) for the six service photos (hidden)
- [x] Expertise keywords (knowsAbout) in the business details (hidden)

**1b. One page per city** (strongest on-site step for local search)
- [x] /business-consultant-kochi (built Dec 2026; text approved, see docs/drafts/kochi-page.md)
- [ ] /business-consultant-kottayam
- [ ] /business-consultant-ahmedabad

Each page is **genuinely different** (local business types, how Ahed works there, the services most relevant,
a contact button). Copy-paste pages with the city name swapped are ignored by Google.

**1c. Links between pages**
- [ ] City names in the footer linking to the city pages (Kochi done; the others link once their pages exist)
- [ ] Service pages link to the city pages and vice versa

Done when: all pages live, re-indexed in Search Console (URL inspection → Request indexing).

---

## Phase 2 · Keyword research and measurement (you)

Why: we should write for what people actually search, and measure what works instead of guessing.

**2a. Keyword research (free)**
- [ ] Google Ads account → Tools → **Keyword Planner** → "Discover new keywords"
- [ ] Try: business consultant, management consultant, business advisory, SME consultant, HR consultant,
      ERP consultant, business plan consultant, family business consultant, each + Kochi / Kottayam /
      Ahmedabad / Kerala / Gujarat
- [ ] Note the monthly searches for each in a sheet: keyword · searches/month · which page targets it
- [ ] Share the sheet: pages and articles get written around the best ones

**Target keywords (Dec 2026)** — what each page should rank for. Search volumes not checked yet: confirm the order
with Keyword Planner and add the numbers here.

| City | Main targets | Supporting (fewer searches, more ready to enquire) | Page |
|---|---|---|---|
| **Kochi** | business consultant in kochi · business consultants kochi · business advisory firm kochi · management consultant kochi · best business consultant in kochi | business consulting services kochi / ernakulam · SME consultant kochi · family business consultant kerala · business strategy consultant kochi · HR consultant kochi · ERP consultant kochi · business process consultant kochi · startup consultant kochi | /business-consultant-kochi (live) |
| **Ahmedabad** | business consultant in ahmedabad · management consultant ahmedabad · business advisory firm ahmedabad | SME consultant gujarat · family business consultant ahmedabad | /business-consultant-ahmedabad (to build) |
| **Kottayam** | business consultant kottayam · management consultant kottayam · business consultancy kottayam | — | /business-consultant-kottayam (to build) |

"Best … in Kochi" and the map results depend mostly on Google reviews and the Business Profile (Phase 3), not the
page alone.

**Expected timeline** (Kochi): weeks 1–3 little or nothing (indexing) · weeks 3–8 positions ~30–60 · months 2–4 first
page for the main targets, with reviews and a verified Business Profile. Kottayam is faster (less competition).

**How to track them:** Search Console → Performance → tick *Average position* → *+ Add filter → Query → Queries
containing* `kochi`, then `ernakulam`, `kottayam`, `ahmedabad`, `consultant`. Note position and impressions monthly.

**2b. Measurement routine (every Monday, 10 minutes)**
- [ ] Search Console → **Performance**: tick *Average position*; check **Queries** (what people searched) and
      **Pages** (which page they landed on). Filter queries by "kochi", "kottayam", "ahmedabad"
- [ ] Search Console → **Pages**: anything new under "Not indexed"? (Old 404s from the domain's previous owner are fine)
- [ ] Netlify → **Forms → contact**: number of enquiries this week
- [ ] Optional: free **Ahrefs Webmaster Tools** (verify via Search Console) for rankings and backlinks

**2c. Analytics (decide later)**
- [ ] Choose Google Analytics or a privacy-friendly alternative, to see which page/search brings each lead.
      Needs a small site change (and the security policy allowing it).

---

## Phase 3 · Google Business Profile (client + you)

Why: for local searches Google shows the **map pack first**. That comes only from Business Profiles, and reviews
are one of its strongest signals.

- [x] Profile created (Business management consultant, service business, phone, website)
- [ ] Fix name → **Ahed – Always Ahead** (currently "Ahed - always ahed")
- [ ] Service areas → Kochi, Kottayam, Ahmedabad (currently "India")
- [ ] Verify (client: address kept private, phone/video/email)
- [ ] Hours, description, services, logo, cover photo
- [ ] Ask 5–10 real clients for a **Google review** (send them the review link from the profile)
- [ ] Post an update monthly (an article, an event, a tip)

---

## Phase 4 · Citations and backlinks (you / client)

Why: links and listings from real, relevant Indian business sites tell Google that Ahed is a genuine, trusted
business in those cities. **Identical NAP everywhere** (see top).

**Listings (citations)**
- [ ] LinkedIn company page (+ founders' profiles linking to ahed.in)
- [ ] Justdial
- [ ] Sulekha
- [ ] IndiaMART (services)
- [ ] Clutch / GoodFirms (consulting directories)
- [ ] Facebook / Instagram business pages

**Relationships (stronger links)**
- [ ] Kochi Management Association, Ahmedabad Management Association, CII / chambers of commerce memberships
- [ ] Partner firms (CA firms, ERP/IT partners) linking to Ahed
- [ ] Clients' websites ("our advisor") where appropriate
- [ ] Guest articles / interviews on business or local news sites

**Never:** buy link packages ("1000 backlinks for ₹2000"). Google detects them and can push the site down.

---

## Phase 5 · Content: Insights articles (client + developer)

Why: articles answer the questions business owners search ("how to build a KPI framework"). They rank for many
long searches, show expertise, and give other sites a reason to link.

- [ ] Pick 4 of the 10 planned titles (docs/content.md) with real search demand (Phase 2a)
- [ ] Write ~1 article per month (800–1,500 words, practical, the client's real experience)
- [ ] Each article: own page, links to the related service and city pages, shared on LinkedIn

---

## Phase 6 · Results and what to expect

| When | Realistic result |
|---|---|
| Now | Brand searches ("Ahed") show the site; first impressions and clicks |
| 1–3 months | City pages and service pages start ranking for less competitive searches (e.g. "business consultant Kottayam") |
| 3–6 months | Stronger positions as reviews, listings and articles build up; first steady organic enquiries |
| 6+ months | Competitive searches (e.g. "business consultant Kochi") within reach, if the routine continues |

SEO compounds slowly. Nothing reliable is instant; anyone promising "page 1 in a week" is selling spam.

**Monthly KPIs to report to the client:** impressions, clicks, average position for the city keywords, number of
enquiries (form + calls + WhatsApp), number of reviews, number of listings/backlinks.
