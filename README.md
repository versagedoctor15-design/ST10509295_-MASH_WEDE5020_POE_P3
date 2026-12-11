THE CAPITAL APPAREL — WEDE5020 POE Part 3

Student Number: ST10509295

Student Name: Karabo Mashishi

Module: WEDE5020 — Web Development (Introduction)

Organization: THE CAPITAL APPAREL (Pretoria, South Africa)

Live Deployment (Netlify): https://thecapitalapparel-st10509295.netlify.app

GitHub Repository: https://github.com/versagedoctor15-design/ST10509295_-MASH_WEDE5020_POE_P3

1. Project Overview

THE CAPITAL APPAREL is a responsive, interactive streetwear showcase and customer enquiry web application based in Pretoria, South Africa. Developed across Parts 1, 2, and 3 of the WEDE5020 Portfolio of Evidence (POE), the Part 3 release transforms the static Part 2 prototype into a dynamic, search-engine-optimised, and publicly hosted web application.

Core Features

Dynamic Product Gallery (gallery.html & js/main.js): Renders 6 streetwear items dynamically from a structured JavaScript array with live product counts (Showing X of 6 products).

Live Search, Category Filter & Sorting: Real-time keyword search, category filtering (All, Men, Women, Unisex, Hoodies & Crewnecks), and price/alphabetical sorting (Low to High, High to Low, Name A–Z).

Responsive Lightbox & Product Enquiry Modal: Clicking any product image opens a keyboard-accessible (ESC or click outside) full-view lightbox with caption details; clicking Enquire launches a quick-enquiry modal.

Validated Enquiry & Contact Forms (enqueries.html & contact.html): Client-side validation with regular expressions, accessible <label for="..."> associations, .error field highlighting, .error-box summaries, and asynchronous .success-box confirmation states.

Interactive FAQ Accordion & Leaflet Map: Single-open FAQ accordion on enqueries.html and an interactive OpenStreetMap/Leaflet map on contact.html pinned to Pretoria (-25.7479, 28.2293).

On-Page & Technical SEO: Unique <title>, <meta name="description">, <meta name="keywords">, <link rel="canonical">, semantic HTML5 landmarks, robots.txt, and sitemap.xml.

2. Folder Structure

ST10509295_MASH_WEDE5020_POE_P3/
├── index.html          # Home page with brand hero and navigation
├── about.html          # Brand story and mission statement
├── gallery.html        # Dynamic product gallery, filters, search, sort & lightbox
├── enqueries.html      # Product/order enquiry form with validation & FAQ accordion
├── contact.html        # Business contact details, contact form & Leaflet map
├── css/
│   └── style.css       # Responsive grid/flex layout, mobile menu, lightbox & form styles
├── js/
│   └── main.js         # Dynamic rendering, search/filter/sort, validation, map & UI controls
├── images/             # Optimised JPEG product photography and brand logo (<200 KB each)
├── robots.txt          # Search engine crawl rules and live sitemap reference
├── sitemap.xml         # XML sitemap covering all 5 live HTML pages
├── CHANGELOG.md        # Detailed Part 2 to Part 3 development and feedback changelog
└── README.md           # Project documentation and deployment guide


3. Technologies Used

HTML5: Semantic structure (<header>, <nav>, <main>, <section>, <article>, <footer>) and accessible form labels.

CSS3: Custom properties (:root), CSS Grid, Flexbox, responsive media queries (1023px and 767px breakpoints), and keyframe animations.

JavaScript (ES6+): DOM manipulation, IntersectionObserver scroll animations, regular expression form validation, and event delegation.

Leaflet.js (v1.9.4): Interactive OpenStreetMap integration on contact.html.

Git, GitHub & Netlify: Version control with descriptive commits and automated continuous deployment over HTTPS.

4. Local Setup & Verification

Clone the repository:

git clone https://github.com/versagedoctor15-design/ST10509295_-MASH_WEDE5020_POE_P3.git


Open index.html in a modern browser (or serve via VS Code Live Server).

Verify all 5 pages (index.html, about.html, gallery.html, enqueries.html, contact.html), sitemap.xml, and robots.txt load with zero console errors.
