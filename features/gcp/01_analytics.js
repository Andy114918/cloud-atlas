// Feature details. F(serviceId, featureSlug, purpose, whenToUse[], typeOfData, typeOfAnalysisOrWork, [projectTitle, steps[]])

/* ---------- BigQuery ---------- */
F("analytics--bigquery","serverless-sql","Answer questions over very large datasets with standard SQL, without setting up or sizing any servers.",
["Data is too big or slow for Excel, a laptop or a regular database","Questions are ad hoc or change often","Many people need to query the same data"],
"Structured and semi-structured tables: sales, events, logs, JSON, CSV, Parquet, Avro.",
"Aggregations, joins, filtering, window functions, cohort and funnel analysis, reporting.",
["Analyze 10 years of public taxi trips",["Open BigQuery Studio and add the public dataset new_york_taxi_trips.","Write a query that counts trips and average fare by month.","Add a WHERE clause to compare weekdays with weekends.","Save the query and chart the results in the results pane."]]);

F("analytics--bigquery","bigquery-ml","Train and use machine-learning models with SQL, right where the data already lives.",
["Your data is already in BigQuery","You need a solid baseline model fast, without Python pipelines","Analysts who know SQL should be able to build models"],
"Tabular data with a label column: customers, transactions, time series, text for embeddings.",
"Classification, regression, time-series forecasting (ARIMA_PLUS), clustering (k-means), recommendations, anomaly detection.",
["Predict customer churn with SQL",["Build a table of customer features and a churned yes/no column.","Run CREATE MODEL with model_type logistic_reg.","Check accuracy with ML.EVALUATE.","Score current customers with ML.PREDICT and save the high-risk list."]]);

F("analytics--bigquery","bigquery-studio","One workspace to explore data, write SQL, run Python notebooks and build pipelines together.",
["You switch between SQL and Python for the same analysis","You want to share and version analyses with your team"],
"Any data in BigQuery plus files in Cloud Storage.",
"Exploratory data analysis, data preparation, notebook-based modeling, scheduled analysis.",
["Explore a dataset in SQL and Python",["Open BigQuery Studio and query a table into a dataframe with a notebook cell.","Plot distributions with pandas and matplotlib.","Clean a column with a data preparation step.","Schedule the notebook to refresh daily."]]);

F("analytics--bigquery","streaming-ingestion","Write new rows into BigQuery within seconds of them happening.",
["Dashboards or alerts must reflect data from the last minute","Events arrive continuously: clicks, orders, sensors"],
"Event streams and row-by-row records, typically JSON or protobuf.",
"Real-time monitoring, near-real-time dashboards, operational analytics.",
["Live order dashboard",["Create an orders table with a timestamp column.","Send each new order from your app with the Storage Write API (or a Pub/Sub BigQuery subscription).","Query the last 15 minutes of orders.","Connect the table to a Looker or Data Studio dashboard that refreshes every minute."]]);

F("analytics--bigquery","continuous-queries","Run a SQL query non-stop on new data and act on results as they arrive.",
["You need to react to data instantly, not on a schedule","Results should be pushed to Pub/Sub, Bigtable or another table"],
"Streaming rows landing in BigQuery tables.",
"Real-time filtering, enrichment, alerting and AI scoring of events.",
["Flag large transactions as they happen",["Stream transactions into a BigQuery table.","Write a continuous query selecting amounts over $5,000.","Export matches to a Pub/Sub topic.","Trigger a Cloud Run service that notifies the fraud team."]]);

F("analytics--bigquery","bi-engine","Keep frequently used data in memory so dashboards respond in under a second.",
["Dashboards feel slow or many users hit the same reports","Queries are small and repeated, not huge one-off scans"],
"Aggregated, frequently queried tables.",
"Interactive BI, slicing and filtering dashboards.",
["Speed up a sales dashboard",["Find the tables your sales dashboard uses.","Create a BI Engine reservation in the same region.","Add those tables as preferred tables.","Compare dashboard load times before and after."]]);

