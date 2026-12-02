// Cheat-sheet cards. K(id, thinkOfItAs, useWhen[], avoidWhen[], howYouPay, freeTier, pairedWith[])
// Free tier amounts checked against docs.cloud.google.com/free/docs/free-cloud-features (Nov 2026).

/* ---------- Compute & hosting ---------- */
K("compute--compute-engine","Renting a computer in Google's data center: you pick the size, install what you want, and it's yours until you turn it off.",
["You need full control of the operating system or custom software","Lifting and shifting an existing server app as-is","Long-running workloads like databases you manage yourself, or GPU training boxes"],
["Your app is a plain web service or API — Cloud Run is less work","You don't want to patch and manage servers"],
"Per second for vCPU and memory while the VM runs, plus disks and network egress. Spot VMs and committed-use discounts cut the price.",
"1 e2-micro VM per month in us-west1, us-central1 or us-east1, 30 GB standard disk, 1 GB egress from North America.",
["compute--persistent-disk","networking--virtual-private-cloud-vpc","networking--cloud-load-balancing","observability--cloud-monitoring"]);

K("compute--cloud-gpus","Plugging a graphics card into your rented computer so it can crunch AI and graphics math thousands of times faster.",
["Training or fine-tuning ML models","Running AI inference that needs low latency","3D rendering and scientific simulation"],
["Plain web apps or databases","Short experiments that fit on Colab or a notebook's free GPU"],
"Per second per GPU attached, on top of the VM price. Spot and reservations are cheaper. Not part of the free tier.",
"",
["compute--compute-engine","hosting--google-kubernetes-engine-gke","ai--agent-platform-managed-training","compute--batch"]);

K("compute--batch","A job queue that rents computers only for as long as your jobs take, then gives them back.",
["Thousands of independent tasks: simulations, rendering, genomics","Nightly heavy processing that doesn't need to be always-on"],
["Request/response web traffic","Streaming data — use Dataflow"],
"No charge for Batch itself; you pay for the VMs, GPUs and disks the jobs use.",
"",
["compute--compute-engine","storage--cloud-storage","analytics--pub-sub","observability--cloud-logging"]);

K("compute--persistent-disk","An external hard drive for your VM that keeps its data even if the VM is deleted.",
["Boot and data disks for Compute Engine VMs","Databases you run on VMs"],
["Storing files for many apps to share — use Cloud Storage or Filestore","Very new workloads that need tunable performance — consider Hyperdisk"],
"Per GB provisioned per month, by disk type; snapshots billed per GB stored.",
"30 GB-months of standard persistent disk.",
["compute--compute-engine","storage--backup-and-dr-service","compute--hyperdisk"]);

K("hosting--cloud-run","A vending machine for your code: it only runs (and only costs) when someone presses the button.",
["Web apps, APIs and microservices packaged as containers","Scheduled scripts and jobs","Apps with spiky or unpredictable traffic that should scale to zero"],
["You need custom OS kernels or special networking — use GKE or Compute Engine","Very long-lived stateful processes like a self-managed database"],
"Per request plus vCPU-seconds and GB-seconds of memory while handling requests (or per instance-second with instance-based billing).",
"2 million requests, 360,000 GB-seconds, 180,000 vCPU-seconds per month, 1 GB egress from North America.",
["appdev--artifact-registry","appdev--cloud-build","databases--cloud-sql","networking--cloud-load-balancing"]);

K("hosting--cloud-run-functions","A single function in the cloud that wakes up when something happens — a file upload, a message, a web request.",
["Glue code reacting to events (resize an uploaded image)","Lightweight webhooks and automations"],
["A full web app with many routes — use Cloud Run services","Heavy, long-running processing"],
"Per invocation plus compute time (GB-seconds and GHz-seconds).",
"2 million invocations, 400,000 GB-seconds, 200,000 GHz-seconds, 5 GB egress per month.",
["storage--cloud-storage","analytics--pub-sub","appdev--eventarc","databases--firestore-in-native-mode"]);

K("hosting--app-engine","A ready-made web hosting platform: upload your code and Google runs the servers.",
["Classic web apps in supported languages that want zero ops","Existing App Engine apps"],
["New container-based projects — Cloud Run is the modern choice","Apps needing custom system libraries in Standard"],
"Per instance-hour by instance class, plus egress and services used.",
"Standard environment: 28 F1 instance-hours and 9 B1 instance-hours per day, 1 GB egress per day.",
["databases--firestore-in-datastore-mode","databases--cloud-sql","appdev--cloud-tasks"]);

