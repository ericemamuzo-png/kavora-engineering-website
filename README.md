# KAVORA Engineering & Construction — Website Source

A responsive multi-page static website for a fictional engineering/construction portfolio concept.

## Included
- Home, About, Services, Careers and Contact pages
- Six individual project case-study pages
- Responsive mobile navigation
- Scroll reveal effects
- Email-draft contact form placeholder
- SVG image placeholders so the site runs immediately without missing assets

## Important fictional-content disclosure
KAVORA and all project names, locations, quantities, technical descriptions and project sequences are invented concept content. They are not real client work, completed contracts, verified engineering designs or construction instructions. Keep the disclosure visible when using this as a portfolio demonstration.

## Preview locally
Open `index.html` in a browser. For deployment, upload the complete folder contents to a GitHub repository and import it into Vercel as a static site. No build command is required; set the output directory to `.` if Vercel asks.

## Replace placeholders
Replace SVGs in `assets/images/` with your own licensed project photographs, retaining the same filenames or updating the CSS references in `assets/css/style.css`.
For a video hero, see `assets/video/README.txt`.

## Contact form
The contact form currently does not send data. In `assets/js/main.js`, replace `REPLACE_WITH_REAL_EMAIL@example.com` with an email address to make it open a mail draft. For production, connect a secure form backend and add spam protection.

## No backend / admin panel
This package is a complete front-end website. It does not include a database, login, CMS or admin dashboard.
