/* ---------- Compute Engine ---------- */
F("compute--compute-engine","machine-families","Pick a VM type tuned for your workload: general, compute-heavy, memory-heavy, storage-heavy or GPU.",
["You know your bottleneck (CPU, memory, disk, GPU)","Running databases, analytics engines or ML on VMs"],
"Any workload running on a server.",
"Web serving (general), batch number crunching (compute), in-memory databases like SAP HANA (memory), AI training (accelerator).",
["Pick the right VM for a database",["Measure the app's CPU and memory use on its current server.","Choose an N-series general VM for a balanced load, or an M-series for heavy memory.","Create the VM and attach an SSD persistent disk.","Watch CPU and memory in Cloud Monitoring for a week and resize if needed."]]);

F("compute--compute-engine","custom-machine-types","Choose exact vCPU and memory amounts instead of predefined sizes.",
["Predefined sizes waste CPU or memory","Software is licensed per core"],
"Any.",
"Right-sizing and cost optimization.",
["Right-size a reporting server",["Note it needs 6 vCPUs and 20 GB RAM.","Create a custom machine type with those values.","Compare monthly cost with the nearest predefined size.","Apply Recommender's rightsizing suggestions later."]]);

F("compute--compute-engine","spot-vms","Use spare Google capacity at a large discount, accepting that VMs can be stopped at any time.",
["Work is fault-tolerant and can restart","Batch jobs, rendering, CI, experiments"],
"Batch and stateless workloads.",
"Cost-saving batch processing.",
["Cheap video rendering farm",["Create an instance template with provisioning model Spot.","Create a managed instance group from it.","Have each VM pull render tasks from a queue and save output to Cloud Storage.","If a VM is preempted, the group replaces it and the task is retried."]]);

F("compute--compute-engine","managed-instance-groups","Run identical VMs as a group that heals, updates and autoscales itself.",
["Stateless web tiers or workers that must scale","You want automatic recovery from VM failures"],
"Any stateless app.",
"High availability and autoscaling.",
["Autoscaling web tier",["Create an instance template with your web server.","Create a regional managed instance group with autoscaling on CPU at 60%.","Put a load balancer in front.","Load-test and watch VMs get added."]]);

F("compute--compute-engine","live-migration","Move running VMs to another host during maintenance without rebooting them.",
["You need uptime during Google's infrastructure maintenance (on by default for most VMs)"],
"Any.",
"Availability.",
["Check maintenance behavior",["Open a VM's settings and find On host maintenance.","Confirm it is set to Migrate.","Simulate maintenance with gcloud compute instances simulate-maintenance-event.","Verify the app stayed up in monitoring."]]);

F("compute--compute-engine","sole-tenant-nodes","Run your VMs on physical servers dedicated only to you.",
["Bring-your-own licenses tied to physical cores","Compliance requires physical isolation"],
"Any.",
"Compliance and licensing.",
["Isolate a licensed Windows workload",["Create a node template and node group.","Create VMs with node affinity to that group.","Track core usage for license reporting.","Keep other workloads off these nodes."]]);

F("compute--compute-engine","reservations-and-committed-use-discounts","Guarantee capacity and lower prices by committing to usage for 1 or 3 years.",
["Usage is steady and predictable","You need guaranteed capacity, such as GPUs for a launch"],
"Any steady workload.",
"Cost planning.",
["Save on always-on servers",["Review 3 months of usage in billing reports.","Buy a 1-year commitment for the baseline vCPUs and memory.","Keep spikes on on-demand VMs.","Track savings in the commitments report."]]);

/* ---------- Cloud Run ---------- */
F("hosting--cloud-run","services","Run web apps and APIs as containers that scale with traffic, down to zero.",
["You have an HTTP app or API","Traffic varies and you don't want to manage servers"],
"HTTP requests (REST, gRPC, WebSockets).",
"Web serving, APIs, microservices, lightweight inference.",
["Deploy a Python API",["Write a small Flask app with a /hello route.","Run gcloud run deploy --source . in the folder.","Open the URL Cloud Run gives you.","Send load and watch instances scale, then return to zero."]]);

F("hosting--cloud-run","jobs","Run containers that do a task and exit, on demand or on a schedule.",
["Scripts that run to completion: exports, migrations, reports","Parallel batch work split into tasks"],
"Files, database records, API data.",
"Batch processing, scheduled ETL.",
["Nightly CSV export",["Write a script that queries Cloud SQL and writes a CSV to Cloud Storage.","Create a Cloud Run job from the container.","Schedule it with Cloud Scheduler at 1am.","Check job executions and logs."]]);