K("hosting--google-kubernetes-engine-gke","An orchestra conductor for containers: tells hundreds of containers where to run, restarts them, and scales them.",
["Many microservices that need fine control over networking and scaling","Teams already using Kubernetes","Large AI training or serving on GPUs/TPUs"],
["One or two simple services — Cloud Run is far less work","Teams with no Kubernetes experience and no time to learn it"],
"Cluster management fee per hour plus the compute you use: per-pod resources in Autopilot, per-node VMs in Standard.",
"Cluster management fee waived for 1 Autopilot or zonal Standard cluster per billing account.",
["appdev--artifact-registry","networking--cloud-load-balancing","networking--cloud-service-mesh","observability--cloud-monitoring"]);

/* ---------- Storage ---------- */
K("storage--cloud-storage","An infinite set of labeled boxes on the internet: drop in any file and get it back from anywhere.",
["Images, videos, backups, logs and data lake files","Static website assets","Input and output data for analytics and ML"],
["A database for frequent small updates — use Firestore or Cloud SQL","A shared drive mounted by many servers — use Filestore"],
"Per GB stored per month (cheaper for Nearline, Coldline, Archive), per operation, and per GB of network egress. Colder classes add retrieval fees.",
"5 GB-months of regional storage in US regions, 5,000 Class A and 50,000 Class B operations, 100 GB egress from North America.",
["networking--cloud-cdn","analytics--bigquery","storage--storage-transfer-service","hosting--cloud-run-functions"]);

K("storage--filestore","A shared network drive in the cloud that many servers can open at the same time.",
["Apps that expect a normal file system path shared across VMs or pods","Lift-and-shift apps that use NFS"],
["Storing lots of files cheaply for the web — use Cloud Storage","Windows SMB shares — consider NetApp Volumes"],
"Per GB of provisioned capacity per hour, by service tier.",
"",
["compute--compute-engine","hosting--google-kubernetes-engine-gke","storage--backup-and-dr-service"]);

K("storage--backup-and-dr-service","An insurance policy for your data: scheduled copies locked in a vault, ready to restore after a mistake or attack.",
["Protecting VMs, disks and databases with policies","Ransomware-resistant, immutable backups"],
["One-off file copies — a bucket is enough"],
"Per GB of protected data and backup storage per month.",
"",
["compute--compute-engine","databases--cloud-sql","storage--cloud-storage"]);

K("storage--storage-transfer-service","A moving company for data: copies large amounts from other clouds or your servers into Cloud Storage on a schedule.",
["Migrating an S3 or Azure data lake","Recurring syncs between buckets or from on-prem"],
["Petabytes over a slow network — use Transfer Appliance","Tiny one-off uploads — use the console or gcloud"],
"Transfers between Google Cloud and from other clouds are mostly free of a service fee; agent-based on-prem transfers bill per GB. Source cloud egress fees still apply.",
"",
["storage--cloud-storage","storage--transfer-appliance","migration--migration-center"]);

/* ---------- Databases ---------- */
K("databases--cloud-sql","A regular MySQL, PostgreSQL or SQL Server database where Google handles backups, patching and failover.",
["Most business apps that need a relational database","Moving an existing MySQL/Postgres/SQL Server app to the cloud"],
["Global apps needing writes on every continent — use Spanner","Huge analytics queries — use BigQuery","Very high Postgres performance needs — consider AlloyDB"],
"Per hour for vCPUs and memory of the instance, plus storage per GB and network egress. High availability roughly doubles instance cost.",
"",
["hosting--cloud-run","security--secret-manager","databases--database-migration-service","analytics--datastream"]);

K("databases--alloydb-for-postgresql","PostgreSQL with a turbocharger: same SQL and tools, much faster, with built-in analytics and AI.",
["Demanding Postgres workloads that outgrow Cloud SQL","Mixing transactions with real-time analytics","Building RAG or vector search inside your database"],
["Small or hobby databases — Cloud SQL is cheaper","Non-Postgres engines"],
"Per hour for vCPUs and memory of primary and read pool nodes, plus storage used per GB.",
"",
["hosting--cloud-run","ai--gemini-enterprise-agent-platform","analytics--datastream","databases--database-migration-service"]);

