// "I need to…" quick lookup. T(task, compareRowId, extra search words)
// compareRowId = slug of a capability in data/compare.js. Build checks every id.

// Run code
T("Run a container without managing servers", "serverless-containers", "docker deploy app api scale to zero");
T("Run a small piece of code when something happens", "functions-faas", "lambda trigger event serverless function");
T("Rent a virtual machine (server)", "virtual-machines", "vm server instance linux windows ec2");
T("Scale a group of servers up and down automatically", "autoscaling-groups-of-vms", "autoscale instance group scale set");
T("Run Kubernetes", "managed-kubernetes", "k8s cluster containers gke eks aks");
T("Host a website or web app", "static-and-full-stack-web-hosting", "website static site frontend next.js react");
T("Host a web app without containers", "platform-as-a-service-web-hosting", "paas app service elastic beanstalk app engine");
T("Run large batch jobs", "batch-computing", "batch jobs queue compute");
T("Use GPUs for AI or rendering", "gpus-and-ai-accelerators", "gpu tpu nvidia accelerator training");
T("Give developers a cloud workstation", "developer-cloud-workstations", "dev environment ide workstation");

// Store data
T("Store files, images or backups", "object-storage", "bucket blob s3 files upload storage");
T("Archive data cheaply for years", "archive-storage", "cold storage glacier archive retention");
T("Attach a disk to a server", "block-storage", "disk volume ssd persistent");
T("Share a file system between servers", "managed-nfs-smb-file-storage", "nfs smb shared drive file share");
T("Back up servers and databases", "backup", "backup restore snapshot");
T("Recover servers in another region after a disaster", "disaster-recovery-for-servers", "dr failover replication rto rpo");
T("Move lots of data into the cloud", "online-data-transfer", "transfer migrate copy data");
T("Ship data on a physical device", "offline-data-transfer-devices", "snowball data box transfer appliance");
T("Offer SFTP to partners", "managed-sftp", "sftp ftp file transfer partners");

// Databases
T("Use a managed MySQL, PostgreSQL or SQL Server database", "managed-mysql-postgresql-sql-server", "relational sql database rds cloud sql postgres mysql");
T("Run a very fast PostgreSQL database", "high-performance-postgresql", "aurora alloydb postgres performance");
T("Have one SQL database across several regions", "globally-distributed-sql", "global database multi-region spanner");
T("Store JSON documents or key-value data", "key-value-document-nosql", "nosql document dynamodb firestore cosmos");
T("Store huge volumes of time-ordered or wide data", "wide-column-huge-scale-nosql", "bigtable cassandra wide column iot");
T("Use a MongoDB-compatible database", "mongodb-compatible-database", "mongo mongodb documentdb");
T("Cache data to make an app faster", "in-memory-cache", "cache redis valkey memcached");
T("Store and query relationships (graph)", "graph-database", "graph neptune relationships");
T("Store metrics or sensor readings over time", "time-series-database", "time series metrics iot");
T("Move a database to the cloud", "database-migration", "migrate database dms replication");

// Data and analytics
T("Run SQL analytics on large data", "data-warehouse", "warehouse analytics bigquery redshift synapse fabric olap");
T("Query files in a data lake with SQL", "sql-queries-on-data-lake-files", "athena query parquet csv lake");
T("Build a lakehouse with open table formats", "lakehouse-and-open-table-formats", "iceberg delta lakehouse");
T("Run Spark or Hadoop jobs", "managed-spark-hadoop", "spark hadoop emr dataproc databricks");
T("Process data in real time", "stream-processing", "streaming real-time flink dataflow beam");
T("Ingest a stream of events", "event-ingestion-and-messaging-streams", "events stream kinesis pubsub event hubs");
T("Use managed Kafka", "managed-apache-kafka", "kafka msk");
T("Move and transform data between systems (ETL)", "data-integration-etl", "etl pipeline glue data factory");
T("Transform data with SQL inside the warehouse", "sql-transformation-elt", "dbt elt dataform transform");
T("Copy database changes into the warehouse", "change-data-capture-into-the-warehouse", "cdc replication zero-etl datastream mirroring");
T("Schedule and orchestrate data pipelines", "workflow-orchestration-airflow", "airflow dag orchestration composer mwaa");
T("Build dashboards and reports", "business-intelligence", "dashboard bi report looker power bi quicksight");
T("Catalog data and control who can see it", "data-catalog-and-governance", "catalog governance lineage purview dataplex");
T("Search and analyse logs", "log-and-telemetry-analytics", "logs search kusto opensearch");
T("Share data with another company", "data-sharing-and-clean-rooms", "data sharing clean room");

