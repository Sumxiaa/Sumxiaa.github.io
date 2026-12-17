# Zixuan Xia — academic website

Personal website: https://sumxiaa.github.io

A Jekyll / GitHub Pages website with an academic profile, publications, education, and a printable CV. The existing DAGR project page is available at `/dagr/`.

## Content

- `_config.yml`: profile, contact links, and last-updated date.
- `_data/publications.yml`: papers, authors, images, and publication links.
- `_data/authors.yml`: author names and websites.
- `_data/education.yml`: education history.
- `_data/awards.yml`: awards, institutions, and award dates supplied by the site owner.
- `_data/projects.yml`: projects shown on the CV.
- `_data/talks.yml`: academic talks with dates, venues, and official event links.
- `_data/service.yml`: confirmed academic service, including reviewer roles.
- `_data/news.yml`: optional updates; the homepage hides this section when empty.
- `images/`: the existing portrait and publication figures.

Keep personal information and publication status grounded in confirmed facts. The December 2026 redesign preserves the previously supplied biography, education, six publications, and projects, and uses the user-approved new portrait. Reviewer roles and awards are supplied by the site owner; the Bern seminar entry is sourced from its linked official event page. Teaching and new social accounts have not been added.

## Local preview

With a current Ruby and Bundler installed:

```sh
bundle install
bundle exec jekyll serve
```

Visit `http://localhost:4000`. The CV's **Print / Save PDF** button uses the browser print dialog and its print stylesheet.

GitHub Pages builds the site from the `master` branch. The site needs no frontend JavaScript framework or JavaScript for navigation. External fonts have local system-font fallbacks.

## Design credit

Adapted from [Aram Davtyan's website](https://github.com/Araachie/Araachie.github.io), reference commit `f9ae120`, originally based on [Keunhong Park's template](https://github.com/keunhong/keunhong.github.io). Profile information, images, and research links are from this website, not the reference author's profile.