K("databases--spanner","One database that spans the planet yet behaves like it's on a single machine — consistent, always on, and limitless.",
["Global apps with users and writes in many regions","Financial ledgers, gaming, inventory needing strong consistency at huge scale","Workloads that would otherwise need manual sharding"],
["Small apps with modest traffic — Cloud SQL is simpler and cheaper","Pure analytics — use BigQuery"],
"Per hour for compute capacity (processing units or nodes) by edition, plus storage per GB and replication.",
"",
["hosting--cloud-run","analytics--bigquery","analytics--datastream","hosting--google-kubernetes-engine-gke"]);

K("databases--bigtable","A giant, lightning-fast spreadsheet keyed by row for billions of rows of time-series or event data.",
["IoT sensor data, ad tech, financial ticks — huge write volumes","Low-latency lookups by key on petabytes"],
["Joins and complex SQL across tables — use BigQuery or Spanner","Small datasets under a few hundred GB"],
"Per node-hour of cluster capacity, plus storage per GB (SSD or HDD) and replication.",
"",
["analytics--dataflow","analytics--bigquery","analytics--pub-sub","analytics--managed-service-for-apache-spark"]);

K("databases--firestore-in-native-mode","A live-updating database for apps: when data changes, every phone and browser watching it updates instantly.",
["Mobile and web apps with real-time sync and offline support","Startups that want a serverless database with no capacity planning"],
["Heavy relational queries with joins — use Cloud SQL","Analytics — export to BigQuery"],
"Per document read, write and delete, plus storage per GB and egress.",
"1 GiB storage, 50,000 reads, 20,000 writes and 20,000 deletes per day, 10 GiB egress per month (per project).",
["hosting--cloud-run-functions","security--identity-platform","analytics--bigquery","hosting--cloud-run"]);

K("databases--memorystore-for-redis","A super-fast short-term memory for your app, so it doesn't have to ask the database the same question twice.",
["Caching database results and sessions","Leaderboards, rate limiters and queues needing microsecond speed"],
["Your system of record — data in memory can be lost","Large datasets that won't fit in memory affordably"],
"Per GB of provisioned memory per hour, by tier (Basic or Standard with HA).",
"",
["hosting--cloud-run","databases--cloud-sql","hosting--google-kubernetes-engine-gke"]);

K("databases--database-migration-service","A moving van for databases that keeps the old and new copies in sync until you're ready to switch.",
["Moving MySQL, Postgres, SQL Server or Oracle into Cloud SQL or AlloyDB","Migrations with minimal downtime"],
["Copying data into BigQuery for analytics — use Datastream"],
"Homogeneous migrations (same engine) have no service charge; heterogeneous ones bill per GB processed.",
"",
["databases--cloud-sql","databases--alloydb-for-postgresql","migration--migration-center"]);

/* ---------- Analytics ---------- */
K("analytics--bigquery","A search engine for your company's numbers: ask a question in SQL and it scans billions of rows in seconds.",
["Data warehousing and BI dashboards","Analyzing logs, events and large datasets with SQL","Training simple ML models in SQL with BigQuery ML"],
["App backends needing fast single-row reads and writes — use Cloud SQL or Firestore","Tiny datasets that fit in a spreadsheet"],
"On-demand: per TiB of data scanned by queries. Or capacity pricing per slot-hour. Storage per GB per month (cheaper for long-term data).",
"1 TiB of queries and 10 GiB of storage per month.",
["analytics--looker","analytics--dataflow","storage--cloud-storage","analytics--dataform"]);

K("analytics--looker","A single source of truth for business metrics: define 'revenue' once, and every dashboard agrees.",
["Company-wide BI with governed metric definitions","Embedding analytics in your product"],
["Quick personal dashboards — Data Studio is free and simpler"],
"Platform edition subscription plus per-user licenses.",
"",
["analytics--bigquery","databases--alloydb-for-postgresql","analytics--data-studio"]);

K("analytics--data-studio","Google Docs for dashboards: drag charts onto a page, connect your data, share a link.",
["Free, quick reports and marketing dashboards","Sharing live reports with clients or teams"],
["Large organizations needing governed metrics — use Looker"],
"Free. A paid Pro version adds team management and support.",
"Core product is free.",
["analytics--bigquery","analytics--looker"]);

