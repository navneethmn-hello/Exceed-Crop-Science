# Exceed Crop Science - Website

This is a high-converting, mobile-first B2B/B2C website for Exceed Crop Science Private Limited. It is built using pure HTML5, Tailwind CSS (via CDN), and Alpine.js for interactivity.

## Features
- **CRO Optimized**: Includes an exit-intent popup, sticky mobile CTAs, and a floating WhatsApp button.
- **Fast Loading**: Uses CDNs for Tailwind and Alpine.js. No heavy frameworks.
- **Responsive**: Fully mobile-first design.
- **Enquiry Cart**: Alpine.js store used to manage a bulk enquiry list on the Shop page.
- **SEO Ready**: Includes Schema.org organization markup in `index.html`.

## Deployment Instructions

This website consists of static HTML files. You can deploy it easily to any static hosting provider.

### Vercel / Netlify
1. Simply drag and drop the folder containing these files into the Vercel or Netlify dashboard.
2. The platform will automatically detect `index.html` and serve the site.

### Hostinger / cPanel
1. Compress all files (`index.html`, `about.html`, `products.html`, `shop.html`, `stories.html`, `blog.html`, `contact.html`, `tailwind-config.js`, `shared.js`) into a `.zip` file.
2. Upload the `.zip` file to the `public_html` directory in your File Manager.
3. Extract the files.

## Form Integration

The forms currently point to `https://formspree.io/f/placeholder`.
To make them work:
1. Create a free account at [Formspree](https://formspree.io/) or [Make.com](https://www.make.com/).
2. Create a new form/webhook.
3. Replace the `action` attribute in the `<form>` tags across the HTML files (specifically in `index.html` exit popup, `shop.html` bulk enquiry, and `contact.html` contact form) with your unique endpoint URL.

*Note: The contact form on `contact.html` is currently set up to automatically redirect the user to WhatsApp with a pre-filled message using Alpine.js `@submit.prevent`.*

## Image Replacement
Placeholder images from Unsplash have been used. To replace them, simply change the `src` attributes in the `<img>` tags to point to your actual product or factory images.