F("hosting--cloud-run","worker-pools","Run always-on background workers that pull work instead of receiving HTTP requests.",
["Consumers for Kafka or Pub/Sub pull subscriptions","Background agents that don't serve web traffic"],
"Queue and stream messages.",
"Continuous background processing.",
["Kafka consumer",["Write a consumer that reads a Kafka topic.","Deploy it as a Cloud Run worker pool.","Set the instance count to match partitions.","Monitor lag and processing rate."]]);

F("hosting--cloud-run","source-deploy","Deploy from source code; Cloud Run builds the container for you.",
["You don't want to write a Dockerfile","Quick prototypes and small apps"],
"Source code in Node.js, Python, Go, Java and more.",
"Developer productivity.",
["Deploy without Docker",["Create a Node.js Express app.","Run gcloud run deploy --source .","Cloud Build packages it with buildpacks.","Open the deployed URL."]]);

F("hosting--cloud-run","gpu-support","Attach GPUs to Cloud Run services for AI inference that still scales to zero.",
["Serving open models without managing GPU servers","Inference traffic is bursty"],
"Prompts, images, audio sent to a model.",
"Model inference.",
["Serve an open LLM",["Package an open model with a serving framework like vLLM or Ollama.","Deploy to Cloud Run with an NVIDIA GPU.","Send prompts to the endpoint.","Notice it scales to zero when idle."]]);

F("hosting--cloud-run","traffic-splitting-and-revisions","Every deploy creates a revision; send any percentage of traffic to each.",
["Canary releases and quick rollbacks","A/B testing two versions"],
"HTTP traffic.",
"Safe releases, experiments.",
["Canary a new version",["Deploy v2 with --no-traffic.","Send 10% of traffic to it.","Watch error rate and latency.","Shift to 100% or roll back in one command."]]);

F("hosting--cloud-run","networking","Connect services to private networks, custom domains, load balancers and identity checks.",
["The app must reach private databases","The app should be internal or behind Google sign-in"],
"HTTP traffic.",
"Secure connectivity.",
["Internal-only admin app",["Deploy the service with ingress set to internal and load balancer.","Put an HTTPS load balancer in front.","Enable Identity-Aware Proxy for your company's users.","Reach Cloud SQL over its private IP with Direct VPC egress."]]);

/* ---------- Cloud Run functions ---------- */
F("hosting--cloud-run-functions","event-triggers","Run a function automatically when something happens in Google Cloud.",
["React to file uploads, messages, database changes or HTTP calls"],
"Events: Cloud Storage objects, Pub/Sub messages, Firestore changes, HTTP requests.",
"Event-driven automation.",
["Thumbnail generator",["Write a function that resizes an image.","Trigger it on object finalized in an uploads bucket.","Save the thumbnail to a second bucket.","Upload a photo and check the result."]]);

F("hosting--cloud-run-functions","many-runtimes","Write functions in Node.js, Python, Go, Java, .NET, Ruby or PHP.",
["You want to use the language your team knows"],
"Any.",
"General purpose.",
["Webhook in Python",["Write an HTTP function that receives a form submission.","Validate the payload.","Save it to Firestore.","Deploy and post a test request."]]);

F("hosting--cloud-run-functions","pay-per-use","Pay only for invocations and compute time while the function runs.",
["Low or irregular traffic","Automation that runs a few times a day"],
"Any.",
"Cost optimization.",
["Estimate a monthly bill",["Count expected invocations per month.","Measure average run time and memory.","Plug them into the pricing calculator.","Compare against the free tier allowance."]]);

F("hosting--cloud-run-functions","concurrency","Let one function instance handle many requests at once.",
["Functions mostly wait on APIs or databases","You want fewer cold starts and lower cost"],
"HTTP requests.",
"Performance tuning.",
["Reduce cold starts",["Set concurrency to 80 on an HTTP function.","Set minimum instances to 1.","Load-test with a burst of requests.","Compare latency and instance count."]]);

/* ---------- GKE ---------- */
F("hosting--google-kubernetes-engine-gke","autopilot-mode","Kubernetes where Google manages the nodes and you pay per pod resources.",
["You want Kubernetes without node operations","Most new GKE clusters"],
"Containerized apps.",
"Microservices, APIs, batch, AI inference.",
["First Autopilot cluster",["Create an Autopilot cluster.","Deploy a sample app with kubectl apply.","Expose it with a LoadBalancer service.","Scale replicas and see Google add capacity automatically."]]);

