C({id:"appdev",name:"Application Development",color:"#ec4899",products:[
["API Gateway","api-gateway/docs","Fully managed gateway for serverless backends.",[
["OpenAPI-based APIs","Define APIs with OpenAPI specs.","Expose Cloud Run services as an API."],
["Authentication","API keys, JWT and service accounts.","Secure a public API."],
["Monitoring","Metrics and logs per API.","Track API error rates."]
]],
["Apigee","apigee/docs","Full lifecycle API management platform.",[
["API proxies and policies","Transform, secure and route traffic with policies.","Add rate limits to a legacy API."],
["Developer portal","Publish APIs for partners and developers.","Let partners self-serve API keys."],
["Analytics","Traffic, latency and business metrics.","See which partners use which APIs."],
["Monetization","Charge for API usage.","Sell API access."],
["API hub","Central catalog of all APIs.","Discover existing APIs."],
["Advanced API Security","Detect API abuse and misconfigurations.","Find unprotected APIs."]
]],
["Apigee Hybrid","apigee/docs/hybrid/latest/what-is-hybrid","Run the Apigee runtime in your own Kubernetes while management stays in Google Cloud.",[
["Runtime on your clusters","API traffic stays in your environment.","Keep traffic on-premises."],
["Cloud management plane","Manage from Google Cloud.","One console for all APIs."]
]],
["Cloud Endpoints","endpoints/docs","API management for APIs on Google Cloud using an Envoy/ESP proxy.",[
["API proxy","Authentication and monitoring via ESP.","Secure APIs on GKE."],
["gRPC and OpenAPI","Supports both API styles.","Manage gRPC services."]
]],
["Cloud Build","build/docs","Serverless CI/CD that builds, tests and deploys on Google Cloud.",[
["Build triggers","Run builds on Git pushes and PRs.","Build every commit to main."],
["Container builds","Build and push Docker images.","Push images to Artifact Registry."],
["Private pools","Builds inside your private network.","Access private resources during builds."],
["Supply chain security","SLSA provenance for builds.","Prove how an image was built."]
]],
["Artifact Registry","artifact-registry/docs","Store and manage container images and language packages.",[
["Many formats","Docker, Maven, npm, Python, Go, apt and more.","Private npm packages."],
["Remote and virtual repositories","Cache and combine upstream repos.","Cache Docker Hub images."],
["Vulnerability scanning","Scans images for known CVEs.","Block vulnerable images."],
["Regional storage","Repos near your workloads.","Fast pulls for GKE."]
]],
["Artifact Analysis","artifact-analysis/docs","Vulnerability scanning and metadata for software artifacts.",[
["Automatic scanning","Scans images on push.","Find CVEs before deploy."],
["On-demand scanning","Scan images locally or in CI.","Check images in a pipeline."],
["Metadata storage","Stores build and attestation info.","Track artifact provenance."]
]],
["Software supply chain security","software-supply-chain-security/docs","End-to-end tools to secure code from source to production.",[
["Insights dashboard","Security view of builds and deployments.","See risks in your pipeline."],
["SLSA support","Provenance and integrity guarantees.","Meet SLSA levels."],
["Policy enforcement","Ties together Binary Authorization and scanning.","Only deploy verified code."]
]],
["Cloud Deploy","deploy/docs","Managed continuous delivery to GKE, Cloud Run and more.",[
["Delivery pipelines","Promote releases through dev, staging and prod.","Standard promotion flow."],
["Canary and blue/green","Progressive deployment strategies.","Roll out to 10% first."],
["Approvals and rollbacks","Gated promotions and one-click rollback.","Manager approval before prod."]
]],
["App Hub","app-hub/docs","Organize cloud resources into applications with services and workloads.",[
["Application view","Group resources by application.","See everything in the checkout app."],
["Ownership metadata","Owners, criticality and environment.","Know who owns a service."],
["Observability integration","App-centric monitoring.","Monitor an app as one unit."]
]],
["Application Design Center","application-design-center/docs","Design, share and deploy application architectures visually or via APIs.",[
["Application templates","Reusable architecture templates.","Standard three-tier web app."],
["Deployment","Deploy templates as running apps.","Launch from a design."],
["Starter examples","Sample architectures like GKE and AI agents.","Start from a reference design."],
["MCP and CLI access","Programmatic and agent access.","Have an agent design infrastructure."]
]],
["Cloud Code","code/docs","IDE plugins for building cloud-native apps (VS Code, IntelliJ, Cloud Shell).",[
["Kubernetes and Cloud Run dev","Run, debug and deploy from the IDE.","Debug a Cloud Run service locally."],
["Gemini Code Assist","AI code help in the IDE.","Generate code from comments."],
["API explorer","Browse and enable Google APIs.","Add a client library quickly."]
]],
["Gemini Code Assist","https://cloud.google.com/products/gemini/code-assist","AI coding assistant for IDEs, terminals and code review.",[
["Code completion and generation","Completes lines and writes functions.","Write a function from a comment."],
["Chat with your code","Ask questions about your codebase.","Explain a legacy module."],
["Agent mode","Multi-step coding tasks.","Refactor across multiple files."],
["Code review","AI reviews on pull requests.","Catch bugs before merge."],
["Code customization","Uses your private repos for better suggestions.","Suggestions that follow internal libraries."]
]],
["Cloud Shell","shell/docs","Browser-based terminal with gcloud and tools preinstalled.",[
["Instant terminal","Linux shell in the browser.","Run gcloud from anywhere."],
["Persistent home","5 GB persistent storage.","Keep scripts between sessions."],
["Cloud Shell Editor","Built-in code editor.","Edit a config file quickly."]
]],
["Cloud Workstations","workstations/docs","Managed, secure development environments in the cloud.",[
["Managed dev environments","Preconfigured workstations with your tools.","New developers productive day one."],
["Security controls","Private network, no code on laptops.","Keep source code off devices."],
["Any IDE","VS Code, JetBrains and more.","Use your preferred IDE."]
]],
["Developer Device Platform","developer-device-platform","Remote device orchestration suite for testing on real devices (Preview).",[
["Device Catalog","Browse available devices.","Pick devices for a test run."],
["Device Run","Run workloads or tests on remote devices.","Test an app on real phones."],
["Logs","Find logs from device runs.","Debug a failing test."],
["Agent Skill","Lets AI agents use the platform.","An agent runs device tests."]
]],
["Service Infrastructure","service-infrastructure/docs","Foundational platform for creating, managing and consuming Google-style APIs.",[
["Service Management","Define and publish managed services.","Publish your own API on Google infra."],
["Service Control","Admission control, quota and telemetry.","Enforce quotas on API calls."]
]],
["Cloud Scheduler","scheduler/docs","Fully managed cron job service.",[
["Cron schedules","Run jobs on a schedule.","Trigger a report every Monday."],
["Targets","HTTP, Pub/Sub and App Engine targets.","Call a Cloud Run endpoint nightly."],
["Retries","Automatic retry on failure.","Reliable scheduled jobs."]
]],
["Cloud Tasks","tasks/docs","Managed queues for asynchronous task execution.",[
["Task queues","Queue work for later execution.","Send emails asynchronously."],
["Rate limiting","Control dispatch rates.","Avoid overwhelming an API."],
["Scheduled delivery","Run tasks at a set time.","Send a reminder in 24 hours."]
]],
["Eventarc","eventarc/docs","Route events from Google services, SaaS and your apps to destinations.",[
["Event triggers","100+ Google Cloud event sources.","Run code when a BigQuery job finishes."],
["CloudEvents standard","Events in CloudEvents format.","Portable event handling."],
["Eventarc Advanced","Message buses with filtering and transformation.","Central event bus for an enterprise."]
]],
["Workflows","workflows/docs","Serverless orchestration of services and APIs in YAML or JSON.",[
["Step-based orchestration","Chain API calls with logic.","Order processing across services."],
["Connectors","Built-in Google Cloud connectors.","Call BigQuery and Pub/Sub easily."],
["Error handling","Retries and exceptions.","Retry a flaky API call."],
["Long-running waits","Wait for callbacks or timers.","Pause for human approval."]
]],
["Application Integration","application-integration/docs","Integration platform (iPaaS) to connect applications with low code.",[
["Visual integration designer","Build integrations with drag-and-drop.","Sync Salesforce leads into BigQuery."],
["Triggers and tasks","API, schedule and event triggers.","Run when a form is submitted."],
["Gemini assistance","Describe an integration to generate it.","Create a flow from a sentence."]
]],
["Integration Connectors","integration-connectors/docs","Managed connectors to 100+ enterprise apps and databases.",[
["Prebuilt connectors","Salesforce, SAP, ServiceNow and more.","Read SAP orders from an agent."],
["Unified API","Same interface for every app.","Connect apps without learning each API."],
["Agent tools","Use connectors as agent tools.","Let an agent create Jira tickets."]
]],
["Developer Connect","developer-connect/docs","Connects source code platforms like GitHub and GitLab to Google Cloud.",[
["Repository connections","Link GitHub, GitLab and Bitbucket.","Trigger builds from GitHub."],
["Account connectors","Developer-level OAuth connections.","Gemini reads your repos."]
]],
["GitLab on Google Cloud","docs/gitlab","Integration of GitLab with Google Cloud services.",[
["CI/CD runners","Run GitLab runners on Google Cloud.","Scale CI on Google infra."],
["Artifact Registry and deploy","Push and deploy from GitLab.","Deploy to Cloud Run from GitLab."]
]],
["Secure Source Manager","secure-source-manager/docs","Regionally deployed, single-tenant managed Git repositories.",[
["Private Git hosting","Managed Git with web UI.","Host code in a specific region."],
["Pull requests and issues","Code review and tracking.","Team code reviews."],
["Security controls","VPC-SC, CMEK and IAM.","Regulated source code hosting."]
]],
["AppSheet","https://about.appsheet.com/home/","No-code platform to build apps and automations from spreadsheets and databases.",[
["No-code app builder","Build mobile and web apps from data.","Field inspection app from a Google Sheet."],
["Automation","Workflows, approvals and notifications.","Email a manager when a request is submitted."],
["Gemini in AppSheet","Describe an app to generate it.","Create an inventory app from a sentence."],
["Offline support","Apps work without connectivity.","Inspections in remote areas."]
]],
["Cloud Source Repositories","source-repositories/docs","Legacy private Git repositories on Google Cloud.",[
["Private Git repos","Hosted Git repositories.","Existing repos still in use."],
["Mirroring","Mirror GitHub or Bitbucket repos.","Build from mirrored code."]
]]
]});