// AI
T("Use generative AI models (LLMs)", "generative-ai-model-platform", "llm genai gemini gpt claude bedrock foundry");
T("Build an AI agent", "agent-runtime-and-tooling", "agent agents tools adk agentcore");
T("Govern and secure AI agents", "agent-governance-and-gateway", "agent gateway governance registry");
T("Give employees an AI assistant", "enterprise-ai-assistant-for-employees", "copilot assistant employees chat");
T("Build search or RAG over documents", "search-and-rag", "rag retrieval vector search embeddings");
T("Train and deploy my own ML models", "custom-ml-platform-train-deploy-mlops", "machine learning mlops sagemaker vertex azure ml");
T("Use notebooks for data science", "notebooks-for-data-science", "jupyter notebook colab");
T("Extract data from documents and forms", "document-data-extraction", "ocr invoices forms textract document ai");
T("Analyse images or video", "image-and-video-analysis", "vision image recognition video");
T("Turn speech into text", "speech-to-text", "transcription speech recognition");
T("Turn text into speech", "text-to-speech", "voice tts");
T("Translate text", "translation", "translate languages");
T("Build a chatbot or contact-center AI", "chatbots-and-contact-center-ai", "chatbot bot conversational lex dialogflow");
T("Filter harmful AI content", "ai-content-safety", "guardrails safety moderation");
T("Get an AI coding assistant", "ai-coding-assistant", "copilot code assist q developer kiro");

// Networking
T("Create a private network", "virtual-private-network", "vpc vnet network subnet");
T("Balance traffic across servers", "load-balancing", "load balancer alb lb");
T("Serve content fast worldwide (CDN)", "content-delivery-network", "cdn cache edge cloudfront");
T("Manage domain names (DNS)", "dns", "dns domain route 53");
T("Connect my data center with a private line", "dedicated-private-connection", "interconnect direct connect expressroute");
T("Connect my office with a VPN", "site-to-site-vpn", "vpn ipsec tunnel");
T("Connect many networks through a hub", "network-hub-connect-many-networks", "transit gateway hub spoke virtual wan");
T("Reach cloud services privately", "private-access-to-services", "private link endpoint psc privatelink");
T("Let private servers reach the internet", "outbound-nat", "nat gateway egress");
T("Connect to another cloud privately", "cross-cloud-private-connectivity", "multicloud interconnect");
T("Monitor and troubleshoot the network", "network-monitoring", "flow logs reachability network watcher");