F("hosting--google-kubernetes-engine-gke","standard-mode","Kubernetes where you manage node pools and their configuration.",
["You need special node settings, kernels, or specific machine types","You want maximum control"],
"Containerized apps.",
"Specialized workloads.",
["GPU node pool",["Create a Standard cluster.","Add a node pool with NVIDIA GPUs.","Deploy a pod requesting a GPU.","Verify it runs nvidia-smi on the GPU node."]]);

F("hosting--google-kubernetes-engine-gke","autoscaling","Scale pods and nodes automatically based on load.",
["Traffic changes through the day","You want to save cost at night"],
"Any.",
"Elastic scaling.",
["Scale a web app",["Add a HorizontalPodAutoscaler at 60% CPU.","Enable cluster autoscaler on the node pool.","Load-test the app.","Watch pods, then nodes, increase."]]);

F("hosting--google-kubernetes-engine-gke","gpu-and-tpu-workloads","Run AI training and inference on GPUs and TPUs inside Kubernetes.",
["Large or long AI workloads","Teams that want one platform for AI and apps"],
"Training data, model weights, inference requests.",
"Model training, LLM serving.",
["Serve Gemma on GKE",["Create a cluster with a GPU node pool.","Deploy Gemma with vLLM using a provided manifest.","Expose it through a service.","Send prompts and measure tokens per second."]]);

F("hosting--google-kubernetes-engine-gke","fleet-management","Manage many clusters as one fleet with shared config and policy.",
["Many clusters across regions or teams","Consistent security and config everywhere"],
"Any.",
"Platform governance.",
["Policy across clusters",["Register clusters to a fleet.","Enable Config Sync pointing at a Git repo.","Add a policy blocking privileged pods.","Confirm it applies to every cluster."]]);

F("hosting--google-kubernetes-engine-gke","security-posture","Scan workloads for vulnerabilities and risky configuration.",
["Production clusters","Compliance requirements"],
"Container images, Kubernetes configs.",
"Security assessment.",
["Find vulnerable images",["Enable the security posture dashboard.","Deploy an old image version.","Review the reported CVEs.","Update the image and see the finding close."]]);

F("hosting--google-kubernetes-engine-gke","release-channels","Get automatic Kubernetes upgrades on a rapid, regular or stable track.",
["You want clusters patched without manual upgrades"],
"Any.",
"Operations.",
["Production on stable",["Enroll dev clusters in rapid and prod in stable.","Set a maintenance window on weekends.","Add a maintenance exclusion for a launch week.","Review upgrade notifications."]]);

/* ---------- Cloud Storage ---------- */
F("storage--cloud-storage","storage-classes","Pay less for data you access rarely by choosing Standard, Nearline, Coldline or Archive.",
["Standard: accessed often","Nearline: about once a month","Coldline: about once a quarter","Archive: less than once a year"],
"Any files: images, video, backups, logs, datasets.",
"Storage cost optimization.",
["Tiered backup storage",["Create a bucket for backups.","Upload this week's backups as Standard.","Set older backups to Coldline.","Compare monthly storage cost in billing."]]);

F("storage--cloud-storage","autoclass","Automatically move each object to the cheapest class based on how often it's used.",
["Access patterns are unknown or mixed","You don't want to maintain lifecycle rules"],
"Mixed files.",
"Cost optimization.",
["Hands-off cost savings",["Create a bucket with Autoclass enabled.","Upload a mix of files.","Read some files often and leave others alone.","Watch untouched files move to colder classes over time."]]);

F("storage--cloud-storage","lifecycle-management","Rules that delete or change the class of objects automatically after a time.",
["Logs or temp files should expire","Data must move to cheaper storage as it ages"],
"Logs, exports, backups.",
"Data retention.",
["Expire logs after 90 days",["Open the bucket's lifecycle tab.","Add a rule: move to Coldline after 30 days.","Add a rule: delete after 90 days.","Upload test files and check the rule summary."]]);

F("storage--cloud-storage","location-options","Store data in one region, two regions, or across a multi-region.",
["Region: lowest cost, near compute","Dual or multi-region: higher availability and geo-redundancy"],
"Any.",
"Availability and data residency planning.",
["Disaster-resilient data",["Create a dual-region bucket in two US regions.","Enable turbo replication for a fast recovery point.","Upload critical files.","Read them from apps in either region."]]);

F("storage--cloud-storage","object-versioning-and-retention","Keep previous versions, soft-delete, and lock files against changes for a set time.",
["Protection from accidental overwrite or deletion","Compliance that requires files can't be changed"],
"Records, backups, legal documents.",
"Data protection and compliance.",
["Protect contracts for 7 years",["Enable object versioning.","Set a 7-year retention policy and lock it.","Try to delete a file and see it refused.","Restore an older version after an overwrite."]]);

