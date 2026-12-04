# Geonsik Yu — research portfolio

A buildless, responsive academic portfolio for GitHub Pages. Edit `docs/index.html` for content and `docs/styles.css` for appearance. No dependency installation or build step is needed.

## Preview

Open `docs/index.html` in a browser, or run from this project directory:

```sh
python3 -m http.server 8000 --directory docs
```

Then visit http://localhost:8000. Stop the server with Ctrl+C.

## Publish with GitHub Desktop

1. Sign in to GitHub in GitHub Desktop.
2. Choose **File → Add Local Repository** and select this `research-portfolio` directory.
3. Commit the draft after reviewing its content, then use **Publish repository**. Choose the repository name once the GitHub username is known. A personal site uses `USERNAME.github.io`; a project site can use `research-portfolio`.
4. On GitHub, open the repository's **Settings → Pages**. Select **Deploy from a branch**, branch **main**, folder **/docs**, and save.
5. GitHub shows the deployed URL in Pages settings when deployment finishes.

Only `docs/` is the website. Do not add clinical datasets, private working documents, or the original CV to this repository. The original CV contains personal phone and reference contact details; prepare a public version separately if a download is desired.

Official setup reference: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Content review before launch

- Confirm affiliation, institutional email, and manuscript statuses.
- Confirm whether to show submitted and in-preparation work publicly.
- Add an approved portrait and public CV if desired.
- Expand the bibliography after reconciling inconsistent titles and author lists in the source materials.
- Remove the draft footer and manuscript-status review note once checked.

## Draft provenance

Drafted on December 4, 2026 from the local `output/cv/CV_BioMed_DS_UF_Epidemiology.docx` and `2026-12-01_Profile.md` in the parent workspace. The CV was read directly. Career, education, teaching, service, project summaries, and email follow that CV. The three selected published article titles, venues, and DOI links follow the December profile's publisher-verified notes. No new publisher verification was performed during this setup.

The CV and its construction script contain conflicting bibliographic versions for several older papers, the bluetongue paper, book chapters, and a patent. Full author lists, disputed citations, patent identifiers, and citation counts are intentionally omitted pending verification. Earlier research is described at the topic level. This is a selective draft, not a complete publication inventory.