K("analytics--dataflow","An assembly line for data: records flow in, get cleaned and transformed, and flow out — in batches or live.",
["Streaming pipelines (Pub/Sub to BigQuery)","Large batch ETL in Apache Beam","Real-time ML scoring of events"],
["Simple SQL transforms inside BigQuery — use Dataform","Existing Spark code — use Managed Service for Apache Spark"],
"Per second for worker vCPU, memory and disk (or Dataflow Compute Units with Prime), plus streaming/shuffle data processed.",
"",
["analytics--pub-sub","analytics--bigquery","storage--cloud-storage","databases--bigtable"]);

K("analytics--pub-sub","A post office for events: one service drops a message, and every subscriber gets a copy, reliably.",
["Decoupling microservices with events","Ingesting streams of clicks, logs or IoT data","Fanning out one event to many consumers"],
["Scheduling a task to run later at a set rate — use Cloud Tasks","Teams standardized on the Kafka API — use Managed Kafka"],
"Per TiB of message data published and delivered, plus retained message storage.",
"10 GiB of messages per month.",
["analytics--dataflow","hosting--cloud-run","analytics--bigquery","appdev--eventarc"]);

K("analytics--managed-service-for-apache-spark","A Spark and Hadoop cluster that appears in about 90 seconds and disappears when your job finishes.",
["Existing Spark or Hadoop jobs","Data scientists using PySpark","Serverless Spark batches without managing clusters"],
["New streaming pipelines — Dataflow is more hands-off","SQL-only analysis — use BigQuery"],
"Clusters: a small per-vCPU-hour fee on top of the VMs. Serverless: per Data Compute Unit-hour while the batch runs.",
"",
["storage--cloud-storage","analytics--bigquery","analytics--dataproc-metastore","analytics--managed-service-for-apache-airflow"]);

K("analytics--managed-service-for-apache-airflow","A conductor for data pipelines: runs steps in the right order on a schedule and retries what fails.",
["Orchestrating multi-step pipelines across many services","Teams that already write Airflow DAGs"],
["A single scheduled job — Cloud Scheduler is enough","Simple sequences of API calls — use Workflows"],
"Per hour for the environment's compute, database and web server, plus workers that scale.",
"",
["analytics--bigquery","analytics--dataflow","analytics--managed-service-for-apache-spark","storage--cloud-storage"]);

K("analytics--dataform","Version control and testing for your SQL: build warehouse tables as code, in the right order.",
["Building ELT transformations inside BigQuery","Teams that want Git reviews and tests for SQL"],
["Non-BigQuery targets","Heavy non-SQL processing — use Dataflow or Spark"],
"No charge for Dataform itself; you pay for the BigQuery queries it runs.",
"",
["analytics--bigquery","analytics--managed-service-for-apache-airflow"]);

K("analytics--datastream","A live mirror of your operational database: every insert and update shows up in BigQuery moments later.",
["Real-time analytics on MySQL, Postgres, Oracle or SQL Server data","Replicating databases into BigQuery or Cloud Storage"],
["One-time migrations between databases — use Database Migration Service"],
"Per GiB of data processed (backfill and change data capture).",
"100 GiB of change data capture per month (AlloyDB or Spanner to BigQuery).",
["analytics--bigquery","databases--cloud-sql","databases--alloydb-for-postgresql","analytics--dataflow"]);

K("analytics--knowledge-catalog","A library card catalog for all your company's data: find tables, see who owns them, and trust their quality.",
["Discovering and documenting data across BigQuery, lakes and databases","Data lineage, quality checks and governance","Giving AI agents context about your data"],
["A handful of tables a single team owns"],
"Per unit of processing for discovery, quality and profiling scans; metadata storage billed per GiB.",
"",
["analytics--bigquery","analytics--lakehouse","ai--agent-registry"]);

/* ---------- AI ---------- */
K("ai--gemini-enterprise-agent-platform","A workshop with every tool to build AI: a shelf of models, tuning benches, agent builders and the security to run them in production.",
["Building apps and agents on Gemini or open models","Training, tuning, evaluating and serving ML models","Governing many AI agents across a company"],
["You only need a chat assistant for employees — Gemini Enterprise is ready-made","A one-off pretrained task like OCR — a dedicated API is simpler"],
"Pay as you go for model usage (per token, image or second of video), plus compute for training, tuning and endpoints. Provisioned Throughput for reserved capacity.",
"Covered by the $300 new-customer trial credit (excluding partner models).",
["ai--agent-studio","ai--agent-development-kit-adk","ai--rag-engine","analytics--bigquery"]);

