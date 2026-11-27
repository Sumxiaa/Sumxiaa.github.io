# DAGR project page

English research project page for **Diversity through Bounded Agreement: A Controlled Geometric Regularizer in Multimodal Learning** (TMLR, 2026).

Public URL: https://sumxiaa.github.io/dagr/

## Files

- `index.html`: paper metadata, authors, abstract, results, research figures, and citation.
- `styles.css`: responsive layout, typography, print styling, and accessibility preferences.
- `script.js`: bounded-agreement illustration, result filters, figure dialog, and citation copy.
- `assets/`: optimized original paper figures, paper PDF, favicon, and BibTeX.

This is a buildless static site with no package dependencies or external font/CDN requirements. It can be copied directly to the `dagr/` directory of `Sumxiaa/Sumxiaa.github.io`. Do not add Jekyll front matter: the page is intentionally self-contained.

## Local preview

From the parent `DAGR_TMLR` folder:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/dagr/.

## Content provenance

The title, affiliations, abstract, methodology, numeric results, and citation use the supplied `tmlr.tex` and `dagr_tmlr.pdf` (November 2026). The paper's older arXiv version is linked separately. The four figures are optimized copies of `Images/figure1.png`, `figure10.png`, `figure4.png`, and `figure6.png`; their plotted content is unchanged.

The loss explorer illustrates `max(d − τ, 0)²` and its distance derivative; it is not empirical data. All reported gains are absolute percentage points. XRF55 averages cover seven modality configurations. No Code link is included, as requested.

## Homepage integration and future updates

The homepage is a separate Jekyll repository, `git@github.com:Sumxiaa/Sumxiaa.github.io.git`, deployed from `master`. Its DAGR record in `_data/publications.yml` uses `project_page: "/dagr/"`, the final paper title, the local final PDF, and the thumbnail `images/dagr-project.webp`.

To update, use a clean clone of that repository, copy this directory to `dagr/`, review the diff, commit, and push to its publishing branch. **Do not run Git publishing commands from the parent manuscript folder:** it inherits an unrelated parent Git repository. Preserve any unrelated changes in the homepage repository.

## Verification performed

- Compared author affiliations, equations, and selected results against the latest supplied paper.
- Checked local links, anchor IDs, BibTeX consistency, and numeric gains.
- Visually inspected desktop (1280 px) and mobile (392 px) layouts; no page-level horizontal overflow.
- Tested τ = 0 and τ = 2, result filtering, figure enlargement/closing, and clipboard copy.
- Checked the browser console for errors and warnings.

Layout inspiration: https://araachie.github.io/koala/.
