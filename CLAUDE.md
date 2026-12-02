# Cloud Atlas: project notes for Claude

Read this first when resuming work. It records what has been built, how the project is set up, and what is still to do.

## What this is
A static website that maps Google Cloud, AWS and Azure as clickable mind maps (category → service → feature → what it does), with a comparison page, role-based learning pages and a Q&A blog placeholder. The audience is people learning the cloud on their own and people who want a quick reference.

- Laptop folder (source of truth, keep in sync after every update): `C:\Users\aniru\OneDrive\Desktop\Claud learning\Cloud\Cloud Atlas\`
- Published artifact: slug `93df2348-b67e-4cfb-96a8-32e17e92d3e1`, URL https://claude.ai/artifact/KG52usS4xiksUJJaFKn16Q, last version `1794000239-2621`. Republish with `publish_files`, mode `patch`, sending only the changed `site/*.html` files (call `list_files` first to get the current version).
- Deleting files on the laptop is not allowed by default. Move retired files into `_to_delete\` instead.

## How to build
```
node build.js
```
This reads the data folders and writes every page into `site/`. It also validates all cross-references (service ids, feature slugs, comparison rows, role links, worked-project tools) and stops with an error if anything doesn't match.

## Folder layout
| Path | What it holds |
|---|---|
| `build.js` | Page generator and validator. `CLOUDS` config holds the name, docs base URL and source note for gcp, aws and azure. |
| `src/map.html` | Shared template for the three cloud maps. It uses a D3 v7 collapsible left-to-right tree with search, a breadcrumb with Copy path, a side panel, zoom buttons, and `#cat--service--feature` deep links. |
| `src/compare.html` | Compare page: search, area filter chips, sticky column header, capability rows, key differences, and an expandable feature-by-feature view. |
| `src/role.html` | Template for every role page. |
| `src/roles.html` | Roles hub with the "How the roles fit together" banded map and grouped role cards. |
| `src/index.html`, `src/nav.html`, `src/shared.css`, `src/placeholder.html` | Home page, top navigation, shared styles, and the blog placeholder. |
| `data/gcp/` (11 files), `data/aws/` (7), `data/azure/` (5) | Catalogs: GCP has 252 services and 859 features, AWS has 222 services and 481 features, Azure has 169 services and 315 features. |
| `data/compare.js` | `G(name,color)` groups and `R(capability, gcp[], aws[], azure[], note)` rows: 12 groups and 141 rows. |
| `cards/gcp/01_core.js` | 68 cheat-sheet cards, shown only in the GCP map side panel. |
| `features/gcp/` | 112 feature details: purpose, when to use it, type of data, type of analysis, and an example project. |
| `roles/01_…05_*.js` | 17 `ROLE(...)` definitions with tasks, skills, services per cloud, learning order, self-training, small projects and interview questions. |
| `roles/why.js` | `WHY(id, ...)` orientation for all 17 roles: why the role exists, an analogy, the work-flow visual and who it works with. |
| `roles/p_data_engineer.js` | `PROJECT("data-engineer", {...})`, the worked-project prototype (see below). |
| `site/` | Generated output. Never edit it by hand. |

## Rules we follow
- Keep product names current and add "formerly X" when a product was renamed. Renames already applied:
  - Google Cloud: Vertex AI → Gemini Enterprise Agent Platform; Dataproc → Managed Service for Apache Spark; Composer → Managed Service for Apache Airflow; Dataplex Universal Catalog → Knowledge Catalog; BigLake → Lakehouse; Looker Studio → Data Studio; reCAPTCHA → Fraud Defense.
  - AWS: QuickSight → Amazon Quick; Application Migration Service → AWS Transform MGN.
  - Azure: Azure AI Foundry → Microsoft Foundry; AI Services → Foundry Tools; Cosmos DB for MongoDB vCore → Azure DocumentDB.
- Use ids with the `--` separator. Hashes must be plain `#name` because the artifact CSP blocks anything else, and `window.print` is blocked too.
- Don't make unverified claims. Soften anything uncertain, and research anything that describes the current state of a product.
- The user asked for cheat-sheet content to live only inside the GCP map side panel, with no separate tab.
- Test with Playwright and `/usr/bin/google-chrome` at 1440 px and 390 px wide. Click SVG nodes with `force=True`.

## Role pages (17 roles)
Data Engineer, Data Analyst, Data Scientist, ML Engineer, AI Engineer, Database Engineer, Cloud Architect, Cloud Engineer, Network Engineer, DevOps/SRE, Platform Engineer, Backend Developer, Frontend/Mobile Developer, Security Engineer, FinOps Analyst, Solutions Architect, and Beginner. The Beginner role belongs to the "Start here" group, which is shown first.

Each role page has these sections, in order:
1. A hero section.
2. "Why this role exists", with an analogy, a clickable "How the work flows" visual and a "Works closely with" list.
3. The worked-project sections, only if the role has a `PROJECT`. These are "What X do in companies" (activities and sources) and the scenario.
4. GCP, AWS and Azure tabs. On a role with a project, each tab shows:
   - the worked project: a flow diagram with clickable step numbers, 7 step cards (goal, what you do, copyable code, why this way, why not the alternatives, result), the AI-assisted alternative, "If your project is different", and a "Which tools for which kind of project" table
   - the collapsible "Tool reference" service cards, learning order, self-training, small projects and interview questions
   A role without a project keeps the old layout.

### PROJECT data format
```
PROJECT(roleId, {
  activities: [[cadence, [[title, desc], ...]], ...],
  sources: [[title, url], ...],
  scenario: { name, business, problem, needs: [...] },
  clouds: { gcp|aws|azure: {
    nodes: [[id, label, serviceId|null, col 0-4, row, stepIndex|null], ...],
    edges: [[from, to, dashed?], ...],
    steps: [{ t, tools: [serviceIds], goal, what, ex: [lang, code], why, whyNot: [[alt, reason]], out }, ...],
    ai: { intro, steps: [[title, serviceId, what]], you: [...], caveat },
    vary: [[ifThis, thenThat], ...] } },
  table: [[projectType, gcp, aws, azure], ...]
});
```
The diagram columns are Sources, Ingest, Store and process, Transform and run, and Serve and govern. Point governance and catalog edges forward, from the model to the catalog, so arrowheads don't collide.

The Data Engineer prototype uses the ShopFast scenario: orders DB, website clickstream and partner CSVs → trusted sales view, live dashboard and governed access.
- GCP: Datastream → Pub/Sub → Dataflow → Cloud Storage → BigQuery → Dataform → Managed Airflow → Knowledge Catalog and Looker.
- AWS: Aurora zero-ETL → Kinesis → Managed Flink and Firehose → S3 → Redshift → MWAA → Glue Data Quality and Quick Sight.
- Azure: Fabric mirroring → Event Hubs → Real-Time Intelligence → Data Factory → notebooks (medallion) → pipelines → Purview and Power BI.

## Status (as of 2026-11-07)
Done:
- the three cloud maps
- GCP cheat cards and feature details
- the Compare page
- 17 role pages with the orientation visuals
- worked projects for all 17 roles (`roles/p_*.js`), published and synced to the laptop

Worked project scenarios, so new content doesn't repeat them:
- Beginner: Little Lantern Bakery
- Data Engineer: ShopFast
- Data Analyst and Data Scientist: Brightside Clinics (missed appointments)
- ML Engineer: QuickCart delivery-time predictions
- AI Engineer: Helio Energy support assistant
- Database Engineer: Parcelly migration
- Cloud Architect: Ridgeway Insurance
- Cloud Engineer: Lakeside Logistics
- Network Engineer: Northline Manufacturing
- DevOps/SRE: PayLoop
- Platform Engineer: Kestrel Bank
- Backend and Frontend/Mobile: TableTime
- Security Engineer: Medivia telehealth
- FinOps Analyst: Brightline
- Solutions Architect: Coastline Outfitters

Optional PROJECT fields:
- `actTitle`: heading for the activities section
- `actIntro`: the intro paragraph
- `cols`: 5 diagram column names

The build warns when a diagram label is longer than 20 characters, so keep labels to 20 or fewer.

Diagram layout tips:
- Avoid edges that pass through another box. A forward edge that skips a column needs the in-between cell on its row to be empty.
- Point dashed control edges away from boxes that already have an outgoing edge, so arrowheads don't collide.

Facts learned during research:
- AWS Incident Manager has been closed to new customers since Nov 2025. Use OpsCenter with partner paging tools instead.
- AWS Performance Insights has been replaced by CloudWatch Database Insights.
- The Colab Data Science Agent became GA in May 2026.
- The SageMaker Data Agent is available in Unified Studio notebooks.

Quick reference (added 2026-12-01):
- **Search.** `src/search.js` is inlined into every page by `put()`. Ctrl+K, Cmd+K or "/" opens it.
  - It loads `site/search-index.js` lazily: about 2,575 entries covering tasks, services, features, compare rows and roles.
  - Index row format: [type, cloud, title, subtitle, url, keywords, alias].
- **Reference pages.**
  - One page per service: `site/<cloud>/<service-slug>.html`.
  - One page per capability: `site/compare/<row-id>.html`.
  - Plus `tasks.html` ("I need to…", from `data/tasks.js`: T(task, compareRowId, keywords)), `about.html` (not affiliated, sources, CC BY-NC 4.0) and `404.html`.
- **Linking.** Pages in subfolders use `{{ROOT}}` in templates; `put()` swaps in `../`. Maps and the Compare page link to the reference pages through `PAGES`.
- **Footer.** Added to every page except the maps. It includes the disclaimer and, if `ATLAS_REPO` is set, a "Report a mistake" link.
- **GitHub.**
  - `.github/workflows/deploy.yml` builds with `node build.js` and deploys `site/` to Pages. It sets `ATLAS_REPO` and `ATLAS_BASE` (the base href for the 404 page).
  - `.gitignore` excludes `site/`, `node_modules/` and `_to_delete/`.
  - One-time setup: Settings > Pages > Source: GitHub Actions.
- **Preview artifact.** No longer updated: the site is now 800+ files. Preview by opening `site/index.html` locally.
- **Checks.** Before each release, run the internal link check (`href` targets must exist) and the mobile overflow check.

Next:
1. Pre-launch items still open:
   - accuracy pass (documentation link checker, renamed products)
   - hide the Q&A blog link
   - sitemap.xml and robots.txt once the URL is known
   - list view of the maps for mobile
   - analytics
   - printable cheat sheets
2. Ideas chosen earlier but not yet built:
   - "Which one should I use?" decision guides
   - "Build this" blueprints
   - cheat cards and feature details for the remaining GCP services and for AWS and Azure
4. Later, not now: a public Q&A where anyone can answer without logging in. Certifications were offered but not requested.

## Syncing to the laptop
Copy the changed files to `/mnt/user-data/outputs/cloud/`, keeping the same relative paths. Then use `device_commit_files` to write them into the Cloud Atlas folder above.