K("ai--gemini-enterprise","A company-wide AI assistant that can search everything your team is allowed to see and run agents for them.",
["Giving employees AI search and chat over Drive, SharePoint, Jira and more","Rolling out prebuilt agents without building them"],
["Building a custom AI product for your customers — use Agent Platform"],
"Per user per month by edition, or pay-as-you-go.",
"",
["ai--agent-search","ai--gemini-enterprise-agent-platform","appdev--integration-connectors"]);

K("ai--agent-studio","A playground for prompts: try models, tweak instructions and compare answers before writing code.",
["Prototyping prompts and comparing models side by side","Grounding answers in Google Search or your data"],
["Production deployment by itself — move to ADK and Agent Runtime"],
"No charge for the studio; you pay for model calls you make in it.",
"",
["ai--gemini-enterprise-agent-platform","ai--agent-development-kit-adk"]);

K("ai--agent-development-kit-adk","A Lego kit for AI agents: snap together models, tools and other agents in code.",
["Building multi-step or multi-agent systems in Python, Java or Go","Agents that call your APIs, databases and MCP tools"],
["A simple single prompt call — just use the Gemini API"],
"Free and open source; you pay for the models and hosting you use.",
"Open source.",
["ai--agent-runtime","ai--gemini-enterprise-agent-platform","hosting--cloud-run","ai--agent-registry"]);

K("ai--agent-runtime","A managed home for your agents: deploy them and Google handles scaling, sessions and memory.",
["Running ADK or LangGraph agents in production without managing servers","Agents that need sessions and long-term memory"],
["You want full infrastructure control — host on Cloud Run or GKE"],
"Per vCPU-hour and GiB-hour while agents run, plus Sessions and Memory Bank usage and model calls.",
"",
["ai--agent-development-kit-adk","ai--agent-gateway","ai--agent-registry","observability--cloud-trace"]);

K("ai--rag-engine","A research assistant's index: chops your documents up, files them by meaning, and hands the right pages to the model.",
["Chatbots that answer from your own documents","Grounding Gemini in company knowledge quickly"],
["You need full control of chunking and vector stores — build with Vector Search directly"],
"Pay for embeddings, the vector store used, and the model calls that use retrieved context.",
"",
["ai--vector-search","storage--cloud-storage","ai--gemini-enterprise-agent-platform","ai--agent-search"]);

K("ai--vector-search","A 'find me things like this' engine that searches by meaning across billions of items in milliseconds.",
["Semantic search, recommendations and RAG at large scale","Image or product similarity search"],
["A few thousand vectors — pgvector in Cloud SQL or AlloyDB is simpler"],
"Per node-hour for serving, plus index building per GiB processed.",
"",
["ai--rag-engine","ai--gemini-enterprise-agent-platform","analytics--bigquery"]);

K("ai--agent-search","Google Search for your own websites and documents, with AI-written answers and citations.",
["Site search, intranet search and document Q&A","Grounding agents in enterprise data"],
["Searching structured data you can just query in SQL"],
"Per 1,000 queries by edition and features used, plus data index storage per GiB.",
"",
["ai--gemini-enterprise","ai--rag-engine","storage--cloud-storage","analytics--bigquery"]);

K("ai--document-ai","A tireless data-entry clerk that reads invoices, forms and IDs and types the fields into a spreadsheet.",
["Extracting fields and tables from PDFs and scans","Automating invoice, receipt and form processing"],
["Reading text from a photo or sign — Cloud Vision OCR is simpler"],
"Per page processed, priced by processor type.",
"",
["storage--cloud-storage","analytics--bigquery","appdev--workflows","ai--gemini-enterprise-agent-platform"]);

K("ai--speech-to-text","A court stenographer for audio: turns speech into text in 125+ languages.",
["Call transcripts, captions and voice commands","Transcribing podcasts and meetings"],
["You need analysis of whole conversations — consider Customer Experience Insights"],
"Per minute (or second) of audio processed, by model.",
"60 minutes per month for eligible models.",
["ai--cloud-translation","ai--cloud-natural-language","storage--cloud-storage"]);

