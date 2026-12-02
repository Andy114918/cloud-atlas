C({id:"analytics",name:"Analytics",color:"#10b981",products:[
["Amazon Redshift","redshift/","Cloud data warehouse for SQL analytics at scale.",[
["Provisioned and Serverless","Clusters or pay-per-use serverless.","Occasional analytics without clusters."],
["Redshift Spectrum","Query S3 data without loading it.","Join warehouse and lake data."],
["Zero-ETL integrations","Replicate from Aurora, RDS, DynamoDB automatically.","Real-time operational analytics."],
["Redshift ML","Train models with SQL.","Predict churn in SQL."],
["Data sharing","Share live data across clusters and accounts.","Share data with another team."]
]],
["Amazon Athena","athena/","Serverless SQL queries directly on data in S3.",[
["SQL on S3","Query CSV, JSON, Parquet, Iceberg.","Analyze logs in S3."],
["Federated queries","Query other sources with connectors.","Join S3 and DynamoDB data."],
["Spark notebooks","Run Apache Spark interactively.","PySpark exploration."]
]],
["Amazon EMR","emr/","Managed big data frameworks: Spark, Hive, Presto, Flink.",[
["EMR on EC2","Customizable clusters.","Large Spark jobs."],
["EMR Serverless","Run Spark/Hive without clusters.","Periodic ETL jobs."],
["EMR on EKS","Run Spark on Kubernetes.","Share EKS clusters."]
]],
["AWS Glue","glue/","Serverless data integration (ETL) and data catalog.",[
["Data Catalog","Central metadata for S3, Redshift and more.","Make lake tables queryable in Athena."],
["Glue ETL jobs","Serverless Spark and Python ETL.","Clean and convert CSV to Parquet."],
["Crawlers","Infer schemas automatically.","Catalog new S3 data."],
["Data Quality","Rules and checks on data.","Fail jobs on bad data."]
]],
["AWS Lake Formation","lake-formation/","Build, secure and govern data lakes.",[
["Fine-grained permissions","Table, column and row access.","Hide PII columns."],
["Tag-based access","Grant access by tags.","Scale permissions across teams."],
["Cross-account sharing","Share catalog data.","Data mesh."]
]],
["Amazon Kinesis","kinesis/","Real-time data streaming.",[
["Kinesis Data Streams","Ingest and store streaming data.","Clickstream ingestion."],
["Kinesis Video Streams","Stream video from devices.","Camera feeds for analysis."],
["On-demand capacity","No shard planning.","Variable streams."]
]],
["Amazon Data Firehose","firehose/","Deliver streaming data to S3, Redshift, OpenSearch and more.",[
["Managed delivery","No code to load streams.","Logs into S3."],
["Transformation and format conversion","Lambda transforms, Parquet conversion.","Convert JSON to Parquet."],
["Iceberg tables","Deliver to Apache Iceberg.","Stream into a lakehouse."]
],"formerly Kinesis Data Firehose"],
["Amazon Managed Service for Apache Flink","managed-flink/","Process streams with Apache Flink without managing infrastructure.",[
["Stream processing","Stateful, windowed processing.","Real-time fraud scoring."],
["Studio notebooks","Interactive SQL/Python on streams.","Explore live data."]
]],
["Amazon MSK","msk/","Managed Apache Kafka.",[
["Provisioned and Serverless","Choose clusters or serverless Kafka.","Event streaming."],
["MSK Connect","Managed Kafka Connect.","Sink topics to S3."],
["Express brokers","Higher throughput, faster scaling.","Large Kafka workloads."]
],"Amazon Managed Streaming for Apache Kafka"],
["Amazon OpenSearch Service","opensearch-service/","Managed search and log analytics with OpenSearch.",[
["Search","Full-text search for apps.","Product search."],
["Log analytics and observability","Analyze logs and traces.","Centralized logging."],
["Serverless and vector engine","Serverless collections and vector search.","RAG retrieval."]
]],
["Amazon Quick","quick/","AI workspace combining BI dashboards (Quick Sight), research, automation and knowledge search.",[
["Quick Sight","Interactive dashboards and embedded analytics.","Sales dashboard."],
["Quick Research","AI-assisted research across data and documents.","Market research briefs."],
["Quick Flows and Automate","Natural-language workflow automation.","Automate a weekly report."],
["Quick Index","Knowledge base across connected sources.","Search company documents."]
],"formerly Amazon QuickSight / Quick Suite"],
["Amazon DataZone","datazone/","Data management for cataloging, discovering, sharing and governing data.",[
["Business data catalog","Find data with business context.","Discover approved datasets."],
["Subscription workflows","Request and grant access.","Approve analyst access."],
["Projects","Collaboration spaces.","Team analytics projects."]
]],
["AWS Clean Rooms","clean-rooms/","Collaborate on combined datasets without sharing raw data.",[
["Privacy-enhanced analysis","Analysis rules restrict outputs.","Advertiser and publisher overlap."],
["Clean Rooms ML","Lookalike modeling without data sharing.","Find similar audiences."]
]],
["AWS Data Exchange","data-exchange/","Find and subscribe to third-party data.",[
["Data products","Files, APIs and Redshift data.","Subscribe to market data."],
["Providers","Publish your own data products.","Sell datasets."]
]],
["Amazon AppFlow","appflow/","No-code data flows between SaaS apps and AWS.",[
["SaaS connectors","Salesforce, SAP, Slack and more.","Salesforce to S3 daily."],
["Transformations","Filter, map and mask fields.","Mask emails in transit."]
]],
["AWS Entity Resolution","entityresolution/","Match and link records across datasets.",[
["Rule and ML matching","Find records for the same entity.","Unify customer profiles."]
]],
["Amazon FinSpace","finspace/","Analytics for financial services, including managed kdb Insights.",[
["Managed kdb","Run kdb+ time-series analytics.","Trading analytics."]
]],
["Amazon Managed Workflows for Apache Airflow (MWAA)","mwaa/","Managed Apache Airflow.",[
["Managed Airflow","AWS runs Airflow environments.","Orchestrate ETL."],
["Serverless option","Pay for tasks run.","Small pipelines."]
]]
]});
C({id:"integration",name:"Application Integration",color:"#ec4899",products:[
["Amazon EventBridge","eventbridge/","Serverless event bus and scheduler.",[
["Event buses and rules","Route events by content.","Order events to many targets."],
["SaaS integrations","Events from partners like Zendesk.","React to SaaS events."],
["Pipes","Point-to-point integrations with filtering and enrichment.","SQS to Step Functions."],
["Scheduler","Cron and one-time schedules.","Send reminders."]
]],
["Amazon SQS","sqs/","Fully managed message queues.",[
["Standard queues","High throughput, at-least-once delivery.","Decouple microservices."],
["FIFO queues","Ordered, exactly-once processing.","Ordered payments."],
["Dead-letter queues","Isolate failing messages.","Debug bad messages."]
],"Amazon Simple Queue Service"],
["Amazon SNS","sns/","Pub/sub messaging and notifications.",[
["Topics","Fan-out to many subscribers.","One event to many queues."],
["Mobile push, SMS and email","Notify users.","Order shipped alerts."],
["Message filtering","Subscribers get only what they need.","Route by region."]
],"Amazon Simple Notification Service"],
["AWS Step Functions","step-functions/","Visual workflows that orchestrate AWS services.",[
["Standard and Express workflows","Long-running or high-volume workflows.","Order processing."],
["200+ service integrations","Call AWS services directly.","Call Bedrock then DynamoDB."],
["Error handling","Retries, catches and waits.","Retry flaky steps."]
]],
["Amazon MQ","amazon-mq/","Managed ActiveMQ and RabbitMQ brokers.",[
["Managed brokers","Standard messaging protocols.","Migrate existing apps using AMQP/JMS."]
]],
["Amazon Simple Workflow Service (SWF)","swf/","Coordinate work across distributed components (legacy; Step Functions recommended).",[
["Workflow coordination","Track task state.","Existing SWF apps."]
]],
["AWS B2B Data Interchange","b2bi/","Automate EDI transformation for business partners.",[
["EDI transformation","X12 to JSON/XML.","Process purchase orders."]
]],
["Amazon API Gateway","apigateway/","Create, publish, secure and monitor APIs.",[
["REST, HTTP and WebSocket APIs","Different API types.","Serverless REST API."],
["Auth and throttling","IAM, Cognito, Lambda authorizers, usage plans.","Rate-limit partners."],
["Caching and stages","Cache responses, dev/prod stages.","Faster read APIs."]
]]
]});