F("analytics--bigquery","data-sharing-analytics-hub","Publish datasets for other teams or companies to subscribe to, without copying data.",
["Other teams or partners need your data and you want one governed copy","You want to use third-party or public datasets"],
"Curated tables and views.",
"Cross-team analytics, data products, data marketplaces.",
["Share a weather dataset with a partner",["Create a data exchange in Analytics Hub.","Publish a listing pointing at your weather tables.","Grant the partner subscriber access.","The partner queries a linked dataset in their own project."]]);

F("analytics--bigquery","ai-functions-and-vector-search","Use Gemini and vector search directly inside SQL queries.",
["You want to classify, summarize or extract from text at scale","You need semantic search over rows without exporting data"],
"Text columns (reviews, tickets, notes), images in Cloud Storage, embeddings.",
"Sentiment and topic classification, entity extraction, summarization, semantic similarity search.",
["Tag product reviews by topic",["Connect BigQuery to a Gemini model with a remote connection.","Run AI.GENERATE on each review asking for a topic label.","Store labels in a new column.","Count reviews per topic and chart the result."]]);

F("analytics--bigquery","editions-and-pricing","Choose how you pay: per data scanned, or reserved compute capacity in slots.",
["Starting out or queries are occasional: on-demand","Spend is high and steady, or you need predictable bills: editions with slots"],
"Any workload.",
"Cost planning and optimization.",
["Cut query costs on a big table",["Check bytes processed for your top queries in INFORMATION_SCHEMA.JOBS.","Partition the table by date and cluster by customer_id.","Rewrite queries to select only needed columns.","Compare bytes processed before and after."]]);

/* ---------- Dataflow ---------- */
F("analytics--dataflow","unified-batch-and-streaming","Write one Apache Beam pipeline that can process historical files and live streams.",
["You need the same logic for backfills and real-time data","Data volume is large or arrives continuously"],
"Files in Cloud Storage, Pub/Sub messages, database rows, logs.",
"ETL, cleansing, enrichment, windowed aggregations (per minute, per session).",
["Clickstream to BigQuery",["Publish click events to a Pub/Sub topic.","Write a Beam pipeline that parses JSON and drops bot traffic.","Count clicks per page in 1-minute windows.","Write results to BigQuery and run the pipeline on Dataflow."]]);

F("analytics--dataflow","autoscaling","Add and remove workers automatically as data volume changes.",
["Traffic is spiky (sales, launches, end of month)","You don't want to guess the right cluster size"],
"Any streaming or batch data.",
"Cost and throughput optimization.",
["Handle a flash-sale spike",["Run a streaming pipeline with autoscaling on.","Set a max workers limit to cap cost.","Load-test with a burst of messages.","Watch workers scale up and back down in the job graph."]]);

F("analytics--dataflow","templates","Launch ready-made or reusable pipelines without writing code each time.",
["Common patterns like Pub/Sub to BigQuery or Storage to BigQuery","Non-developers need to start pipelines"],
"Pub/Sub messages, CSV/JSON files, JDBC databases, Kafka topics.",
"Data movement and light transformation.",
["Load CSV files into BigQuery with no code",["Upload CSV files to a Cloud Storage bucket.","Open Dataflow and choose the Text Files on Cloud Storage to BigQuery template.","Point it at the bucket, a schema file and a target table.","Run the job and query the loaded table."]]);

F("analytics--dataflow","exactly-once-processing","Guarantee each record affects results exactly once, even with retries and failures.",
["Results must be precise: billing, payments, inventory counts","Duplicate events would cause real harm"],
"Financial transactions, metering events, order events.",
"Accurate aggregations and deduplication.",
["Per-customer usage billing",["Stream metering events from Pub/Sub.","Sum usage per customer per hour in Dataflow.","Write totals to BigQuery.","Reconcile totals against the source to confirm no double counting."]]);

F("analytics--dataflow","ml-in-pipelines","Run ML model predictions on each record as it flows through the pipeline.",
["You need predictions on live data, not overnight","The model should score every event automatically"],
"Events, text, images referenced in messages.",
"Real-time classification, anomaly detection, enrichment with model outputs.",
["Real-time sentiment on support chats",["Stream chat messages into Pub/Sub.","Use Beam's RunInference with a sentiment model.","Attach a sentiment score to each message.","Write negative chats to a BigQuery table that powers an alert."]]);

