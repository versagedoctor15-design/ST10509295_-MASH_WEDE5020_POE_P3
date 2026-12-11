CHANGELOG — THE CAPITAL APPAREL (Part 2 to Part 3 & Resubmission)

All notable changes made to address Part 2 lecturer feedback, implement Part 3 functionality, and resolve Part 3 rubric findings are documented below.

[1.2.0] — Part 3 Resubmission Fixes (Deployment, Forms, SEO & Documentation)

Fixed (Site-Wide & Deployment)

Cross-Page Navigation & File Consistency (index.html, about.html, gallery.html, enqueries.html, contact.html): Standardised navigation links across all 5 HTML pages to point accurately to enqueries.html, eliminating 404 broken links.

Script Inclusion (index.html, about.html, enqueries.html, contact.html): Added <script src="js/main.js" defer></script> to every HTML page so mobile navigation, dynamic footer year (#year), scroll animations, and back-to-top controls execute consistently site-wide.

Footer Cleanup: Removed stray "now.gg" placeholder text from footers across all pages and replaced static dates with dynamic <span id="year">2026</span>.

Fixed (Interactive Functionality)

Gallery Lightbox & Dynamic Grid (gallery.html, js/main.js, css/style.css): Replaced broken hardcoded gallery markup (including an unclosed <div> in Product 5) with #gallery-grid rendered dynamically from products in js/main.js. Added .lightbox-trigger, responsive max-width: 90%; max-height: 80%; object-fit: contain image sizing, caption output, and ESC/backdrop close handling.

Combined Search, Filter & Sort (js/main.js, gallery.html): Unified category filtering (filterProducts), live keyword search (searchProducts), and sorting (sortProducts) so active filters and search queries work together with live #productCount updates.

Interactive Leaflet Map (contact.html, css/style.css, js/main.js): Added Leaflet CSS/JS, defined explicit #map dimensions (height: 380px; width: 100%), configured the Pretoria marker popup (-25.7479, 28.2293), and added map.invalidateSize() handling.

Enquiry & Contact Forms (enqueries.html, contact.html, js/main.js):

Added explicit <label for="..."> associations and matching element IDs (eName, eEmail, ePhone, enquiryProduct, eMessage, cName, cEmail, cType, cMessage).

Applied consistent .error field highlighting and bulleted .error-box summaries.

Added immediate loading and .success-box confirmation responses (#enquiryStatus, #contactStatus) upon valid submission.

Enforced single-open FAQ accordion behaviour on enqueries.html.

Fixed (SEO & Performance)

Meta Descriptions & Canonical URLs: Added unique, page-specific <meta name="description">, refined <meta name="keywords">, and <link rel="canonical"> tags to all 5 HTML pages.

Technical SEO (sitemap.xml, robots.txt): Corrected the live Netlify domain to https://thecapitalapparel-st10509295.netlify.app in both files and included all 5 live pages in sitemap.xml.

Image Optimisation (images/): Compressed womens-logo-tee.jpeg to under 200 KB so every asset in images/ meets the <200 KB performance target.

[1.1.0] — Part 3 Initial Implementation (Responding to Part 2 Feedback)

Added (Addressing Part 2 Feedback)

Interactive Product Browsing (Part 2 Feedback: Static gallery required user interaction): Built JavaScript product rendering, category filtering, search, sorting, and lightbox image previewing.

Client-Side Form Validation (Part 2 Feedback: Forms needed input validation and user feedback): Implemented custom regex validation for South African phone numbers (/^0[0-9]{9}$/), email addresses, and minimum message lengths.

Location Visibility (Part 2 Feedback: Improve local business context): Integrated an interactive Leaflet.js map displaying THE CAPITAL APPAREL's Pretoria location.

Responsive Navigation & Motion (Part 2 Feedback: Refine mobile usability and visual polish): Implemented a mobile hamburger toggle, smooth back-to-top button, and IntersectionObserver fade-in transitions.

Live Hosting: Connected the GitHub repository to Netlify for continuous HTTPS deployment.

[1.0.0] — Part 2 Static Prototype

Completed 5-page semantic HTML5 and CSS3 layout (index.html, about.html, gallery.html, enqueries.html, contact.html) with brand typography (Oswald and Montserrat) and responsive grid breakpoints.
