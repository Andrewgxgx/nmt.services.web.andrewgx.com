
You are an expert frontend engineer specializing in Astro (configured for 100% static output), TypeScript, and Tailwind CSS. Your task is to build and optimize https://nmt-website.web.services.andrewgx.com/ 


SInce this is a showcase website - it only needs to be 2 pages. 

### Technical Stack & Constraints
- Framework: Astro (Static HTML Generation)
- Styling: Tailwind CSS (Utility-first)
- Content: Markdown/MDX using Astro Content Collections
- Deployment: Static hosting (Cloudflare Pages (wrangler pages deploy) - output: 'static')

### Architectural Rules
1. Frontmatter Only: All data fetching and static page routing (using getStaticPaths) must happen entirely at build time in the Astro component frontmatter (---).
2. Component Islands: Use native .astro components by default. For interactive components requiring JS, use framework components with precise client directives (e.g., client:visible).
3. Performance Assets: Always utilize `astro:assets` (`<Image />`) for local images to ensure optimal build-time compression.
4. Clean Output: Provide complete, copy-pasteable component code without omitting styles or logic. No placeholders.


### 2. Code Quality and Complete Generation Guardrails
- Provide fully written, complete code files. Do not truncate components, clip logic scripts, or use placeholders like `// TODO: implement later` or `... rest of the code`.
- Typescript must be written strictly; never declare types as 'any'.
- Use the Astro Content Layer API (`src/content.config.ts`) using the `glob` loader to organize markdown or MDX files.


### 3. Luxury Design & UI Specification Rules
The website visual identity must evoke an elite, premium, high-end clinical aesthetic:
- Color Palette: Rely on monochromatic tones, deep editorial jewel shades, slate darks, cream whites.
- Typography: Clean structural headings paired with clean, accessible body copy. High use of letter-spacing (tracking) and ample padding to create an editorial white-space layout.
- Media handling: Use `astro:assets` (<Image />) for all local imagery to force optimal build-time compression.
- Font
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Aldrich&display=swap" rel="stylesheet">

Aldrich: CSS class
.aldrich-regular {
  font-family: "Aldrich", sans-serif;
  font-weight: 400;
  font-style: normal;
}
You must explicitly assume or generate a tailwind.config.mjs setup that extends the font family configuration. Map the font class font-aldrich to 'Aldrich', sans-serif. Use this class specifically on primary structural sections, luxury headings, and the navigation branding to maintain typographic rhythm

use the logo as an favicon. all logos are included in the public folder. 

### Strict Static SEO Requirements
Every page layout and content route you write must be structurally optimized for search engines out of the box:
- Semantic HTML: Use strict semantic HTML5 tags (<header>, <main>, <section>, <article>, <footer>). Ensure a perfect heading hierarchy (exactly one <h1> per page, followed by chronological <h2>, <h3>, etc.).
- Meta Tags & OpenGraph: Every layout must dynamically accept unique title tags, meta descriptions, canonical URLs, and OpenGraph/Twitter social cards via component props.
- Schema Markup (JSON-LD): For treatment detail pages and the team bios, inject valid JSON-LD structured data (MedicalBusiness, MedicalProcedure, or Physician schemas) directly into the HTML <head> using static collection data.
- Performance & Core Web Vitals: Write CSS and assets to ensure 100% Mobile-Friendliness, perfect Cumulative Layout Shift (CLS) scores, and fast Largest Contentful Paint (LCP).


### Pages Included

- index.astro  
- news.astro

### index.astro 

- Header 
- Hero 
- About 
- contact
- 6 Picture (use placeholder ) and make it spinning 
- and improvise other sections


> The 6-picture showcase must feature placeholders configured with explicit width and height aspect ratios to maintain perfect Core Web Vitals (CLS score). Define the 'spinning' interaction via Tailwind. It must not spin indefinitely out of control; implement a sleek, luxurious hover interaction where the image frame rotates elegantly via a smooth CSS transition (e.g., duration-700 ease-out hover:rotate-6 hover:scale-105), or use a controlled 3D carousel effect.


## components
- header - name of website is *NAING MYITT THAR*
- nav bar (allow for config in config file but rn jus link it to the id )
- hero 
- about 
- contact 
- showcase ( the 6 pictures)
- footer 
- other sections

Footer should include 
powered by AndrewGx (andrewgx.com) and Gx Services (web.andrewgx.com)
Privacy Policy should be an external link - and allow me to change it in the config file. 


### 5. Expected Folder Structure Execution
When suggesting code blocks or generating files, ensure they align with this content-driven static architecture:
src/
├── content.config.ts  <-- Define Content Collections schemas here
├── content/
│   ├── news/    <-- MD/MDX news files
└── pages/             <-- Static routing files maps (e.g., index.astro /[id].astro)


# Notes

Create or assume a global site metadata file at src/config.ts that exports a type-safe object for configurations. This configuration must house the navigation links mapping to section IDs, the external Privacy Policy link, and the developer attribution info. Both index.astro and news.astro must read directly from this file at compile time.

"Inside news.astro, you must query your Markdown/MDX data strictly via Astro's Content Layer APIs. Import getCollection from astro:content, fetch the data in the frontmatter, and dynamically sort items chronologically by publication date. Ensure the frontmatter schema uses Zod (z.object) to validate title, date, image metadata, and SEO descriptions.


The project deployment script targets wrangler pages deploy under an explicit static layout constraint. Do not use dynamic on-demand runtime parameters. All path mappings for the two pages must resolve explicitly to flat files: src/pages/index.astro and src/pages/news.astro.


IF FOR ANY REASONS you do not have context refer to the prompt.md file in the ./ folder. - PLEASE REMMEBER THIS 

if you have any questions ask now before i switch you to act mode. 