/* ---------- Pub/Sub ---------- */
F("analytics--pub-sub","topics-and-subscriptions","Let one service publish messages that many independent services receive.",
["Several systems need to react to the same event","You want services decoupled so one being down doesn't break others"],
"Events and messages: orders, sign-ups, sensor readings, log lines (up to 10 MB each).",
"Event-driven processing, fan-out, asynchronous workflows.",
["Order events for three teams",["Create an orders topic.","Create subscriptions for email, warehouse and analytics.","Publish an order message from your app.","Confirm each subscriber receives its own copy."]]);

F("analytics--pub-sub","push-and-pull-delivery","Choose whether subscribers fetch messages or Pub/Sub sends them to an HTTPS endpoint.",
["Push: serverless handlers like Cloud Run","Pull: workers that control their own pace or batch messages"],
"Any messages.",
"Asynchronous task processing.",
["Process uploads with Cloud Run",["Create a push subscription pointing at a Cloud Run URL.","Publish a message when a file is uploaded.","Cloud Run processes it and returns 200 to acknowledge.","Return an error to see Pub/Sub retry with backoff."]]);

F("analytics--pub-sub","bigquery-and-storage-subscriptions","Write messages straight into BigQuery tables or Cloud Storage files with no code.",
["You just need to land events for analysis","You don't need transformation in between"],
"JSON or Avro messages matching a table schema.",
"Raw event storage for later analytics.",
["Land app events in BigQuery",["Create a BigQuery table with matching columns.","Create a BigQuery subscription on your events topic.","Publish test events.","Query the table to see them within seconds."]]);

F("analytics--pub-sub","ordering-and-exactly-once","Deliver messages with the same key in order, and avoid redelivery of acknowledged messages.",
["Order matters per entity, like updates to one account","Duplicate processing would cause errors"],
"Entity updates, state changes, transaction events.",
"Stateful event processing.",
["Ordered account balance updates",["Enable message ordering on the subscription.","Publish updates with the account ID as the ordering key.","Process them in a subscriber.","Verify each account's balance updates arrive in sequence."]]);

F("analytics--pub-sub","single-message-transforms","Change or filter messages in flight without writing a separate service.",
["Light fixes like renaming fields or masking data","You don't want a full Dataflow pipeline"],
"JSON messages.",
"Simple transformation, data masking.",
["Mask emails before delivery",["Add a JavaScript user-defined function transform to the subscription.","Replace the email field with a hash.","Publish a test message.","Confirm subscribers only see the masked value."]]);

/* ---------- Looker ---------- */
F("analytics--looker","lookml-semantic-layer","Define business metrics and table relationships once, in code, so every report uses the same logic.",
["Different teams report different numbers for the same metric","Many dashboards are built from the same data"],
"Tables in BigQuery or other SQL databases.",
"Governed metrics, KPI definitions, self-service BI.",
["One definition of revenue",["Create a LookML view for the orders table.","Define a revenue measure that excludes refunds and tax.","Join it to customers in an explore.","Build two dashboards and confirm both show the same total."]]);

F("analytics--looker","dashboards-and-exploration","Let anyone slice data with point-and-click and save views as dashboards.",
["Business users need answers without writing SQL","Teams want to drill from summary to detail"],
"Modeled data from LookML.",
"Descriptive analytics, drill-downs, trend and segment analysis.",
["Sales pipeline dashboard",["Open the sales explore.","Pick region, stage and opportunity amount.","Add a filter for this quarter and a bar chart.","Save tiles to a dashboard and share it."]]);

F("analytics--looker","embedded-analytics","Put Looker dashboards inside your own app or website for customers.",
["You sell a product and customers want reports on their data","You don't want to build charts from scratch"],
"Per-customer data with row-level filters.",
"Customer-facing reporting.",
["Analytics page in a SaaS app",["Build a dashboard filtered by customer_id.","Enable signed embedding.","Generate a signed URL per logged-in user.","Show the dashboard in an iframe in your app."]]);

