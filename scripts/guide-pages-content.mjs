/** Long-form how-to guides (English only). Consumed by scripts/prerender-pages.mjs */

export const GUIDE_PAGES = [
  {
    slug: 'how-to-cite-a-website-apa-7',
    title: 'How to Cite a Website in APA 7th Edition (With Examples)',
    description:
      'Step-by-step guide to APA 7 website citations: reference list format, in-text citations, missing author or date, and worked examples. Use our free APA citation generator.',
    h1: 'How to cite a website in APA 7th edition',
    howToName: 'Cite a website in APA 7th edition',
    howToSteps: [
      {
        name: 'Collect the website details',
        text: 'Note the author or organization, publication or last-updated date, page title, site name, and the stable URL you used.',
      },
      {
        name: 'Build the reference list entry',
        text: 'Order elements as author, date, title, site name, and URL. Do not add a retrieval date unless the content is designed to change over time.',
      },
      {
        name: 'Write the in-text citation',
        text: 'Use parenthetical (Author, year) or narrative Author (year) form. When there is no author, use the title or site name instead.',
      },
      {
        name: 'Proofread against APA 7',
        text: 'Check italics on the page title, sentence case for titles, and a live HTTPS link. Generate a draft with the free citation tool and edit fields if metadata is incomplete.',
      },
    ],
    faq: [
      {
        q: 'Do I need a retrieval date for every website in APA 7?',
        a: 'No. APA 7 requires a retrieval date only when the page content is expected to change and is not archived (for example, a wiki entry or a dashboard). For most news articles and stable reports, the URL alone is enough.',
      },
      {
        q: 'How do I cite a website with no author in APA 7?',
        a: 'Move the title to the author position. Italicize standalone web documents; for a page within a larger site, use quotation marks for the page title and regular type for the site name in the source element.',
      },
      {
        q: 'Should the website title be italicized in APA 7?',
        a: 'Italicize the title when it stands alone as a document (for example, a report PDF on a site). Use sentence case and no italics for regular article or blog post titles on a website, following APA’s distinction between standalone works and pages within a site.',
      },
    ],
    body: `<p class="updated">Practical APA 7 reference for students and researchers · Works with our <a href="/">Free Citation Generator</a> (select <strong>APA 7</strong>)</p>

<p>APA 7th edition is the standard for psychology, education, nursing, and many social-science courses. Websites are common sources, but they are also the easiest to format incorrectly because author names and dates are often missing from the page. This guide walks through both the <strong>reference list entry</strong> and the <strong>in-text citation</strong>, then shows fixed examples you can compare to your own work.</p>

<p>Before you type anything, open the <a href="/">citation tool on this site</a>, paste the page URL into the search box, and let it pull metadata from public bibliographic databases. Review every field in the preview—especially author and date—and adjust them in manual entry if the site omitted them. The generator follows CiteFast’s APA 7 rules; you remain responsible for matching your instructor’s exceptions.</p>

<h2>What goes into an APA 7 website reference</h2>
<p>APA reference entries for online pages generally include, in order:</p>
<ul>
<li><strong>Author.</strong> A person, several authors, or an organizational author (a government agency, university, or company).</li>
<li><strong>Date.</strong> The publication date or “last updated” date shown on the page. If no date appears, use <code>n.d.</code> (no date).</li>
<li><strong>Title of the page.</strong> Sentence case for ordinary web articles; italicize when the page is a standalone work such as a report.</li>
<li><strong>Site name.</strong> The larger website (not the browser tab text). Omit when it duplicates the author.</li>
<li><strong>URL.</strong> A direct, working link. APA prefers HTTPS links without a line break.</li>
</ul>
<p>Retrieval dates are <strong>not</strong> required for most academic uses in APA 7. Add “Retrieved Month Day, Year, from” only when the content is designed to change over time and is not versioned or archived.</p>

<h2>Step 1: Find author and date on the page</h2>
<p>Scroll the article for a byline, “posted on” line, or “last reviewed” stamp in the footer. Organization names count as authors when no person is listed—for example, <em>Centers for Disease Control and Prevention</em> or <em>American Psychological Association</em>. If the homepage of a site is the document you cite, the site name is often both author and publisher.</p>
<p>When only a copyright year appears in the footer, use that year only if it clearly refers to the page content, not the whole site’s template. When in doubt, use <code>n.d.</code> and mention the absence of a date in your in-text citation.</p>

<h2>Step 2: Format the reference list entry</h2>
<p>Use a hanging indent in your reference list. A typical article on a website looks like this pattern:</p>
<p><strong>Author, A. A. (Year, Month Day). Title of page. <em>Site Name</em>. URL</strong></p>
<p>Italicize the site name when it is distinct from the author. If the author and site are the same, omit the site name to avoid repetition, per APA guidance.</p>

<h3>Example A — News article with a person as author</h3>
<p class="cite-example"><strong>Reference:</strong><br>
Kolata, G. (2024, March 12). How sleep shapes memory in older adults. <em>The New York Times</em>. https://www.nytimes.com/2024/03/12/health/sleep-memory-aging.html</p>
<p class="cite-example"><strong>In-text:</strong> (Kolata, 2024) or Kolata (2024) wrote that…</p>

<h3>Example B — Government or organization as author</h3>
<p class="cite-example"><strong>Reference:</strong><br>
National Institute of Mental Health. (2023, February). Depression. https://www.nimh.nih.gov/health/topics/depression</p>
<p class="cite-example"><strong>In-text:</strong> (National Institute of Mental Health, 2023)</p>

<h3>Example C — No author listed</h3>
<p>Move the title to the author spot. Shorten a long title in the in-text citation (first few words in quotation marks).</p>
<p class="cite-example"><strong>Reference:</strong><br>
<code class="cite-block">Therapy dogs on campus. (n.d.). University Wellness Center. https://example.edu/wellness/therapy-dogs</code></p>
<p class="cite-example"><strong>In-text:</strong> (“Therapy Dogs,” n.d.)</p>

<h2>Step 3: Write in-text citations that match the reference</h2>
<p>APA uses author–date parenthetical citations: <code>(Author, year)</code>. For organizational authors, spell the name the first time if it is long, then abbreviate if the abbreviation is familiar (e.g., CDC). When there is no author, use the first few words of the reference title in quotation marks plus the year or <code>n.d.</code></p>
<p>For paraphrases and quotes alike, include page or paragraph numbers when they exist on the web page (use “para.” for paragraph numbers). If the page has section headings instead of numbers, cite the heading name.</p>

<h2>Special cases that trip people up</h2>
<ul>
<li><strong>Multiple pages from the same site.</strong> Each URL gets its own reference entry, even on the same domain.</li>
<li><strong>PDF on a website.</strong> Treat as a report if it is standalone: italicize the report title and include the hosting site and URL.</li>
<li><strong>Social media vs. website.</strong> APA has distinct patterns for tweets and Facebook posts; a regular HTML article on an organization’s site uses the website format above.</li>
<li><strong>DOI on a web article.</strong> If the publisher gives a DOI, include <code>https://doi.org/...</code> instead of the journal homepage URL, even when you read the PDF online.</li>
</ul>

<h2>Generate the citation automatically</h2>
<p>On the <a href="/apa-citation-generator/">APA citation generator page</a> or the <a href="/">home tool</a>, choose <strong>APA 7</strong>, paste the article URL, and click through to the preview. Use <strong>Copy with formatting</strong> for Word or Google Docs, or export <strong>BibTeX</strong> / <strong>RIS</strong> for reference managers. If lookup returns the wrong author, expand <strong>fill in the details manually</strong>, set document type to <strong>Web page</strong>, and type the corrected fields.</p>
<p>Always compare the generated line to this guide and to the official <em>Publication Manual of the American Psychological Association</em> (7th ed.) before you submit your paper.</p>
<p><a class="btn btn--primary" href="/">Cite this website in APA 7 now</a></p>`,
  },
  {
    slug: 'how-to-cite-a-youtube-video-mla-9',
    title: 'How to Cite a YouTube Video in MLA 9 (Step-by-Step Guide)',
    description:
      'Learn MLA 9 works-cited format for YouTube videos: creator, title, platform, upload date, and URL—with examples and in-text citations. Free MLA citation generator.',
    h1: 'How to cite a YouTube video in MLA 9',
    howToName: 'Cite a YouTube video in MLA 9th edition',
    howToSteps: [
      {
        name: 'Identify the creator',
        text: 'Use the individual, band, group, or channel name shown as the uploader when it reflects authorship. If the uploader is not the creator, start with the creator’s name and clarify roles in optional notes if your instructor allows.',
      },
      {
        name: 'Record the core works-cited elements',
        text: 'Gather the video title in quotation marks, the hosting platform italicized (YouTube), the upload date, and the video URL or shortened youtu.be link.',
      },
      {
        name: 'Assemble the MLA 9 entry',
        text: 'Follow Creator. "Title." Platform, upload date, URL.',
      },
      {
        name: 'Match your in-text citation',
        text: 'MLA in-text citations use the creator’s last name and a time stamp for direct quotes from the video.',
      },
    ],
    faq: [
      {
        q: 'Who is the author of a YouTube video in MLA 9?',
        a: 'The author is usually the person or entity credited as the video creator. When the uploader is an unrelated account, begin with the creator named in the video or description, not the uploader username, if you can verify it.',
      },
      {
        q: 'Do I italicize YouTube video titles in MLA 9?',
        a: 'Put the video title in quotation marks. Italicize the platform name YouTube as the container, along with any separate series title if the video is part of a numbered series.',
      },
      {
        q: 'How do I cite a timestamp in MLA?',
        a: 'In the in-text citation, include the time range for the clip you quote, formatted as minutes:seconds (for example, Smith 4:15-4:22). The works-cited entry still lists the full video URL without timestamps.',
      },
    ],
    body: `<p class="updated">MLA 9 works-cited help for humanities papers · Pair with our <a href="/">Free Citation Generator</a> (select <strong>MLA 9</strong>)</p>

<p>YouTube videos appear in presentations, literature reviews, and language assignments, but MLA 9 treats them as online videos in a container—not as informal footnotes. MLA’s “container” model means the <strong>platform</strong> (YouTube) is a core element, just like a journal title for an article. This guide shows the standard works-cited pattern, in-text citations with timestamps, and what to do when the uploader is not the person on screen.</p>

<p>Start with the <a href="/mla-citation-generator/">MLA citation generator</a> or the <a href="/">main tool</a>: set style to <strong>MLA 9</strong>, paste the video URL, and confirm the title and uploader in the preview. YouTube metadata is not always reliable—especially for reposts—so expect to edit the creator field manually.</p>

<h2>Core MLA 9 pattern for a YouTube video</h2>
<p>The works-cited entry usually follows this sequence:</p>
<p><strong>Creator last name, First name (or channel name). “Title of Video.” <em>YouTube</em>, uploaded by Name if different, Day Month Year, URL.</strong></p>
<p>MLA 9 dropped the city of publication requirement and de-emphasized static URLs, but a direct video link is still expected so readers can watch the same clip. Use the canonical <code>https://www.youtube.com/watch?v=</code> form when possible.</p>

<h2>Step 1: Decide who the “author” is</h2>
<p>Prefer the <strong>creator</strong> whose intellectual work the video represents: the presenter, filmmaker, musician, or official channel of an organization. The clickable uploader name is a good default when it matches that creator. When a fan channel re-uploads someone else’s lecture, search the description for the original speaker and cite them instead of the re-uploader.</p>
<p>For channels that omit personal names (for example, <em>Kurzgesagt – In a Nutshell</em>), you may use the channel name as the author entry and skip reversing it as a personal name, consistent with MLA’s guidance on online handles that are not standard first/last names.</p>

<h2>Step 2: Write the works-cited entry</h2>
<p>Place the video title in <strong>title case</strong> inside quotation marks. Italicize <em>YouTube</em>. Give the <strong>upload day month year</strong> as shown under the video (not the date you viewed it). End with the URL; MLA discourages unnecessary “https://” prefixes but allows them—be consistent with your paper.</p>

<h3>Example A — Presenter with a personal channel</h3>
<p class="cite-example"><strong>Works cited:</strong><br>
David, Larry. “Tips on Public Speaking.” <em>YouTube</em>, 3 May 2019, https://www.youtube.com/watch?v=example1.</p>
<p class="cite-example"><strong>In-text:</strong> David argues that brevity keeps audiences engaged (2:14-2:40).</p>

<h3>Example B — Organization channel</h3>
<p class="cite-example"><strong>Works cited:</strong><br>
Ted-Ed. “The Science of Stage Fright.” <em>YouTube</em>, 12 Nov. 2018, https://www.youtube.com/watch?v=example2.</p>
<p class="cite-example"><strong>In-text:</strong> (Ted-Ed 0:45)</p>

<h3>Example C — Uploader differs from creator</h3>
<p>When the person who uploaded the file is not the speaker, MLA allows an optional “uploaded by” clause after the platform. Consult your instructor—some courses prefer citing the lecture series site instead of a copy on YouTube.</p>
<p class="cite-example"><strong>Works cited:</strong><br>
Ng, Andrew. “Machine Learning Introduction.” <em>YouTube</em>, uploaded by StanfordOnline, 6 Sept. 2018, https://www.youtube.com/watch?v=example3.</p>

<h2>Step 3: In-text citations and timestamps</h2>
<p>MLA parenthetical citations for videos use the author’s last name (or shortened channel name) and a <strong>timestamp</strong> for quotations or specific claims tied to a moment in the clip. Write timestamps in minute:second form without leading zeroes on minutes: <code>4:05</code>, <code>12:48-13:02</code>.</p>
<p>For paraphrases of an entire video’s argument, you may omit the timestamp, but page-equivalent precision is still good practice when the video is long.</p>

<h2>Step 4: Optional elements MLA 9 allows</h2>
<ul>
<li><strong>Original publication date</strong> if the video is a recording of an older lecture—add it after the title when known.</li>
<li><strong>Series title</strong> if the video is one episode in a named playlist or series; italicize the series and number the episode if applicable.</li>
<li><strong>Comments or timestamps in the title</strong> as they appear on YouTube, but remove clickbait brackets if your instructor prefers formal titles—note the change in square brackets per MLA optional-element rules.</li>
</ul>

<h2>Common mistakes to avoid</h2>
<ul>
<li><strong>Treating the video title like a journal.</strong> Quotation marks, not italics, for the video title; italics belong to <em>YouTube</em> as platform.</li>
<li><strong>Using “n.d.” for missing dates.</strong> YouTube almost always shows an upload date—use it. If a live stream is still processing, use the date the archived version appeared.</li>
<li><strong>Citing the homepage only.</strong> Link to the individual watch page, not <code>youtube.com</code> generically.</li>
<li><strong>Ignoring ads and auto-generated music credits.</strong> They are not authors; keep the creator you analyzed.</li>
</ul>

<h2>Use the free MLA tool on this site</h2>
<p>Open the <a href="/">Free Citation Generator</a>, choose <strong>MLA 9</strong>, and paste the watch URL. The classifier treats it as a web source; switch document type to <strong>Web page</strong> or equivalent in manual mode to enter the creator, quoted title, platform <em>YouTube</em>, upload date, and URL. Copy the works-cited line with formatting, or export BibTeX/RIS if you are building a shared library in Zotero.</p>
<p>Double-check punctuation—MLA is picky about commas after creators and before dates—and compare against the <em>MLA Handbook</em> (9th ed.) before you turn in your assignment.</p>
<p><a class="btn btn--primary" href="/">Cite this YouTube video in MLA 9</a></p>`,
  },
];