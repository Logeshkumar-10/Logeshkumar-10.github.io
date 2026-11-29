# Logeshkumar Sivakumar: portfolio website

My personal portfolio: Power BI and Microsoft Fabric work, experience, credentials and articles.

**Live site:** https://logeshkumar-10.github.io/

It is a static site in plain HTML and CSS, with no framework and no build step needed to serve it.

## Folder structure

```
index.html    Home page
blogs/        Article pages
css/
  style.css     Shared styles
  article.css   Extra styles for article pages
  blog.css, legacy.css   Older styles, not loaded by any published page
assets/
  blog/         Article covers and inline images, one folder per article
  video/        Project video and its thumbnail
  *.jpg, *.pdf  Profile photo, project covers and CV
```

`.gitignore` ignores everything by default and allows only the site's own files. A new top-level file or folder needs its own `!/name` line there before it can be committed.

## Preview locally

From the repository root, with Python installed:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000/.

## Publishing

GitHub Pages serves the root of the `main` branch, so a push to `main` publishes the site.

## Editing articles

Most article pages are generated from Word documents by a local script that is not part of this repository. It also rewrites the article list in `index.html` between the `articles:start` and `articles:end` markers, so manual edits to generated pages or to that block are overwritten on the next run.
