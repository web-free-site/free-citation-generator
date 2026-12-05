#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {
  HOME_H1,
  faqJsonLdString,
  homeSeoDataJsSource,
  renderFaqHtml,
  renderGuideHtml,
} from './home-seo-content.mjs';

const distRoot = path.resolve(process.argv[2] || 'dist');
const indexPath = path.join(distRoot, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.warn('inject-home-seo: no dist/index.html, skipping');
  process.exit(0);
}

let html = fs.readFileSync(indexPath, 'utf8');

// H1 (exactly one on homepage)
html = html.replace(
  /<h1 class="hero__title" id="heroTitle">[\s\S]*?<\/h1>/,
  `<h1 class="hero__title" id="heroTitle">${HOME_H1}</h1>`,
);

// SEO guide section
const guideBlock = `<section id="homeSeoGuide" class="seo-guide" aria-labelledby="homeSeoGuideTitle">\n${renderGuideHtml()}\n</section>`;
if (html.includes('id="homeSeoGuide"')) {
  html = html.replace(
    /<section id="homeSeoGuide"[\s\S]*?<\/section>/,
    guideBlock,
  );
} else {
  html = html.replace(
    /(\s*)<section class="faq">/,
    `$1${guideBlock}\n$1<section class="faq">`,
  );
}

// Visible FAQ (static HTML for crawlers)
const faqInner = renderFaqHtml();
html = html.replace(
  /<div id="faqList" class="faq__list">[\s\S]*?<\/div>/,
  `<div id="faqList" class="faq__list">\n${faqInner}\n</div>`,
);

// FAQPage JSON-LD (keep WebApplication block untouched)
const faqLd = `<script type="application/ld+json" id="faqPageLd">\n${faqJsonLdString()}\n</script>`;
if (html.includes('id="faqPageLd"')) {
  html = html.replace(
    /<script type="application\/ld\+json" id="faqPageLd">[\s\S]*?<\/script>/,
    faqLd,
  );
} else {
  html = html.replace(
    /(<script type="application\/ld\+json">\s*\{[\s\S]*?"@type": "FAQPage"[\s\S]*?<\/script>)/,
    faqLd,
  );
}

fs.writeFileSync(indexPath, html);

const dataJsDir = path.join(distRoot, 'assets/js');
fs.mkdirSync(dataJsDir, { recursive: true });
fs.writeFileSync(path.join(dataJsDir, 'home-seo-data.js'), homeSeoDataJsSource());

console.log('inject-home-seo: updated dist/index.html and assets/js/home-seo-data.js');