// Security
T("Control who can access what", "cloud-access-control-iam", "iam permissions roles access");
T("Let employees sign in with one login (SSO)", "workforce-identity-and-sso", "sso login employees identity center entra");
T("Let customers sign in to my app", "customer-identity-app-sign-in", "login sign up auth cognito identity platform b2c");
T("Use Active Directory in the cloud", "managed-active-directory", "active directory ldap domain");
T("Manage encryption keys", "encryption-key-management", "kms keys encryption cmek");
T("Store passwords and API keys safely", "secrets-management", "secrets passwords api keys vault");
T("Get TLS/SSL certificates", "tls-certificates", "ssl https certificate");
T("Find misconfigurations and threats", "security-posture-and-threat-detection", "security posture cspm guardduty defender scc");
T("Run a SIEM / security operations", "siem-security-operations", "siem soar sentinel secops");
T("Scan for vulnerabilities", "vulnerability-scanning", "vulnerabilities cve scan");
T("Find sensitive data (PII)", "sensitive-data-discovery", "pii dlp macie sensitive");
T("Block web attacks (WAF)", "web-application-firewall", "waf owasp web attacks");
T("Protect against DDoS", "ddos-protection", "ddos shield armor");
T("Filter network traffic with a firewall", "network-firewall", "firewall ngfw ips");
T("Give staff access to apps without a VPN", "zero-trust-app-access", "zero trust iap verified access");
T("Stop bots and fraud", "bot-and-fraud-protection", "bots fraud captcha");
T("Prove compliance to auditors", "compliance-reports-and-audits", "compliance audit soc2 hipaa pci");

// Apps and developer tools
T("Queue work for background processing", "message-queues", "queue sqs service bus tasks");
T("Send one message to many subscribers", "pub-sub-notifications", "pubsub sns topic notifications fan-out");
T("Route events between services", "event-routing", "eventbridge event grid eventarc events");
T("Chain steps into a workflow", "workflow-orchestration", "step functions workflows logic apps state machine");
T("Publish and secure APIs", "api-management", "api gateway apigee apim");
T("Connect SaaS apps without much code", "low-code-integration-ipaas", "integration ipaas connectors low-code");
T("Run a job on a schedule (cron)", "scheduled-jobs", "cron schedule scheduler timer");
T("Use feature flags", "feature-flags-and-app-configuration", "feature flags configuration");
T("Build and deploy code automatically (CI/CD)", "ci-cd", "ci cd pipeline build deploy github actions");
T("Store container images and packages", "artifact-repositories", "registry packages npm maven");
T("Create infrastructure from code", "infrastructure-as-code", "terraform cloudformation bicep iac");
T("Load-test my app", "load-testing", "load test performance");
T("Test resilience by injecting failures", "chaos-engineering", "chaos fault injection");

// Operations and cost
T("Monitor metrics and get alerts", "monitoring-and-metrics", "monitoring alerts metrics dashboards");
T("Collect and search logs", "logging", "logs logging");
T("Trace requests across services", "distributed-tracing-apm", "tracing apm opentelemetry x-ray");
T("See who changed what (audit logs)", "audit-logs", "audit cloudtrail activity log");
T("Enforce rules across all accounts", "guardrails-and-policies", "policy guardrails scp org policy");
T("Organize projects, accounts and subscriptions", "resource-hierarchy-and-accounts", "organization folders accounts management groups landing zone");
T("Patch and manage servers", "server-operations-patching-remote-access", "patching ssm update manager");
T("Track and control cloud costs", "cost-management-and-budgets", "cost budget billing finops");
T("Get recommendations to cut cost", "optimization-recommendations", "rightsizing recommendations advisor");
T("Check if the cloud provider has an outage", "service-health", "status outage health");

// Migration and specialised
T("Plan a migration to the cloud", "migration-assessment-and-planning", "assessment discovery migration plan");
T("Lift and shift servers to the cloud", "server-migration-lift-and-shift", "rehost migrate servers");
T("Manage servers across clouds and on-premises", "hybrid-and-multicloud-management", "hybrid arc anthos multicloud");
T("Connect IoT devices", "iot-device-connectivity", "iot devices sensors");
T("Store health records (FHIR, DICOM)", "healthcare-data-fhir-dicom", "healthcare fhir hl7 dicom");
T("Add product recommendations to a store", "retail-search-and-recommendations", "recommendations personalize retail");
T("Transcode or stream video", "media-transcoding-and-live-video", "video transcoding streaming");
T("Send emails or SMS from my app", "email-and-messaging-apis", "email sms ses messaging");
T("Run a contact center", "contact-center", "call center connect");
