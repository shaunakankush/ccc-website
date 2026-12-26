# CCC — Chai Cinema Cafe Website

## Overview
This is a static, mobile-first website for the CCC — Chai Cinema Cafe in Ulkanagari, Maharashtra. It features:

- A hero section with a full-screen background image and welcoming text.
- Interactive menu with category filters (Chai, Coffee, Cold Beverages, Quick Bites, Snacks, Desserts).
- A responsive gallery with lightbox functionality.
- Location and contact section with a working tap-to-call button and Google Maps link.
- Social media links to the branch and main brand Instagram accounts.

## Project Structure
```
CCC-website/
├── index.html          # Main HTML file (self-contained CSS & JS)
├── README.md           # This file
└── public/
    ├── images/         # All images (hero, gallery, icons)
    ├── css/            # (optional external CSS files)
    └── js/             # (optional external JS files)
```

## How to Run Locally
1. Ensure you have a modern web browser (Chrome, Firefox, Edge, Safari).
2. Navigate to the `CCC-website` folder.
3. Open `index.html` in your browser (double-click or use `Start-Process` in PowerShell).

## Build & Deployment
This site is ready for static deployment to Cloudflare Pages. No build step is required as it is a single HTML file with embedded assets.

1. **Prepare for deployment:**
   - Ensure all assets are in the `public/` folder.
   - The `index.html` references images via `public/images/`.

2. **Deploy to Cloudflare Pages:**
   - Create a new Cloudflare Pages project.
   - Set the production branch to `main` (or any branch) and the build command to `npm run build` (if using a build tool) or simply point to the `public/` directory.
   - Since this is a static site, you can also just upload the `public/` folder as the output directory.

## Assets
- **Hero Image:** `public/images/CCC 1.webp`
- **Gallery Images:** `assets/images/ccc-exterior.jpg` (Google Maps photo, saved locally), `assets/images/ccc-interiors.jpg` (Google Maps photo, saved locally).
- **Other Images:** Ensure all images are optimized (WebP preferred) for fast loading.

## Future Enhancements
- Add a real menu with prices once the cafe provides the official menu.
- Integrate an external ordering button linking to Swiggy.
- Add more interactive elements (e.g., carousel, animations) as needed.

## Contact
For any questions or updates, contact the cafe owner at +91 7947149501.