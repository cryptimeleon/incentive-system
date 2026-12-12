# Standalone Incentimeleon demo

This Vue app bundles the sample data in [src/mockData.js](src/mockData.js).
It uses local videos and generates barcodes in the browser. The links to
further reading on the About page open external websites only when followed.

## Serve the published site

The [publishing workflow](../.github/workflows/mock-web.yml) runs on pushes
to `develop` that change this directory or the workflow. You can also run
**Publish standalone demo** manually from GitHub Actions. The workflow needs
permission to push to `mock-web` with the repository's `GITHUB_TOKEN`.

After the first successful run, clone the generated branch on the server:

```sh
git clone --single-branch --branch mock-web https://github.com/cryptimeleon/incentive-system.git demo
```

Serve the contents of `demo/` as static files, keeping `.git/` inaccessible
over HTTP. The site works at the domain root or under a directory such as
`/demo/`. Hash routes need no server rewrites. To update the site, run:

```sh
git -C demo pull --ff-only
```

Each changed build adds a commit containing only the current build output.
Make edits on the source branch, as deployment replaces the published tree.

## Build locally

From this directory with Node.js 24 and npm:

```sh
npm ci
npm run build
npm run preview
```

The deployable site is in `dist/`. Use `npm run dev` for live development.