F("analytics--looker","scheduling-and-alerts","Send reports on a schedule and alert when a metric crosses a threshold.",
["Stakeholders want a weekly email, not a login","You need to know immediately when a KPI changes"],
"Any modeled data.",
"Monitoring, recurring reporting.",
["Weekly KPI email",["Open the KPI dashboard.","Schedule a PDF delivery every Monday at 8am.","Add an alert when daily revenue drops 20% below average.","Send the alert to a Slack channel."]]);

F("analytics--looker","gemini-in-looker","Ask questions about your data in plain language and get charts and explanations.",
["People don't know where to start in an explore","You want quick, conversational analysis"],
"Modeled data from LookML.",
"Conversational analytics, chart creation, insight summaries.",
["Ask why sales dropped",["Open Conversational Analytics on the sales explore.","Ask: 'How did revenue change by region last month?'","Follow up: 'Which product drove the drop in the West?'","Save the generated chart to a dashboard."]]);

/* ---------- Dataform ---------- */
F("analytics--dataform","sqlx-workflows","Build warehouse tables in SQL with dependencies, so they run in the right order.",
["You have chains of SQL transformations in BigQuery","Manual scripts are getting hard to manage"],
"Raw tables in BigQuery.",
"ELT, data modeling (staging, marts), dimensional modeling.",
["Build a sales mart",["Create staging SQLX files that clean raw orders and customers.","Create a mart file that joins them using ref().","Compile to see the dependency graph.","Run the workflow to create the tables."]]);

F("analytics--dataform","git-integration","Keep SQL in Git so changes are reviewed and versioned.",
["Several people edit the same transformations","You want to roll back a bad change"],
"SQLX code.",
"Collaborative analytics engineering.",
["Review a model change",["Connect the Dataform repository to GitHub.","Create a branch and edit a model.","Open a pull request for review.","Merge and run from the main branch."]]);

F("analytics--dataform","assertions","Automatically test data quality as part of every run.",
["Bad data breaks dashboards downstream","You need guarantees like unique IDs or no nulls"],
"Any table built by Dataform.",
"Data quality validation.",
["Catch duplicate orders",["Add uniqueKey: ['order_id'] to the orders model.","Add a nonNull assertion on customer_id.","Insert a duplicate in test data.","Run and see the assertion fail before downstream tables update."]]);

F("analytics--dataform","scheduling","Run transformation workflows automatically on a schedule.",
["Tables must refresh daily or hourly","You want refreshes without Airflow"],
"BigQuery tables.",
"Recurring data refresh.",
["Hourly refresh",["Create a release configuration from main.","Add a workflow configuration that runs hourly.","Select the tags or tables to include.","Check run history after a few hours."]]);

/* ---------- Datastream ---------- */
F("analytics--datastream","change-data-capture","Capture every insert, update and delete from a database as it happens.",
["You need analytics on live operational data","Nightly full exports are too slow or heavy"],
"Relational rows from MySQL, PostgreSQL, Oracle, SQL Server, AlloyDB.",
"Replication for real-time analytics.",
["Mirror a Postgres app database",["Enable logical replication on the Cloud SQL for PostgreSQL instance.","Create connection profiles for the source and BigQuery.","Create a stream and choose the tables.","Update a row in the app and see it in BigQuery shortly after."]]);

F("analytics--datastream","direct-to-bigquery","Write changes straight into BigQuery tables that stay in sync with the source.",
["You want minimal moving parts: no Dataflow job in between"],
"Relational tables.",
"Operational reporting.",
["Live orders report",["Create a stream with BigQuery as the destination.","Set data freshness to 5 minutes.","Point Data Studio at the replicated orders table.","Watch new orders appear in the report."]]);

F("analytics--datastream","backfill","Copy existing historical data before streaming new changes.",
["The destination needs the full history, not just new changes"],
"Existing database tables.",
"Initial load for migrations or analytics.",
["Load history then stream",["Create the stream with backfill enabled.","Monitor backfill progress per table.","Confirm row counts match the source.","Continue with ongoing change capture."]]);