K("ai--cloud-vision-api","Eyes for your app: tells you what's in a picture, reads its text, and flags anything unsafe.",
["Image labeling, OCR and content moderation","Detecting landmarks, logos and objects"],
["Custom visual categories unique to your business — train a model on Agent Platform","Structured documents like invoices — use Document AI"],
"Per 1,000 images per feature requested.",
"1,000 units per month.",
["storage--cloud-storage","hosting--cloud-run-functions","ai--document-ai"]);

K("ai--cloud-translation","A professional translator on call: translates text or whole documents between 100+ languages.",
["Translating product content, reviews and support tickets","Localizing documents while keeping layout"],
["Spoken conversations — combine with Speech-to-Text"],
"Per million characters translated; documents per page.",
"",
["ai--speech-to-text","ai--cloud-natural-language","ai--document-ai"]);

K("ai--cloud-natural-language","A reading-comprehension tool: finds who and what a text is about, how it feels, and what category it belongs to.",
["Sentiment analysis of reviews","Tagging entities and categorizing content"],
["Open-ended reasoning or summarization — use Gemini"],
"Per 1,000-character unit per feature.",
"5,000 units per month.",
["analytics--bigquery","ai--cloud-translation","ai--speech-to-text"]);

/* ---------- Networking ---------- */
K("networking--virtual-private-cloud-vpc","Your company's private road network inside Google, connecting your resources across every region.",
["Every project with VMs, GKE or private databases","Isolating environments and controlling traffic with firewalls"],
["Fully serverless apps with no private resources may barely touch it"],
"VPC itself is free; you pay for egress, NAT, VPN, Interconnect and similar add-ons.",
"Free.",
["networking--cloud-nat","networking--cloud-vpn","networking--cloud-ngfw","networking--cloud-load-balancing"]);

K("networking--cloud-load-balancing","A traffic cop at the front door: one global address that spreads visitors to healthy servers closest to them.",
["Public websites and APIs that need scale and high availability","Global apps on one IP address","Adding Cloud Armor and CDN in front of apps"],
["A single tiny Cloud Run service that's fine on its default URL"],
"Per forwarding rule per hour plus per GB of data processed.",
"",
["networking--google-cloud-armor","networking--cloud-cdn","security--certificate-manager","hosting--cloud-run"]);

K("networking--cloud-cdn","Copies of your website's files kept in shops all over the world, so every visitor gets served from nearby.",
["Speeding up static assets, images and downloads globally","Reducing load and egress cost on your origin"],
["Large-scale video streaming — use Media CDN","Highly personalized pages that can't be cached"],
"Per GB served from cache by region, plus cache fill and lookup requests.",
"",
["networking--cloud-load-balancing","storage--cloud-storage","networking--google-cloud-armor"]);

K("networking--cloud-dns","The internet's phone book entry for your domain, served from Google's global network.",
["Hosting DNS for your domains","Private DNS names inside your VPC"],
["Buying a domain itself — use Cloud Domains or a registrar"],
"Per managed zone per month plus per million queries.",
"",
["networking--cloud-load-balancing","networking--cloud-domains","networking--virtual-private-cloud-vpc"]);

K("networking--cloud-nat","A shared exit door so private servers can reach the internet without the internet being able to reach them.",
["Private VMs or GKE nodes that need to download updates or call APIs"],
["Resources that already have public IPs","Inbound traffic — use a load balancer"],
"Per hour per gateway plus per GB processed.",
"",
["networking--virtual-private-cloud-vpc","compute--compute-engine","hosting--google-kubernetes-engine-gke"]);

K("networking--cloud-vpn","An encrypted tunnel over the internet between your office or data center and Google Cloud.",
["Hybrid setups with modest bandwidth","Quick, low-cost private connectivity"],
["Heavy data transfer or strict latency needs — use Cloud Interconnect"],
"Per tunnel per hour plus egress.",
"",
["networking--cloud-router","networking--virtual-private-cloud-vpc","networking--network-connectivity-center"]);

