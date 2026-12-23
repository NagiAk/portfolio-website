# My portfolio

The code behind [mohammed--portfolio.vercel.app](https://mohammed--portfolio.vercel.app). It's a single page with my projects, experience and a contact form.

![Home page](public/og.png)

## Built with

- Next.js 13 (App Router) and TypeScript
- Tailwind CSS, with light and dark themes
- Framer Motion for the animations
- Resend and React Email for the contact form

## Where things are

- `lib/data.ts` has almost all the text: projects, experience, skills, certifications
- `components/` has one file per section of the page
- `actions/sendEmail.ts` sends the contact form
- `public/resume.pdf` is the CV behind the download button

## Running it locally

You need Node 24.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To send messages from the contact form, add a [Resend](https://resend.com) key to `.env.local`:

```bash
RESEND_API_KEY=your_key
```

Everything else works without it.
