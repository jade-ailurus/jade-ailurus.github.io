# Jaehyun Park — academic website

A static academic website with the essential introduction, research, background,
and contact information on one page.

## Structure

- `index.html`: the main profile, ordered as introduction, Education,
  Publication, Projects, Research Experience, Awards & Scholarships,
  Service and Leadership, Skills, and Posts. The top navigation groups these as
  Research (Publication, Projects, Research Experience), Background
  (Awards, Service, Skills), and Posts. The CV link in the introduction opens
  the full CV.
  `#coursework` smoothly opens the course list in Education.
- `profile.css` and `profile.js`: the main profile's presentation and interactions.
- `academic.css`: shared typography and colors for supporting pages.
- `docs/cv-full.pdf` is the full CV. `docs/cv.pdf` is a byte-identical copy for
  existing direct links.
- `projects/`: concise project details.
- `letters/academic-journey.html`: "Designing my academic path: Mathematical Modeling for Complex Systems", linked
  from the introduction's academic-journey link and Posts.
- `blog/post-1.html` and `blog/post-2.html`: posts with a TBD body, using the
  same template as the academic-journey essay.
- `blog.html`, `blog/`, `philosophy.html`, and `philosophy/`: retained supporting
  pages; the five removed essays are excluded from the post listings.
- `styles.css`, `list.css`, `post.css`, and `script.js`: styles and interactions
  used by the existing article and listing pages.
- `about.html`, `projects.html`, `publications.html`, and `tmi.html`: compatibility
  redirects to sections of the main profile.
- `documents.html` and `cv.html`: compatibility redirects to the full CV.

## Updating content

Keep the profile, project summaries, and full CV consistent. Clearly distinguish
work in preparation from submitted or published work, and describe only results
and contributions that can be substantiated.

Use the supplied CV as the source of truth for profile content. Preserve its
wording and facts except for explicitly requested redactions; do not add inferred
research claims, rewrite personal statements, or omit details without direction.
Keep section and item order as requested. Use four type sizes (48, 28, 20, 16px),
black text on white, and blue for content hyperlinks. Navigation is black, with
the currently viewed section in bold. Preserve supplied essay text; the two
technical posts intentionally show only TBD until their content is provided.
Use `Mon YYYY–Mon YYYY` for date ranges and `Mon YYYY–present` for ongoing work.
Keep semester-only and year-only dates at their original precision.

The owner approved the full CV's research descriptions for the shared profile
and downloads. Keep any other confidential titles and technical details out of
public files, including HTML source, metadata, downloadable documents, and assets.
Visual blur does not remove information from the source. Use a neutral placeholder
when a manuscript cannot yet be described publicly. Keep private CV source files
and other application materials outside this repository.

## Local preview

Run this command from the repository directory:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. This starts a local preview; changing these files does
not by itself publish the site. Review the public files before deploying.

## Publishing

GitHub Pages serves the repository root from `main` at
<https://jade-ailurus.github.io/>. Pushing a reviewed commit to `main` triggers
deployment.

## Homepage and printed business card

On December 1, 2026, the owner chose the full CV for ordinary visits and the
existing printed QR. Both paths show the same profile and research descriptions
and link to `docs/cv-full.pdf`. When updating that PDF, copy it to `docs/cv.pdf`
so older direct links continue to serve the same file.

The printed QR still points to `about.html`. It and the ordinary homepage link
both land at `/` over HTTP(S), with the same Research Experience section.
The QR redirect passes campaign attribution to the homepage, which clears the
tracking parameters from the visible address after reading them. A link to a
specific section may retain its fragment.

## Visitor analytics and crawl preference

The owner supplied Umami website ID 59031f73-8a50-4553-9d27-ac58319f4bc5 on
October 29, 2026. analytics-config.js contains only the public website ID and
official tracker URL; never put API keys, passwords, or account credentials here.
analytics.js loads the tracker only on the production HTTPS hostname. It records
pageviews across content pages and cv_click (version full), post_click,
project_click, and email_click. A click indicates activation, not completed reading.
The dashboard is the owner's private account at https://cloud.umami.is/.

Allowed campaign values are short letter/number/dot/underscore/hyphen codes for
utm_source, utm_medium, utm_campaign, utm_content, utm_term, and ref. Do not put
recipient names or email addresses in these parameters. Keep recipient-code
mapping privately outside this repository. A link identifies a delivery route,
not the person using it. It can be forwarded or scanned by automated services.

Example outreach entry (replace p001 for each actual delivery):
https://jade-ailurus.github.io/about.html?utm_source=outreach&utm_medium=email&utm_campaign=phd_2027&ref=p001

For a school-specific application PDF, set its Website hyperlink to
`https://jade-ailurus.github.io/?utm_source=application&utm_medium=pdf&utm_campaign=phd&utm_content=s01`.
Use a different `utm_content` code for each school. In Umami, filter by UTM
Content and open the session's activity history for the homepage visit time.

The unchanged printed QR defaults to business_card / qr / printed_card. Explicit
email campaign codes override this source label.
card-redirect.js preserves the allowlisted values; redirect stubs are not counted.

The first-party sessionStorage entry preserves campaign attribution while moving
through content in the same tab, expiring after 30 minutes of inactivity. It
contains no recipient names or distinct IDs.
The tracker strips arbitrary URL query values and hashes, strips referrer query
data, respects supported DNT/GPC signals and the Umami local opt-out, and does
not collect session recordings. Browser blocking or disabled scripts can cause
undercounting. Direct PDF requests do not run the website's pageview tracker.

After adding any new HTML post, run node tools/sync-analytics.cjs, then run
node tools/sync-analytics.cjs --check before publishing. This keeps the same two
shared scripts on every content page without making copies for each recipient.

The owner explicitly chose to request no crawling by ANY bot, including ordinary
search engines. robots.txt uses User-agent: * and Disallow: /. Do not weaken that
request without direction. This is voluntary crawler policy, not enforced blocking,
not removal of existing search indexes, and not protection of the public GitHub
source repository. Stronger controls require a separately protected hosting setup;
do not claim that a robots file can prevent all user-operated agents or scraping.