K("networking--google-cloud-armor","A bouncer and bodyguard for your website: blocks attacks, bots and floods before they reach your app.",
["Public websites and APIs needing DDoS and WAF protection","Blocking traffic by country, IP or attack pattern"],
["Internal-only apps with no public exposure"],
"Standard: per policy and rule per month plus per million requests. Enterprise: monthly subscription with included protection.",
"",
["networking--cloud-load-balancing","security--fraud-defense","networking--cloud-cdn"]);

/* ---------- Security ---------- */
K("security--identity-and-access-management-iam","The key cards for your cloud: decides exactly who can open which doors and do what.",
["Every project — it's how access works in Google Cloud","Giving apps service accounts instead of passwords"],
["Never skip it — avoid broad roles like Owner and Editor instead"],
"Free.",
"Free.",
["security--resource-manager","security--policy-intelligence","security--cloud-audit-logs","security--secret-manager"]);

K("security--secret-manager","A locked safe for passwords and API keys that your apps can open only if they have permission.",
["Storing database passwords, API keys and certificates","Rotating secrets without redeploying code"],
["Encryption keys for data — use Cloud KMS","Plain configuration that isn't sensitive"],
"Per active secret version per month plus per 10,000 access operations.",
"6 active secret versions, 10,000 access operations and 3 rotation notifications per month.",
["hosting--cloud-run","security--identity-and-access-management-iam","databases--cloud-sql"]);

K("security--cloud-key-management-service","A key cabinet for encryption keys, with every use logged and controlled.",
["Encrypting data with keys you control (CMEK)","Signing and encrypting in your apps","Compliance needing HSM-protected keys"],
["Storing passwords or API keys — use Secret Manager"],
"Per active key version per month plus per 10,000 operations; HSM keys cost more.",
"Autokey-created keys: 100 active key versions and 10,000 operations per month.",
["storage--cloud-storage","analytics--bigquery","security--secret-manager"]);

K("security--security-command-center","A security dashboard that continuously scans your cloud for open doors and intruders.",
["Finding misconfigurations like public buckets","Detecting threats and preparing for compliance audits"],
["Never really — at least turn on Standard"],
"Standard tier free; Premium and Enterprise priced by resources protected or subscription.",
"Standard tier is free.",
["security--cloud-asset-inventory","security--google-security-operations","security--sensitive-data-protection"]);

K("security--identity-aware-proxy-iap","A receptionist who checks your company badge before letting you into an internal app — no VPN needed.",
["Protecting internal web apps with Google sign-in","SSH and RDP to VMs without public IPs"],
["Public apps for anonymous users"],
"Free for most uses; some TCP forwarding and context-aware features follow Chrome Enterprise Premium pricing.",
"",
["networking--cloud-load-balancing","hosting--cloud-run","compute--compute-engine","security--access-context-manager"]);

/* ---------- App dev & ops ---------- */
K("appdev--cloud-build","A robot that builds, tests and packages your code every time you push to Git.",
["CI/CD pipelines for containers and apps","Building images for Cloud Run and GKE"],
["Teams fully invested in another CI system that works well"],
"Per build-minute by machine type.",
"2,500 build-minutes per month on e2-standard-2.",
["appdev--artifact-registry","appdev--cloud-deploy","hosting--cloud-run","appdev--developer-connect"]);

K("appdev--artifact-registry","A private warehouse for your app's containers and packages, scanned for vulnerabilities.",
["Storing Docker images for Cloud Run and GKE","Private npm, Maven and Python packages"],
["Public open-source distribution — use the public registries"],
"Per GB stored per month plus network egress.",
"0.5 GB of storage per month.",
["appdev--cloud-build","hosting--cloud-run","hosting--google-kubernetes-engine-gke","appdev--artifact-analysis"]);

K("appdev--cloud-deploy","A release manager that moves each version from test to staging to production, with approvals and rollbacks.",
["Promoting releases across environments for GKE and Cloud Run","Canary and blue/green deployments"],
["A single environment with simple deploys from Cloud Build"],
"Per active delivery pipeline per month.",
"First active delivery pipeline is free.",
["appdev--cloud-build","appdev--artifact-registry","hosting--google-kubernetes-engine-gke","hosting--cloud-run"]);

K("appdev--cloud-scheduler","An alarm clock for the cloud: triggers a job at the time you set, every time.",
["Cron jobs that call an HTTP endpoint or publish a message","Nightly reports and cleanups"],
["Complex multi-step pipelines — use Workflows or Airflow"],
"Per job per month.",
"",
["hosting--cloud-run","analytics--pub-sub","appdev--workflows"]);

