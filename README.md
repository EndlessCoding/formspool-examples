# FormsPool Examples — Ready-to-Use HTML, Tailwind, React, Next.js, Astro & Nuxt Contact Forms

Drop-in contact, support, and lead-capture form templates powered by [FormsPool](https://formspool.com) — a [free form backend](https://formspool.com/free-form-backend) & HTML form mailer with server-side validation, spam quarantine (`_gotcha` + FormShield), conditional routing rules, [webhooks](https://formspool.com/form-webhooks), and free CSV/JSON exports.

No PHP, no SMTP servers, no custom API routes required. Works on Cloudflare Pages, Vercel, Netlify, GitHub Pages, and S3 static hosting.

## Quick Start

1. Create a free form endpoint at [formspool.com](https://formspool.com/register) (100 submissions/month, unlimited forms & projects).
2. Copy any example folder below and replace `YOUR_FORM_ID` with your endpoint ID (`https://formspool.com/f/YOUR_FORM_ID`).
3. Submit a test entry and inspect payloads, spam quarantine, webhooks, and routing rules in your Dashboard.

## Included Templates

| Directory | Stack | Best For | Guide |
|---|---|---|---|
| [`html-basic/`](./html-basic/index.html) | Pure HTML5 POST | Static sites, GitHub Pages, S3 | [HTML Form to Email Guide](https://formspool.com/html-form-to-email) |
| [`html-tailwind/`](./html-tailwind/index.html) | HTML5 + Tailwind CSS | Accessible marketing & agency forms | [HTML Contact Form Code](https://formspool.com/html-contact-form-code) |
| [`ajax-fetch/`](./ajax-fetch/index.html) | Vanilla JS `fetch()` | Inline HTTP 422 errors without page reload | [AJAX Form Submission Guide](https://formspool.com/ajax-form-submission) |
| [`react-vite/`](./react-vite/ContactForm.tsx) | React + Vite (TSX) | Zero-dependency SPA contact forms with field error mapping | [React Contact Form Guide](https://formspool.com/react-contact-form) |
| [`nextjs-app-router/`](./nextjs-app-router/ContactForm.tsx) | Next.js App Router (TSX) | Static exports & Vercel without API routes | [Next.js Contact Form Guide](https://formspool.com/nextjs-contact-form) |
| [`astro/`](./astro/ContactForm.astro) | Astro Component | Zero-JS static sites + optional HTMX/Fetch | [Astro & HTMX Static Forms](https://formspool.com/blog/astro-htmx-static-site-forms) |
| [`nuxt4/`](./nuxt4/ContactForm.vue) | Nuxt 4 / Vue 3 SFC | Vue & Nuxt apps with reactive status states | [Endpoint API Reference](https://formspool.com/docs) |

## Special Fields Supported

- `_gotcha` or `_honey` — Hidden honeypot input. Bots that fill it are automatically quarantined into Spam with alerts suppressed.
- `_subject` — Custom email notification subject line.
- `_next` — Custom redirect URL after standard browser HTML POST.

## Documentation & Comparisons

- [FormsPool One-Page Product Overview](https://formspool.onlypage.app/)
- [Free Form Backend Quotas & Quickstart](https://formspool.com/free-form-backend)
- [FormsPool Endpoint Documentation & API Reference](https://formspool.com/docs)
- [Form Webhooks for Slack, Discord & Google Sheets](https://formspool.com/form-webhooks)
- [Conditional Routing Rules & Workflows](https://formspool.com/workflow-and-rules)
- [Form Spam Protection (Honeypot + FormShield)](https://formspool.com/form-spam-protection)
- [Google Sheets & Webhook Forwarding](https://formspool.com/form-to-google-sheets)
- Comparisons: [Formspree Alternative](https://formspool.com/formspree-alternative) · [Web3Forms Alternative](https://formspool.com/web3forms-alternative) · [Getform Alternative](https://formspool.com/getform-alternative) · [Basin Alternative](https://formspool.com/basin-alternative) · [Netlify Forms Alternative](https://formspool.com/netlify-forms-alternative)

## License

MIT — use freely in personal and commercial projects.