F("storage--cloud-storage","anywhere-cache","An SSD cache next to your compute that speeds up repeated reads from a bucket.",
["AI training or analytics read the same data many times","Compute is in a different zone than storage"],
"Large datasets, model files.",
"High-throughput reads.",
["Faster training reads",["Create an Anywhere Cache in the zone of your GPU VMs.","Point training at the bucket as usual.","Run two epochs.","Compare read throughput between the first and second epoch."]]);

F("storage--cloud-storage","signed-urls-and-iam","Control who can read and write objects, and share files with time-limited links.",
["Users must download a private file without a Google account","Least-privilege access for apps"],
"Any.",
"Access control.",
["Time-limited download link",["Keep the bucket private.","Generate a signed URL valid for 1 hour.","Send it to a user who downloads the file.","Confirm the link fails after it expires."]]);

/* ---------- Cloud SQL ---------- */
F("databases--cloud-sql","three-engines","Run managed MySQL, PostgreSQL or SQL Server.",
["You need a relational database with SQL and transactions","Moving an existing app's database"],
"Structured, relational data: users, orders, inventory.",
"OLTP (transactions), app backends, small reporting.",
["Managed Postgres for a web app",["Create a Cloud SQL for PostgreSQL instance.","Create a database and user.","Connect from Cloud Run using the Cloud SQL connector.","Insert and query rows from the app."]]);

F("databases--cloud-sql","high-availability","Keep a standby copy in another zone with automatic failover.",
["Production apps that can't afford hours of downtime"],
"Any.",
"Availability.",
["Test a failover",["Create the instance with High availability enabled.","Run your app against it.","Trigger a manual failover.","Measure how long the app sees errors."]]);

F("databases--cloud-sql","automated-backups-and-pitr","Daily backups plus point-in-time recovery to any second within the retention window.",
["Protection from bad deletes or bugs"],
"Any.",
"Recovery.",
["Undo a bad delete",["Confirm backups and PITR are enabled.","Delete a table by mistake on purpose (in test).","Clone the instance to a time just before the delete.","Copy the table back."]]);

F("databases--cloud-sql","read-replicas","Copies of the database that serve read-only queries.",
["Reporting queries slow down the app","Readers are in another region"],
"Any relational data.",
"Read scaling, reporting.",
["Offload reporting",["Create a read replica.","Point the reporting tool at the replica's IP.","Keep the app writing to the primary.","Watch primary CPU drop."]]);

F("databases--cloud-sql","enterprise-plus-edition","Higher performance, data cache and near-zero downtime maintenance.",
["Demanding production workloads","Maintenance downtime must be seconds, not minutes"],
"Any.",
"High-performance OLTP.",
["Compare editions",["Create an Enterprise instance and an Enterprise Plus instance.","Run the same benchmark.","Compare latency and throughput.","Decide if the gain is worth the cost."]]);

F("databases--cloud-sql","vector-and-ai-integrations","Store embeddings with pgvector and call AI models from SQL.",
["You want semantic search next to app data","You don't want a separate vector database"],
"Text with embeddings.",
"Semantic search, RAG.",
["Similar product search",["Enable the pgvector extension.","Add an embedding column and fill it with an embedding model.","Query nearest neighbors with ORDER BY embedding <-> query.","Show the top 5 similar products in your app."]]);

/* ---------- Spanner ---------- */
F("databases--spanner","global-consistency","Strongly consistent transactions, even across regions.",
["Every user must see the same balance or inventory instantly","Users and writes are global"],
"Financial, inventory, account data.",
"Global OLTP.",
["Multi-region ledger",["Create a multi-region Spanner instance.","Create an accounts table.","Run a transfer transaction between two accounts.","Read from another region and see consistent balances."]]);

F("databases--spanner","horizontal-scaling","Add capacity without sharding or changing your app.",
["Data or traffic will outgrow a single database server"],
"Any relational data.",
"High-scale OLTP.",
["Scale for a launch",["Start with 100 processing units.","Load-test with growing traffic.","Raise capacity or enable autoscaling.","Confirm latency stays flat."]]);

F("databases--spanner","multi-model","Relational, graph, key-value, full-text and vector search in one database.",
["You need graph or vector queries on operational data without extra databases"],
"Relational rows, relationships, text, embeddings.",
"Graph traversals, fraud rings, semantic search.",
["Fraud ring detection with Spanner Graph",["Define a property graph over accounts and transfers.","Write a GQL query finding cycles of transfers.","Flag accounts in cycles.","Review flagged accounts in your app."]]);

