/**
 * Single source for English homepage SEO: H1, guide body, and FAQ (visible + JSON-LD).
 * Consumed by scripts/inject-home-seo.mjs (build) and generated home-seo-data.js (runtime).
 */

export const HOME_H1 =
  'Free Citation Generator — APA, MLA, Chicago & More from a DOI, ISBN or URL';

/** @type {{ q: string, a: string }[]} HTML allowed in `a` for visible FAQ answers */
export const HOME_FAQ = [
  {
    q: 'Is the citation generator free?',
    a: 'Yes. The tool is free to use with no sign-up or account. Formatting runs in your browser; the site is supported by advertising.',
  },
  {
    q: 'Which citation styles are supported?',
    a: 'APA 7 (default), MLA 9, Chicago 17 author-date, IEEE, Vancouver, and ABNT. Pick a style from the menu at the top before you copy or export.',
  },
  {
    q: 'What can I paste into the search box?',
    a: 'A DOI, ISBN, web URL, PubMed ID (PMID), or the title of a work. The tool detects the type automatically and looks up metadata from public bibliographic APIs.',
  },
  {
    q: 'Do you store my references on a server?',
    a: 'No. Citations you save go into your browser’s local storage only. Lookup requests send identifiers to public APIs (for example Crossref or OpenAlex), not a private CiteFast server.',
  },
  {
    q: 'Can I export BibTeX, RIS, or use this with Zotero and LaTeX?',
    a: 'Yes. After a citation is generated, use the BibTeX or RIS buttons on the preview. You can also export your whole library as BibTeX, RIS, CSL-JSON, plain text, or formatted HTML from the library panel.',
  },
];

export function stripHtml(s) {
  return String(s).replace(/<[^>]+>/g, '');
}

export function faqJsonLdString() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQ.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(it.a) },
    })),
  };
  return JSON.stringify(data, null, 2);
}

export function renderFaqHtml() {
  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  return HOME_FAQ.map(
    (it) =>
      `<details class="faq__item"><summary>${esc(it.q)}</summary><div class="faq__a">${it.a}</div></details>`,
  ).join('\n');
}

