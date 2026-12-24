SUJIT VISHWAKARMA – PORTFOLIO WEBSITE (full source)

website/   = the finished website. This is the folder you put online (Netlify).
  index.html            Home page (HTML)
  work.html             All work page (HTML)
  css/site.css          Main design: colours, layout, phone sizes (CSS)
  css/case.css          Case study styles (CSS)
  js/app.js             Smooth scrolling, twinkling dots, menus, case panels (JavaScript)
  js/extra.js           Website viewer: Story / Desktop / Mobile, before–after slider (JavaScript)
  js/stories.js         Text of every website story (JavaScript)
  assets/               All pictures: screenshots, logos, photos (WebP and PNG)
  assets/brand/         Sivoura and Ujiyara brand book pages
  assets/web/           Website screenshots (desktop, phone, full page, before)
  Sujit_Vish_ProductDesigner.pdf   Résumé
  HOW-TO-GO-LIVE.txt    Steps to put the site online

build-tools/ = only needed to rebuild the pages (Python)
  build.py   builds index.html and work.html
  cases.py   text of the short Vidhan Bhavan and Comfort Fincap case studies
  base.html  starting template used by build.py
  Run: python3 build.py   (from a folder that has the website files)

Languages used: HTML, CSS, JavaScript (website) and Python (build tools only).
Outside libraries: Lenis 1.1.13 for smooth scrolling (loaded from jsdelivr) and Google Fonts
(Instrument Serif, Inter). No other code from other sites.
Icons: drawn with text and CSS, so there are no separate SVG files. All images are WebP/PNG.
