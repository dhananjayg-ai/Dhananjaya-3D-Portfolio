# Dhananjaya G. — Advanced 3D AI/ML Portfolio

Built with Next.js 14, React, Tailwind CSS, React Three Fiber, Three.js and Framer Motion.

## Run locally
1. Install Node.js LTS: https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Visit http://localhost:3000

Stop the development server with Ctrl+C.

## Resume
Your resume is already included at `public/Dhananjaya_G_Resume.pdf`. The Download CV button points to this file.

## Personal links
The portfolio includes the email, phone, LinkedIn and GitHub profile details from the supplied resume. The LinkedIn/GitHub links are profile URLs, because the resume does not list individual project repository URLs.

## Customising
- All content lives in `app/page.tsx` (projects, skills, stats, experience, awards).
- Colours are in `tailwind.config.ts`; global styles in `app/globals.css`.
- The LinkedIn/GitHub links are profile URLs (the resume has no clickable links). To link each project to its own repo, edit the `github:` field of each item in the `projects` array.
- To update your CV, replace `public/Dhananjaya_G_Resume.pdf` (keep the filename).

## Production check
```bash
npm run build
npm run start
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Sign in at https://vercel.com/ with GitHub.
3. Choose Add New → Project and import the repository.
4. Keep the detected Next.js build settings and click Deploy.
5. Vercel will provide your public portfolio URL.