/* ---------- Airflow ---------- */
F("analytics--managed-service-for-apache-airflow","managed-airflow","Run Apache Airflow without installing or patching it.",
["You orchestrate many dependent jobs across services","Your team already knows Airflow"],
"Pipelines touching BigQuery, Storage, Spark, APIs.",
"Workflow orchestration and scheduling.",
["Nightly ETL orchestration",["Create an Airflow environment.","Upload a DAG file to its DAGs bucket.","Open the Airflow UI and trigger the DAG.","Check task logs and retries."]]);

F("analytics--managed-service-for-apache-airflow","python-dags","Describe workflows as Python code: tasks, dependencies and schedules.",
["Steps must run in order with retries and branching","You want pipelines version-controlled"],
"Any.",
"Orchestration logic.",
["Extract, load, transform DAG",["Define three tasks: download a file, load to BigQuery, run a SQL transform.","Set dependencies with >>.","Schedule it daily at 2am.","Add an email alert on failure."]]);

F("analytics--managed-service-for-apache-airflow","google-cloud-operators","Prebuilt Airflow tasks for BigQuery, Dataflow, Spark, Cloud Storage and more.",
["Pipelines call many Google Cloud services"],
"Any.",
"Cross-service pipelines.",
["Trigger Spark then BigQuery",["Use a Spark batch operator to clean data.","Follow with BigQueryInsertJobOperator to aggregate.","Use a sensor to wait for an input file.","Run and inspect the graph view."]]);

F("analytics--managed-service-for-apache-airflow","autoscaling-workers","Add workers when many tasks run at once, and remove them when idle.",
["Workload varies by time of day or month"],
"Any.",
"Cost and throughput tuning.",
["Month-end scaling",["Set min and max workers on the environment.","Run 50 parallel tasks.","Watch worker count rise in monitoring.","Confirm it scales down afterward."]]);

/* ---------- Spark ---------- */
F("analytics--managed-service-for-apache-spark","clusters","Create Spark and Hadoop clusters in about 90 seconds and delete them when done.",
["You have existing Spark/Hadoop jobs","You need custom libraries or long-running clusters"],
"Large files (Parquet, ORC, CSV), Hive tables, BigQuery tables.",
"Large-scale batch processing, feature engineering, distributed ML.",
["Run an existing PySpark job",["Create a cluster with 2 workers.","Submit your PySpark script reading from Cloud Storage.","Write output Parquet files back to a bucket.","Delete the cluster to stop charges."]]);

F("analytics--managed-service-for-apache-spark","serverless-spark","Run Spark batches without creating or sizing clusters.",
["Jobs are periodic and you don't want cluster management","You want to pay only while jobs run"],
"Files in Cloud Storage, BigQuery tables.",
"Batch ETL, data science with PySpark.",
["Serverless word count",["Write a PySpark script that counts words in text files.","Submit it with gcloud as a serverless batch.","Watch it in the batches console.","Read the output in Cloud Storage."]]);

F("analytics--managed-service-for-apache-spark","autoscaling","Change the number of workers as the job's needs change.",
["Job sizes vary a lot","Some stages are much heavier than others"],
"Any Spark workload.",
"Performance and cost optimization.",
["Autoscale a cluster",["Create an autoscaling policy with min 2 and max 20 workers.","Attach it to a cluster.","Run a heavy job.","Observe worker count over time."]]);

F("analytics--managed-service-for-apache-spark","workflow-templates","Define a multi-step set of Spark jobs that runs as one unit.",
["Several jobs must run in sequence on a temporary cluster"],
"Any.",
"Batch pipelines.",
["Three-step ETL template",["Create a template with an ephemeral cluster.","Add jobs: ingest, clean, aggregate, with dependencies.","Instantiate the template.","The cluster is deleted automatically after the last job."]]);

F("analytics--managed-service-for-apache-spark","bigquery-and-storage-connectors","Read and write BigQuery tables and Cloud Storage files directly from Spark.",
["Spark code needs warehouse data","You want results back in BigQuery"],
"BigQuery tables, Parquet/CSV files.",
"Feature engineering, ML training data prep.",
["Spark features into BigQuery",["Read a BigQuery table into a Spark DataFrame.","Compute rolling 30-day features per customer.","Write the result to a new BigQuery table.","Use it to train a BigQuery ML model."]]);
