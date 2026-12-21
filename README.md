# WORKHUBAMA

Official documentation website for WORKHUBAMA, built with MkDocs Material and published through GitHub Pages.

## Source structure

- `mkdocs.yml`: MkDocs configuration and public navigation
- `docs/`: Markdown pages, stylesheets, and public assets
- `requirements.txt`: Python build dependencies
- `.github/workflows/deploy-pages.yml`: GitHub Pages build and deployment workflow
- `site/`: generated output; do not commit

Only content intentionally placed in `docs/` and registered in `mkdocs.yml` is part of the public documentation site. Private drafts, recording notes, internal project records, and unpublished material must remain outside this public repository.

## Local build

```bash
python -m pip install -r requirements.txt
python -m mkdocs serve
```

Build and validate:

```bash
python -m mkdocs build --clean --strict
```

## Publishing

A push to `main` starts the GitHub Actions workflow. The workflow builds the MkDocs site and deploys the generated `site/` directory to GitHub Pages.
