# Muviro Technologies website

A responsive React and Vite website for Muviro Technologies’ IT services and technology training.

## Run locally

With Node.js LTS installed, run:

```sh
npm ci
npm run dev
```

Use `npm run build` to generate `dist/`. Use `npm run preview` to inspect the build locally. The local Vite server does not process Netlify Forms submissions.

## Configure and deploy

1. Set `SITE_URL` to the final public origin in Netlify’s build environment variables or a local `.env` file. The build uses it for canonical URLs, social previews, and the sitemap.
2. Set `VITE_CONTACT_PHONE` to the confirmed business phone number with its country code if it should appear on the site. The default displayed number is `6382907344`.
3. Import the project into Netlify and enable form detection before deployment. The included `netlify.toml` configures the build and publish directory.
4. After deployment, submit a test enquiry and verify that it appears under **Forms → enquiry**. Configure Netlify form notifications for the business inbox if email alerts are needed.

The contact form submits to Netlify Forms and shows confirmation after the provider accepts the submission. On failure visitors can retry or use the direct email link.

Unless a different form backend is connected, use Netlify for deployments that need to accept enquiries. For each deployment, build from the current source and lockfile.
"# muviro-technologies" 