K("appdev--cloud-tasks","A to-do list for your app: queue work for later and dispatch it at a safe pace.",
["Offloading slow work like sending emails","Rate-limiting calls to an external API"],
["Broadcasting events to many subscribers — use Pub/Sub"],
"Per million operations.",
"",
["hosting--cloud-run","hosting--app-engine","analytics--pub-sub"]);

K("appdev--workflows","A recipe card that calls services in order, handles errors, and waits when it needs to.",
["Chaining API calls and services with retries","Long-running processes with waits or callbacks"],
["Heavy data processing — use Dataflow","Complex data-team DAGs — use Airflow"],
"Per 1,000 steps executed (internal vs external).",
"5,000 internal steps and 2,000 external HTTP calls per month.",
["hosting--cloud-run","appdev--eventarc","appdev--cloud-scheduler","ai--document-ai"]);

K("appdev--eventarc","A switchboard that routes events from Google services and apps to the code that should react.",
["Running code when something happens in Google Cloud (a file lands, a job finishes)","Building event-driven architectures"],
["Simple app-to-app messaging — Pub/Sub alone may be enough"],
"Per million events delivered from non-Google sources; Advanced buses priced per message.",
"",
["hosting--cloud-run","analytics--pub-sub","appdev--workflows","storage--cloud-storage"]);

K("appdev--apigee","The front desk for your company's APIs: checks keys, enforces limits, tracks usage and can charge for access.",
["Exposing APIs to partners and developers","Securing and monetizing APIs at scale"],
["A few internal APIs — API Gateway is simpler and cheaper"],
"Pay-as-you-go per API call and environment, or subscription editions.",
"",
["appdev--api-gateway","hosting--cloud-run","networking--cloud-load-balancing","observability--cloud-monitoring"]);

K("observability--cloud-logging","A searchable diary of everything your apps and Google services write down.",
["Debugging errors and tracing requests","Keeping audit logs and routing logs to BigQuery"],
["Never skip it — just control volume with exclusions"],
"Per GiB of logs ingested beyond the free amount, plus retention beyond 30 days.",
"50 GiB of logs per project per month.",
["observability--cloud-monitoring","analytics--bigquery","observability--error-reporting"]);

K("observability--cloud-monitoring","A dashboard and alarm system for your cloud: graphs health and wakes you up when something breaks.",
["Dashboards, alerts and uptime checks","SLOs for your services"],
["Never skip it — default metrics are free"],
"Per MiB of chargeable metrics ingested (or per sample for Prometheus) and per API read beyond free limits.",
"All non-chargeable (Google Cloud) metrics free; 1 million time series returned for Monitoring API reads.",
["observability--cloud-logging","observability--cloud-trace","observability--google-cloud-observability"]);

K("management--cloud-billing","Your cloud's bank statement and budget alarm.",
["Setting budgets and alerts on day one","Breaking down costs by project and service"],
["Never skip budgets — set them before you build"],
"Free.",
"Free.",
["analytics--bigquery","management--recommender","management--cloud-quotas"]);

K("management--terraform-on-google-cloud","Blueprints for your cloud: describe infrastructure in code and build the same setup again and again.",
["Repeatable environments and reviewing infrastructure changes in Git","Managing many projects consistently"],
["One-off experiments in the console"],
"Terraform itself is free open source; Infrastructure Manager bills for its runs.",
"",
["management--infrastructure-manager","management--google-cloud-cli","appdev--cloud-build"]);

K("management--google-cloud-cli","A remote control for Google Cloud in your terminal.",
["Scripting and automating anything in Google Cloud","Learning — every console action has a command"],
["Long-lived infrastructure — capture it in Terraform instead"],
"Free.",
"Free.",
["appdev--cloud-shell","management--terraform-on-google-cloud"]);

K("appdev--cloud-shell","A free Linux terminal in your browser with all Google Cloud tools already installed.",
["Running gcloud and kubectl without installing anything","Quick edits and tutorials"],
["Heavy development work every day — use Cloud Workstations or your laptop"],
"Free.",
"Free, with 5 GB of persistent disk.",
["management--google-cloud-cli","appdev--cloud-code"]);