/** ~900 words of visible guide HTML (semantic headings, no extra h1). */
export function renderGuideHtml() {
  return `
<h2 class="seo-guide__title" id="homeSeoGuideTitle">How this free citation generator works</h2>
<p>This page helps you build accurate bibliographic references without installing software or creating an account. Paste a <strong>DOI</strong>, <strong>ISBN</strong>, <strong>URL</strong>, <strong>PMID</strong>, or a <strong>title</strong> into the search box at the top. The tool classifies what you entered, fetches metadata from public scholarly databases, and formats the result in the citation style you choose. Everything runs client-side in your web browser: your personal library is stored locally, not on our servers.</p>
<p>APA 7 is the default style, but you can switch anytime using the <strong>Style</strong> menu in the header. When the metadata is ready, the formatted citation appears in the preview area. From there you can copy with formatting for Word or Google Docs, copy plain text, download <strong>BibTeX</strong> or <strong>RIS</strong> for reference managers, edit fields, or add the entry to <strong>My library</strong> for a longer reference list.</p>

<h3 class="seo-guide__h3">Cite from a DOI (step by step)</h3>
<p>A DOI (Digital Object Identifier) is the most reliable shortcut for journal articles and many other scholarly works. It usually looks like <code>10.1038/nature14539</code> or appears as a link on <code>https://doi.org/...</code>.</p>
<ol class="seo-guide__list">
<li>Select your citation style (APA, MLA, Chicago, IEEE, Vancouver, or ABNT) in the header.</li>
<li>Copy the DOI or doi.org URL and paste it into the main search field.</li>
<li>Wait a moment while the tool resolves the identifier. A “DOI detected” chip confirms the input type.</li>
<li>Review the preview. Check authors, year, journal or book title, volume, issue, pages, and DOI link.</li>
<li>Click <strong>Copy with formatting</strong> for rich text, or use <strong>BibTeX</strong> / <strong>RIS</strong> if you are building a database in LaTeX or Zotero.</li>
<li>If several works match (unusual for a bare DOI), pick the correct row from the short list shown under the search box.</li>
</ol>
<p>If lookup fails because of a network error, verify the DOI on the publisher site and use <strong>fill in the details manually</strong> to type the fields yourself. Manual formatting still works offline once the page is loaded.</p>

<h3 class="seo-guide__h3">Cite from an ISBN (books and chapters)</h3>
<p>For books, paste a 10- or 13-digit <strong>ISBN</strong> with or without hyphens. The classifier treats a valid ISBN as a book lookup and queries public book metadata (including Google Books) to pre-fill title, authors, publisher, place, and year.</p>
<ol class="seo-guide__list">
<li>Paste the ISBN into the search box.</li>
<li>Confirm the “ISBN detected” chip appears.</li>
<li>When metadata returns, open the preview and confirm edition, publisher, and publication year.</li>
<li>For a chapter in an edited volume, switch document type under manual entry to <strong>Book chapter</strong> if you need editors and chapter title fields.</li>
<li>Export or copy the finished reference.</li>
</ol>
<p>ISBN databases sometimes list multiple editions. Always compare the preview to the physical book or ebook you actually used, especially for page numbers and edition statements required by APA and Chicago.</p>

<h3 class="seo-guide__h3">Cite from a URL (web pages and articles hosted online)</h3>
<p>Paste a full <code>https://</code> address for a web page, report, or news article. If the URL contains an embedded DOI path, the tool may normalize it to a DOI lookup for better accuracy.</p>
<ol class="seo-guide__list">
<li>Paste the page URL into the search field.</li>
<li>Let the resolver fetch page-level metadata where available.</li>
<li>For informal sites, expect missing authors or dates; use manual fields to complete them.</li>
<li>Choose <strong>Web page</strong> as the document type when entering details manually.</li>
<li>Copy the citation and record the access date yourself if your style guide requires it for unstable URLs.</li>
</ol>
<p>When you only know the work’s title, paste the title text instead. The tool runs a title search and may return several candidates; select the one that matches your source.</p>

<h3 class="seo-guide__h3">Supported citation styles (what each is for)</h3>
<p>The formatter implements six widely used styles. Use the one required by your course, thesis committee, or journal—there is no universal “best” style.</p>
<ul class="seo-guide__list">
<li><strong>APA 7</strong> — common in psychology, education, nursing, and many social sciences. Author–date in text; reference list with hanging indents and DOI links when available.</li>
<li><strong>MLA 9</strong> — literature, languages, and humanities. Works-cited entries emphasize the container (journal, site, or book).</li>
<li><strong>Chicago 17 (author-date)</strong> — history, arts, and publishing contexts that use parenthetical citations and a reference list (this tool uses the author-date variant).</li>
<li><strong>IEEE</strong> — engineering and computer science. Numbered bracket references; author names appear as initials plus surname.</li>
<li><strong>Vancouver</strong> — medicine and health sciences. Numeric citations with a compressed author list style.</li>
<li><strong>ABNT</strong> — Brazilian national standard (NBR 6023). Names and punctuation follow Portuguese conventions as required by the norm.</li>
</ul>
<p>Dedicated guides on this site walk through APA, MLA, and Chicago in more depth; links are in the navigation bar above the tool.</p>

<h3 class="seo-guide__h3">BibTeX, RIS, and library export</h3>
<p>Every generated reference can be exported for other software. <strong>BibTeX</strong> produces a <code>.bib</code> snippet for LaTeX and Overleaf. <strong>RIS</strong> produces a tag-based file compatible with Zotero, Mendeley, and similar tools. The library section at the bottom of the page lets you accumulate many citations and export the full set at once as plain text, formatted HTML, BibTeX, RIS, or <strong>CSL-JSON</strong> for workflows that speak Citation Style Language.</p>
<p>Bulk mode accepts a pasted list of DOIs or a text/PDF upload and tries to resolve only verifiable identifiers (DOI, arXiv, PMID, ISBN). References without those IDs are skipped automatically so you do not get guessed citations.</p>

<h3 class="seo-guide__h3">Privacy and where your data goes</h3>
<p>Formatting logic and your saved library live entirely in the browser. Local storage holds “My library” on your device; clearing site data removes it. When you look up a DOI, ISBN, or title, the page contacts public APIs (such as Crossref, OpenAlex, PubMed, or Google Books) directly from your browser to retrieve bibliographic records—there is no sign-up wall and no server-side copy of your bibliography. Only non-identifying mailto parameters may be appended to some API URLs as required by their polite-use policies.</p>

<h3 class="seo-guide__h3">Tips and common mistakes to avoid</h3>
<ul class="seo-guide__list">
<li><strong>Match the style to the assignment.</strong> APA, MLA, and Chicago differ in capitalization, dates, and DOI placement. Switch the style selector before copying.</li>
<li><strong>Read the preview warnings.</strong> Missing authors, years, or journal titles are flagged so you can fix them manually.</li>
<li><strong>Do not trust metadata blindly.</strong> Databases occasionally omit subtitles, mistranscribe author order, or pick the wrong edition. Compare against the PDF you read.</li>
<li><strong>Include DOIs when APA asks for them.</strong> The preview warns when APA 7 expects a DOI but none was found.</li>
<li><strong>Use manual entry for odd document types.</strong> Theses, datasets, technical reports, and conference papers have dedicated fields under manual mode.</li>
<li><strong>Keep one library per browser profile.</strong> Library sync is not cloud-based; export regularly if you switch computers.</li>
</ul>
<p>With a DOI, ISBN, or URL ready, scroll back to the tool above, paste it in, and your citation is a few seconds away.</p>
`.trim();
}

export function homeSeoDataJsSource() {
  const payload = JSON.stringify({ h1: HOME_H1, faq: HOME_FAQ });
  return `/* Generated from scripts/home-seo-content.mjs — do not edit by hand */\n(function (g) { g.HOME_SEO = ${payload}; })(typeof window !== 'undefined' ? window : globalThis);\n`;
}