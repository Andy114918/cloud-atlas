# Cloud Atlas

A free quick reference and learning map for Google Cloud, AWS and Azure. Search any service, feature or task (Ctrl+K), see what it does and what it's called on the other clouds, browse each cloud as a mind map, and learn by role with worked projects.

**[Open the live site →](https://andy114918.github.io/cloud-atlas/)**

![Demo: searching for "data warehouse", comparing the three clouds, and browsing the Google Cloud map](docs/demo.gif)

**643** services · **141** side-by-side comparisons · **119** everyday tasks · **17** role pages

Cloud Atlas is an independent project and is not affiliated with Google, Amazon Web Services or Microsoft.

## Quickstart: 5 minutes

Nothing to install if you use the [live site](https://andy114918.github.io/cloud-atlas/). To run it offline, with Node.js and Git installed:

```bash
git clone https://github.com/Andy114918/cloud-atlas.git
cd cloud-atlas
npm install
node build.js
```

Then open `site/index.html` in a browser.

## What gets built

- `site/index.html`: search-first home page.
- `site/<cloud>/<service>.html`: one quick-reference page per service (643).
- `site/compare/<capability>.html`: one page per capability across the three clouds (141).
- `site/tasks.html`: "I need to…" lookup of everyday tasks.

- `site/gcp.html`, `site/aws.html`, `site/azure.html`: one mind map per cloud (categories → services → features), with search, path bar and side panel.
- `site/compare.html`: capabilities side by side across the three clouds, with key differences and features.
- `site/roles.html` and `site/role-*.html`: 17 role pages, each with Google Cloud / AWS / Azure tabs.
- `site/about.html`: sources, disclaimer and license.

## Folders

- `data/gcp/`, `data/aws/`, `data/azure/`: services and features per cloud, one file per category group. Each service has its docs link, description, features (what each does plus an example) and any former name.
- `data/compare.js`: comparison rows. Each row names a capability, the matching service ids on each cloud, and the key differences.
- `cards/gcp/`: cheat-sheet cards for Google Cloud services (analogy, use/skip, how you pay, free tier, paired services).
- `features/gcp/`: feature details for Google Cloud (purpose, when to use it, type of data, type of analysis, example project).
- `roles/`: role content. Each role lists services with the feature ids it uses and an example per service, plus learning order, self-training, projects and interview Q&A (general and per cloud).
- `src/`: page templates (`map.html` is shared by all three clouds) and shared styles.
- `data/tasks.js`: the "I need to…" tasks, each pointing to a comparison row.
- `src/search.js`: the Ctrl+K search, included on every page; its index is generated into `site/search-index.js`.
- `build.js`: combines everything into `site/` and checks every cross-link (pairings, comparison rows, feature ids).

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages (Settings → Pages → Source: GitHub Actions).

## Rebuild after editing

Requires Node.js.

```
npm install
node build.js
```

## Progress

- Google Cloud: 252 services, 859 features; 68 cheat-sheet cards; 112 feature details.
- AWS: 222 services, 481 features.
- Azure: 169 services, 315 features.
- Compare: 141 capabilities in 12 areas.
- Roles: 17 role pages with worked projects, 288 interview questions.
- Quick reference: 643 service pages, 141 comparison pages, 119 tasks.

## License

Text and data: Creative Commons Attribution-NonCommercial 4.0 (see LICENSE.md). Product names are trademarks of their owners.

Next: cheat-sheet cards and feature details for the remaining services on all three clouds, then "Which one should I use?" guides and "Build this" blueprints.