F("databases--spanner","googlesql-and-postgresql-interfaces","Use GoogleSQL or a PostgreSQL dialect and drivers.",
["Your team or tools are built around Postgres"],
"Any.",
"Developer compatibility.",
["Postgres-dialect database",["Create a database with the PostgreSQL dialect.","Connect with psql through PGAdapter.","Run familiar Postgres DDL and queries.","Point an existing ORM at it."]]);

F("databases--spanner","editions-and-autoscaling","Choose an edition by needed features, and let a managed autoscaler size capacity.",
["Traffic varies and you want to pay for what you need"],
"Any.",
"Cost optimization.",
["Autoscale overnight",["Enable managed autoscaling with min and max limits.","Run daytime and nighttime load.","Review capacity changes.","Compare cost to fixed sizing."]]);

/* ---------- Bigtable ---------- */
F("databases--bigtable","massive-scale","Store petabytes and serve millions of reads and writes per second at low latency.",
["Huge volumes of keyed data","Single-digit millisecond lookups"],
"Time series, IoT, events, user profiles, financial ticks.",
"High-throughput serving, time-series lookups.",
["IoT sensor store",["Design a row key of device_id#timestamp.","Create a table with one column family.","Write sensor readings with the client library.","Read the last hour for one device with a prefix scan."]]);

F("databases--bigtable","autoscaling","Add or remove nodes based on CPU and storage.",
["Ingest rates vary"],
"Any.",
"Cost and performance.",
["Autoscale ingest",["Enable autoscaling with a CPU target.","Burst writes from a load generator.","Watch nodes increase.","Confirm they scale down after."]]);

F("databases--bigtable","replication","Copy data across clusters and regions for availability and locality.",
["Users in many regions","Separating serving from batch analytics"],
"Any.",
"Availability, workload isolation.",
["Isolate analytics",["Add a second cluster in another zone.","Create an app profile that routes batch jobs to it.","Run Spark reads against that profile.","Confirm serving latency is unaffected."]]);

F("databases--bigtable","sql-and-hbase-api","Query with SQL or migrate HBase apps with the compatible API.",
["Moving from HBase","Analysts want SQL access"],
"Wide-column data.",
"Migration, ad hoc queries.",
["Query Bigtable with SQL",["Open Bigtable Studio.","Run a SELECT on a table filtered by row key prefix.","Aggregate values.","Save the query."]]);

F("databases--bigtable","continuous-materialized-views","Precompute and keep aggregates up to date as data arrives.",
["Dashboards need fresh counts on huge data"],
"Events, time series.",
"Real-time aggregation.",
["Real-time ad counters",["Write ad impression events.","Create a continuous materialized view counting impressions per ad per hour.","Query the view from your app.","Watch counts update as events arrive."]]);

/* ---------- Firestore ---------- */
F("databases--firestore-in-native-mode","real-time-listeners","Apps get updates the moment data changes.",
["Chat, collaboration, live dashboards in apps"],
"JSON-like documents.",
"Real-time app state.",
["Live chat room",["Create a messages collection.","Subscribe to it with onSnapshot in a web app.","Send a message from a second browser.","See it appear instantly in the first."]]);

F("databases--firestore-in-native-mode","offline-support","Mobile and web apps keep working offline and sync later.",
["Users have spotty connectivity"],
"Documents.",
"Mobile apps.",
["Offline notes app",["Enable offline persistence in the SDK.","Turn off the network and add notes.","Turn it back on.","Confirm notes sync to Firestore."]]);

F("databases--firestore-in-native-mode","serverless-scaling","No servers or capacity to manage; pay per operation.",
["Unpredictable growth","Small teams without database admins"],
"Documents.",
"App backends.",
["Zero-ops backend",["Create a Firestore database.","Write user profiles from a Cloud Run API.","Load-test with many users.","Check that nothing needed resizing."]]);

F("databases--firestore-in-native-mode","security-rules","Rules decide which users can read or write which documents, straight from client apps.",
["Mobile and web clients talk directly to Firestore"],
"User-owned documents.",
"Access control.",
["Users see only their data",["Write a rule allowing access when request.auth.uid matches the document's userId.","Test it in the rules simulator.","Try reading another user's document.","Confirm it's denied."]]);

F("databases--firestore-in-native-mode","vector-search","Find documents with the nearest embeddings.",
["Semantic search inside a Firestore app"],
"Documents with embedding fields.",
"Similarity search, recommendations.",
["Similar recipes",["Store an embedding with each recipe.","Create a vector index.","Run a findNearest query with a query embedding.","Show 5 similar recipes."]]);
