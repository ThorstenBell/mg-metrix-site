# Launch checklist

Everything that still needs a decision or real content before mgmetrix.com goes live.

## 1. Set the price

Done: the suggested model below is now on the site. A "seat" is an active client; coaches are included.

**Prices on the site** (raised from the October 2026 market check's suggestion of €2.50 per client and a €49 minimum):

| | EUR | GBP |
|---|---|---|
| Per active client | **€3.00 / month** | **£2.50 / month** |
| Monthly minimum | **€60** | **£50** |
| One-time setup | **€199** | **£169** |

Coaches are included; setup covers branding, app setup and a custom domain. Prices are set by hand per currency. Change prices in `src/data/site.ts` (and `public/llms.txt`, which is static).

For context, competitors at ~50 clients charge roughly $55–140/month, and most put the branded app behind a higher tier or a setup fee (Trainerize ~$169). MG Metrix includes branding, a custom domain, a separate database per business and done-for-you setup, which supports pricing at or slightly above the middle of the market.

Also define what a "seat" is. The site says "per seat", but not whether that means a coach or a client.

**Files to update once decided:**

- [x] `src/components/Pricing.astro`: replace `[YOUR PRICE]` and the "per seat / month" label; consider a small line for the minimum and setup fee
- [x] `src/components/StructuredData.astro`: add an `offers` block to `SoftwareApplication` (`price`, `priceCurrency: "EUR"`)
- [x] `public/llms.txt`: replace "Contact MG Metrix for a quote" with the actual price
- [x] `src/data/site.ts`: add a "How much does it cost?" FAQ

## 2. Privacy notice

`src/pages/privacy.astro` has a block of placeholders at the top of the file. Fill these in:

- [x] Legal entity name, registered address and KvK number
- [x] Privacy contact email
- [x] Hosting provider (and check how long it keeps server logs)
- [x] How long to keep demo requests (currently `[12 months]`)
- [x] Supervisory authority (Autoriteit Persoonsgegevens if the company is registered in the Netherlands)
- [x] Publication date
- [ ] Sign a data processing agreement with Formspree and the host
- [ ] Have the final text reviewed by someone qualified. The page is a template, not legal advice
- [ ] Decide whether Google reCAPTCHA on the demo form needs prior consent (it may set cookies and sends data to Google), and have the reCAPTCHA wording in the notice checked
- [ ] If analytics or further cookies are ever added, update the notice and add a consent banner

## 3. Content for GEO and trust

- [ ] App Store and Google Play links: add them to the site and to the `Organization` data in `StructuredData.astro` (`sameAs`)
- [ ] LinkedIn or other company profiles: add them to `sameAs`
- [ ] More FAQs people actually ask: cost, own domain, GDPR, migrating from spreadsheets or another app (`src/data/site.ts`)
- [ ] A one-sentence factual description near the top of the homepage ("MG Metrix is a white-label training app for…")

## 4. Before go-live

- [ ] In the GitHub repo settings, set Pages → Source to "GitHub Actions" and the custom domain to `mgmetrix.com`, then turn on "Enforce HTTPS"
- [ ] Point DNS at GitHub Pages: A records to 185.199.108.153, .109.153, .110.153, .111.153 (and AAAA if wanted), plus `www` CNAME to `thorstenbell.github.io`
- [ ] Confirm `privacy@w3bl.com` receives mail
- [ ] Confirm `mgmetrix.com` is on the reCAPTCHA key's domain list (add `localhost` too to test locally)
- [ ] Send a test submission through the demo form and confirm it arrives in Formspree (the first submission may need email confirmation)
- [ ] Check the Open Graph preview with a link debugger (LinkedIn Post Inspector, opengraph.xyz)
- [ ] Submit `https://mgmetrix.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Validate structured data with Google's Rich Results Test
