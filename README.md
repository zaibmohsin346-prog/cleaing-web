# Casa Fresca Cleaning website

React + Tailwind CSS single-page website for Casa Fresca Cleaning, Dubai.

## Preview on your computer

1. Install Node.js 20 or newer from https://nodejs.org
2. In this folder, run:

```bash
npm install
npm run dev
```

3. Open the address it prints (usually http://localhost:5173).

To check the production build:

```bash
npm run build
npm run preview
```

## Replace the placeholders

Edit `src/config.js`:

- `email`: replace `[EMAIL]`
- `openingHours`: replace `[OPENING HOURS]`
- `quoteEndpoint`: leave empty until you approve a form backend

The phone and WhatsApp numbers are already set to +971 55 512 4497.

Items marked `[CONFIRM]` in `src/components/FAQ.jsx` and `[PRIVACY POLICY ...]` in `src/components/Footer.jsx` need your approval before launch.

## Form and WhatsApp

- The quote form validates the fields and then offers a WhatsApp message with the details filled in.
- The form does not send data anywhere yet, and the site does not claim a booking is confirmed.
- To receive form submissions by email, you would need a form service (for example Formspree). That is a paid or third-party service and needs your approval before setup.

## Images

Photos and the logo are in `public/images/`. To change a photo, replace the file with the same name, or update the path in the component.

## Deploy

Run `npm run build`. The `dist/` folder is a static site and can be hosted on any static host (for example Netlify, Vercel or Cloudflare Pages). Hosting accounts are paid or third-party services, so deployment needs your approval first.

## Not yet included

- Customer reviews, prices, certifications and completed-job numbers: none are shown, because none were supplied.
- A 21st.dev component library: the 21st.dev tools were not connected in this session.
