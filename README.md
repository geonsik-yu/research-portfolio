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

## Content review

- Confirm affiliation and institutional email; add an approved portrait and public CV if desired.
- The healthcare book chapter has conflicting titles in local sources and is marked in press. Its final title and publication status remain to be confirmed with the author before adding it.
- Other Works lists the course-search patent in citation format. The patent record identifies inventors 박선주, 유건식, 김탁희; grant publication KR101923312B1 dated November 28, 2018; and application KR1020170059116A. Source: https://patents.google.com/patent/KR20180124493A/en. English author initials follow the local CV. No claim about current ownership is made.

## Content provenance

Career, education, teaching, service, and research summaries follow the local `output/cv/CV_BioMed_DS_UF_Epidemiology.docx` and `2026-12-01_Profile.md` in the parent workspace. No private source files are included in this repository.

On December 4, 2026, the work-in-progress section was removed at the author's request. The publication section now displays all seven published journal articles identified in the CV, and the 2017 Korean book contribution. Entries are always visible; there is no selected-publications limit, pagination, or collapsed list. Submitted and in-preparation manuscripts are excluded.

Bibliographic checks and links:

- 2026 diabetes article: https://doi.org/10.3390/diabetology7060116 (December research profile and local corrected citation).
- 2026 behavior article: https://scholar.afit.edu/facpub/3063/ (institutional record).
- 2026 bluetongue article: https://doi.org/10.1016/j.ecolmodel.2026.111646 (publisher title/venue and corrected local author list).
- 2024 opinion article: https://doi.org/10.1186/s12889-024-18310-6 (publisher and PubMed metadata).
- 2024 curriculum article: https://yonsei.elsevierpure.com/en/publications/visualization-of-university-curriculum-for-multidisciplinary-lear/ (Yonsei institutional record).
- 2022 EEE article: https://doi.org/10.1371/journal.pone.0272130 (PLOS title, authors, and co-first-author note).
- 2016 logistics article: https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART002143675 (KCI metadata); Yonsei's research institute also lists pages 1–14. This corrects the CV's erroneous curriculum-design title.
- 2023 conference abstract: https://www.informs-sim.org/wsc23papers/by_auth.html and https://www.informs-sim.org/wsc23papers/doc113.pdf. Title spelling follows the conference index.
- 2017 book: https://series.naver.com/ebook/detail.series?OSType=pc&productNo=3824916 and the National Assembly Library catalog identify Yu as a contributor. The page lists the book contribution rather than asserting an unverified chapter title or author order.

The list covers the published outputs identified in these sources, not an independently exhaustive scholarly index. The in-press chapter is the remaining bibliographic question.

The journal list uses compact, black APA-style citations with DOI links. Conference abstracts were removed at the author’s request.

The research overview was removed at the author’s request and can be restored from Git history. The publication order is Journal articles, Book contributions, then Other Works.

## Interactive syllabus networks

`docs/networks/` is linked directly from the 2024 curriculum journal citation. It presents the four archived Yonsei-Network datasets from the author's public Projects-and-Practices repository, using a shared canvas renderer and vendored D3 3.5.17 (license included). Only the four relevant datasets are copied. No raw syllabus text is bundled.

Original source: https://github.com/geonsik-yu/Projects-and-Practices/tree/master/3.%20D3.js%20materials/Yonsei-Network

The original similarity thresholds, required-course marks, and force-distance rule (20 / similarity) are retained. Original debug alerts and insecure HTTP dependency are not carried over. The full dataset's Python-style course-label wrappers are removed for display only. Prerequisite edges are shown as undirected relationships because the direction convention in the archived example is inconsistent; no prerequisite ordering is inferred. The shared renderer consolidates duplicate undirected pairs. All four datasets remain available as JSON.

Verify data and links with `python3 checks/check_networks.py`. For browser verification, serve `docs/` over HTTP; opening the HTML directly as a file cannot load its JSON datasets.

Major-code lookup highlights and fits courses sharing the three-character prefix (for example BIZ). Colors use a higher-contrast palette; colors may repeat across majors in the full network, so code lookup identifies exact sets. The source link and separate course-connections list were removed from the page at the author’s request.

The patent context is based on the local CV (curriculum analysis and recommendation) and Korean grant publication KR101923312B1: claims 1–13 and description paragraphs 0002–0019, 0030–0055, and 0065. Filing, registration, and publication dates follow the grant cover. No transfer-agreement terms or personal addresses are included.

Patent transfer context: signed assignment agreement dated October 31, 2023, cover and Articles 2–4 and 9. The webpage describes the agreement, not independently verified completion of registration, payment, or deployment. Financial amounts and private agreement documents are not published.

The Presentations & Posters section uses the original CV_PubHealth-5.pdf for seven talks and six posters, including dates, venues, and presenter credit. Poster titles and authors were reconciled with the poster PDFs linked from that CV and matching local copies. The Winter Simulation Conference 2023 author order follows the poster (Yu, Garee, Ventresca, Yih), which differs from the CV. Links point to the six original poster files; no conference abstracts or private CV files are bundled.

The November 2026 INFORMS invited talk was added from CV_IE_DS-22.pdf; its title and November 1–4 San Francisco meeting were cross-checked against the INFORMS acceptance letter for abstract 3271. The section now contains eight talks and six posters.
