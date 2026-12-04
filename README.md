# Doodh Nath Singh — Portfolio

Personal portfolio of a Senior Application Developer at IBM, focused on agentic AI and cloud. It has light and dark themes, a glass design and a contact form.

**Live:** https://dnsingh.netlify.app

## Tech

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · EmailJS

## Run it

```bash
npm install
cp .env.example .env.local   # add your EmailJS keys
npm run dev
```

Open http://localhost:3000. Use `npm run build` and `npm start` for production.

## Edit it

- **Content** (text, jobs, projects, skills): `lib/data.ts`
- **Colours and glass look:** `app/globals.css`
- **Photo:** `public/images/me.png`
- **Résumé:** `public/DN_CV.pdf`

## Contact form

Add these to `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

## Contact

[Email](mailto:asmrdnsingh@gmail.com) · [LinkedIn](https://www.linkedin.com/in/dnsingh123) · [GitHub](https://github.com/DNSingh-15) · [TechOrbitInd](https://techorbitind.in)
