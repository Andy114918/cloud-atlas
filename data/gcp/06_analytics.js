C({id:"analytics",name:"Data Analytics & Pipelines",color:"#10b981",products:[
["BigQuery","bigquery/docs","Serverless, AI-ready data warehouse and analytics platform for querying huge datasets with SQL.",[
["Serverless SQL","Run SQL over terabytes to petabytes without managing servers.","Analyze a billion rows in seconds."],
["BigQuery ML","Train and run ML models using SQL.","Build a churn model with CREATE MODEL."],
["BigQuery Studio","Workspace for SQL, Python notebooks and data prep.","Explore data and build pipelines in one place."],
["Streaming ingestion","Write rows in real time with the Storage Write API.","Real-time event dashboards."],
["Continuous queries","SQL that runs continuously on incoming data.","Alert on suspicious transactions instantly."],
["BI Engine","In-memory acceleration for BI tools.","Sub-second Looker dashboards."],
["Data sharing (Analytics Hub)","Share datasets across organizations securely.","Publish data to partners."],
["AI functions and vector search","Call Gemini and run vector search inside SQL.","Classify reviews with AI.GENERATE in SQL."],
["Editions and pricing","On-demand or capacity-based (slots) pricing.","Predictable spend with reservations."]
]],
["Gemini in BigQuery","bigquery/docs/gemini-overview","AI assistance for writing SQL and Python, exploring data and building pipelines in BigQuery.",[
["SQL generation","Writes and explains SQL from natural language.","'Top 10 customers by revenue last month.'"],
["Data insights","Suggests questions and queries for a table.","Quick start on an unfamiliar dataset."],
["Data canvas","Visual, natural-language analysis flow.","Explore and chart without SQL."],
["Data preparation","AI-suggested cleaning and transforms.","Standardize messy date columns."]
]],
["Data Agent Kit","data-agent-kit","IDE extension and coding-agent plugin that connects data engineers and scientists to Google Cloud data.",[
["IDE extension","Works in VS Code and compatible IDEs.","Query BigQuery without leaving VS Code."],
["Coding agent plugin","Same capabilities for coding agents like Claude Code.","Let an agent build a pipeline for you."],
["Query execution","Run queries against your cloud data.","Test a SQL transform locally."],
["Pipeline deployment","Deploy data pipelines from your dev environment.","Ship an orchestration pipeline."],
["MCP servers","Connect to MCP servers for data tools.","Give an agent access to your catalog."]
]],
["Knowledge Catalog","knowledge-catalog/docs","AI-powered data catalog adding business context and governance across your data estate.",[
["Catalog search","Find data assets across the organization.","Find the official revenue table."],
["Data lineage","Trace how data moves and transforms.","See which dashboards break if a table changes."],
["Data quality and profiling","Scheduled quality scans and statistical profiles.","Alert when null rates spike."],
["Business glossary","Shared definitions of business terms.","Agree on what 'active customer' means."],
["Governance workflows","Access requests with approvals.","Request access to a sensitive dataset."],
["Context for AI agents","MCP and Context API give agents catalog knowledge.","An agent picks the right table to query."]
],"formerly Dataplex Universal Catalog"],
["Lakehouse","lakehouse/docs","Storage engine unifying warehouses and lakes over open formats like Apache Iceberg from a single copy of data.",[
["Open-format access","Query Iceberg, Parquet and ORC without copying.","Analyze lake files from BigQuery."],
["Runtime catalog","Metastore that works with Spark and Hive.","Share tables between Spark and BigQuery."],
["Iceberg REST catalog","Standard endpoint for Iceberg tables.","Use any Iceberg-compatible engine."],
["Cross-cloud catalogs","Connect AWS Glue, Databricks Unity Catalog, SAP and more.","Query data where it lives."],
["Fine-grained access","Table ACLs and credential vending.","Row and column security on lake data."]
],"formerly BigLake"],
["Looker","looker/docs","Enterprise BI platform with a semantic modeling layer for consistent metrics.",[
["LookML semantic layer","Define metrics and joins once in code.","Everyone uses the same 'revenue' definition."],
["Dashboards and exploration","Self-service exploration and dashboards.","Sales team explores pipeline data."],
["Embedded analytics","Embed dashboards in your own apps.","Customer-facing analytics in a SaaS product."],
["Scheduling and alerts","Deliver reports and alerts on schedule.","Email a weekly KPI report."],
["Gemini in Looker","Conversational analytics and AI-assisted modeling.","Ask 'why did sales drop in May?'"]
]],
["Data Studio","data-studio","Free, self-service tool for building reports and dashboards.",[
["Drag-and-drop reports","Build interactive reports visually.","Marketing performance dashboard."],
["Hundreds of connectors","Connect Sheets, BigQuery, Google Ads and more.","Combine Ads and Analytics data."],
["Sharing","Share and collaborate like Google Docs.","Share a live report with a client."],
["Gemini in Data Studio","AI help creating charts and calculations.","Create a calculated field from a description."]
],"formerly Looker Studio"],
["Cloud Data Fusion","data-fusion/docs","Fully managed, visual, code-free data integration (ETL/ELT) built on CDAP.",[
["Visual pipeline designer","Drag-and-drop ETL pipelines.","Load CRM data into BigQuery without code."],
["Prebuilt connectors","Hundreds of sources and transforms.","Pull from Salesforce and SAP."],
["Wrangler","Interactive data cleaning.","Fix inconsistent formats."],
["Lineage","Field-level lineage tracking.","See where a column came from."]
]],
["Dataform","dataform/docs","Build, version and orchestrate SQL transformation workflows in BigQuery.",[
["SQLX workflows","SQL with dependencies, tests and docs.","Build a layered warehouse model."],
["Git integration","Version control and code review.","Review SQL changes in pull requests."],
["Assertions","Data quality tests in SQL.","Fail if primary keys are duplicated."],
["Scheduling","Run workflows on schedule.","Refresh marts every hour."]
]],
["Datastream","datastream/docs","Serverless change data capture (CDC) and replication.",[
["Change data capture","Streams changes from MySQL, PostgreSQL, Oracle, SQL Server and more.","Replicate an OLTP database into BigQuery."],
["Direct to BigQuery","Writes changes straight into BigQuery tables.","Near real-time analytics on app data."],
["Backfill","Loads historical data before streaming.","Start with a full copy then CDC."]
]],
["Managed Service for Apache Airflow","composer/docs","Fully managed Apache Airflow for orchestrating workflows.",[
["Managed Airflow","Google runs the Airflow environment.","Schedule complex data pipelines."],
["Python DAGs","Define workflows in Python.","Chain extract, transform and load steps."],
["Google Cloud operators","Prebuilt operators for BigQuery, Dataflow and more.","Trigger a Dataflow job from a DAG."],
["Autoscaling workers","Scales workers with load.","Handle month-end spikes."]
],"formerly Cloud Composer"],
["Orchestration Pipelines","orchestration-pipelines","Unified, declarative orchestration and automated deployment framework for data and AI pipelines.",[
["Declarative definitions","Define pipelines with a DSL.","Pipeline-as-code for data teams."],
["Automated deployment","Deploy and manage pipelines.","Promote pipelines from dev to prod."],
["Resource provisioning","Sets up the cloud resources pipelines need.","Auto-create datasets and buckets."],
["Runner environments","Environments where pipeline work runs.","Isolated runners per team."]
]],
["Managed Service for Apache Spark","managed-spark/docs","Run Apache Spark and Hadoop as clusters or serverless for batch, streaming, SQL and ML.",[
["Clusters","Create Spark/Hadoop clusters in about 90 seconds.","Run existing Hadoop jobs."],
["Serverless Spark","Run Spark batches without managing clusters.","Pay only while a job runs."],
["Autoscaling","Scale resources with the workload.","Handle variable job sizes."],
["Workflow templates","Define multi-step Spark workflows.","Reusable ETL job chains."],
["BigQuery and Storage connectors","Read and write BigQuery and Cloud Storage.","Spark ML on BigQuery tables."]
],"formerly Dataproc"],
["Dataproc Metastore","dataproc-metastore/docs","Fully managed Hive metastore.",[
["Managed Hive metastore","Shared metadata for Spark, Hive and Presto.","One table catalog for many clusters."],
["High availability","Managed backups and HA.","Reliable metadata service."],
["Federation","Query metadata across metastores and catalogs.","Unify multiple metastores."]
]],
["Dataflow","dataflow/docs","Serverless stream and batch processing built on Apache Beam.",[
["Unified batch and streaming","One Apache Beam model for both.","Same pipeline for backfill and real-time."],
["Autoscaling","Adds and removes workers automatically.","Handle traffic surges."],
["Templates","Prebuilt jobs like Pub/Sub to BigQuery.","Stream events into BigQuery in minutes."],
["Exactly-once processing","Accurate results in streaming.","Correct billing aggregation."],
["ML in pipelines","Run model inference inside pipelines.","Score events in real time."]
]],
["Managed Service for Apache Kafka","managed-service-for-apache-kafka/docs","Fully managed Apache Kafka clusters.",[
["Managed Kafka","Google operates brokers and upgrades.","Run Kafka without ops."],
["Automatic rebalancing","Balances partitions as you scale.","Grow throughput easily."],
["Kafka Connect","Managed connectors to move data.","Sink topics into BigQuery."],
["IAM and encryption","Google Cloud security built in.","Secure event streaming."]
]],
["Pub/Sub","pubsub/docs","Global, serverless messaging for event ingestion and asynchronous communication.",[
["Topics and subscriptions","Publish once, deliver to many subscribers.","Fan out order events to many services."],
["Push and pull delivery","Subscribers pull or get HTTP pushes.","Trigger Cloud Run on new messages."],
["BigQuery and Storage subscriptions","Write messages directly to BigQuery or buckets.","Land events without code."],
["Ordering and exactly-once","Ordered keys and exactly-once delivery.","Process account events in order."],
["Single message transforms","Transform messages in flight.","Mask fields before delivery."]
]],
["Pub/Sub Lite","pubsub/lite/docs","Lower-cost, zonal or regional messaging with pre-provisioned capacity.",[
["Provisioned capacity","Reserve throughput and storage.","Cheap high-volume logs."],
["Partitioned topics","Kafka-like partitions.","Ordered streams per partition."]
]],
["Cortex Framework","cortex/docs","Reference architectures and data models to accelerate analytics on SAP, Salesforce and marketing data.",[
["Prebuilt data models","Models for SAP, Salesforce, Ads data.","Fast SAP analytics in BigQuery."],
["Deployment accelerators","Automated deployment scripts.","Stand up a data foundation in days."],
["Looker blocks","Ready-made dashboards.","Order-to-cash dashboard."]
]],
["Earth Engine","https://developers.google.com/earth-engine","Planetary-scale geospatial analysis with petabytes of satellite imagery.",[
["Satellite data catalog","Decades of imagery and geospatial datasets.","Track deforestation over 20 years."],
["Scalable analysis","Run geospatial computations on Google's infrastructure.","Map flood risk for a country."],
["BigQuery integration","Export results to BigQuery.","Combine land data with business data."]
]],
["Blockchain Analytics","blockchain-analytics/docs","Indexed blockchain data available in BigQuery.",[
["Indexed chain data","Major blockchains queryable with SQL.","Analyze token transfers."],
["Lossless numerics","Precise handling of large values.","Accurate DeFi analysis."]
]],
["Manufacturing Data Engine","manufacturing-data-engine/docs","Collects, processes and contextualizes factory data for analytics and AI.",[
["Edge data collection","Connect to factory machines and protocols.","Stream machine sensor data."],
["Data contextualization","Adds metadata to raw signals.","Know which machine and line produced a signal."],
["Analytics and AI","Feed BigQuery and AI models.","Predictive maintenance."]
]]
]});
