C({id:"storage",name:"Storage",color:"#f59e0b",products:[
["Amazon S3","s3/","Object storage with very high durability for any amount of data.",[
["Storage classes","Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier tiers.","Archive old backups to Glacier Deep Archive."],
["Lifecycle rules","Transition or expire objects over time.","Delete logs after 90 days."],
["Versioning and Object Lock","Keep versions and lock objects (WORM).","Ransomware-resistant backups."],
["S3 Tables and S3 Vectors","Managed Apache Iceberg tables and native vector storage.","Analytics tables and vector indexes in S3."],
["Access control","Bucket policies, IAM, Access Points, Block Public Access.","Keep buckets private by default."],
["Replication","Same- and cross-region replication.","Disaster recovery copy."]
],"Amazon Simple Storage Service"],
["Amazon S3 Glacier storage classes","s3/","Low-cost archive storage classes within S3.",[
["Instant, Flexible and Deep Archive","Archive tiers with different retrieval times.","Compliance archives for 10 years."],
["Bulk retrieval","Low-cost restores.","Restore old datasets."]
],"formerly Amazon Glacier"],
["Amazon EBS","ebs/","Block storage volumes for EC2.",[
["Volume types","gp3, io2, st1, sc1.","io2 for databases."],
["Snapshots","Incremental backups to S3.","Nightly volume backups."],
["Elastic Volumes","Resize and change type online.","Grow a full disk."]
],"Amazon Elastic Block Store"],
["Amazon EFS","efs/","Serverless, elastic NFS file system.",[
["Elastic capacity","Grows and shrinks automatically.","Shared home directories."],
["Storage classes","Standard, Infrequent Access, Archive.","Cheaper old files."],
["Multi-AZ access","Mount from many instances and containers.","Shared storage for ECS tasks."]
],"Amazon Elastic File System"],
["Amazon FSx","fsx/","Managed file systems: Windows File Server, Lustre, NetApp ONTAP, OpenZFS.",[
["FSx for Windows File Server","SMB shares with Active Directory.","Windows file shares."],
["FSx for Lustre","High-performance file system for HPC and ML.","Feed GPUs during training."],
["FSx for NetApp ONTAP","NetApp features in AWS.","Lift NetApp workloads."],
["FSx for OpenZFS","ZFS-based NFS storage.","Linux workloads on ZFS."]
]],
["AWS Backup","aws-backup/","Centralized, policy-based backup across AWS services.",[
["Backup plans","Schedules and retention.","Daily backups for 35 days."],
["Vault lock and logically air-gapped vaults","Immutable backups.","Ransomware protection."],
["Cross-account and cross-region copies","Isolated copies.","DR in another region."]
]],
["AWS Elastic Disaster Recovery","drs/","Fast recovery of servers into AWS after outages.",[
["Continuous replication","Block-level replication.","Replicate on-prem servers."],
["Point-in-time recovery","Recover to earlier states.","Recover from ransomware."]
]],
["AWS Storage Gateway","storagegateway/","Hybrid storage connecting on-premises apps to AWS storage.",[
["File, Volume and Tape gateways","NFS/SMB, iSCSI and virtual tape.","Replace tape backups."],
["Local cache","Low-latency access on-premises.","Branch office file shares."]
]],
["AWS Snowball Edge","snowball/","Rugged devices for data transfer and edge computing.",[
["Offline data transfer","Ship data to AWS on a device.","Move 100 TB without network."],
["Edge compute","Run EC2 and Lambda at the edge.","Remote site processing."]
]],
["Amazon Data Lifecycle Manager","dlm/","Automate EBS snapshot and AMI lifecycle.",[
["Snapshot policies","Create and retain snapshots automatically.","Daily snapshots kept 7 days."]
]]
]});
C({id:"databases",name:"Databases",color:"#ef4444",products:[
["Amazon RDS","rds/","Managed relational databases: PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, Db2.",[
["Multi-AZ","Standby replicas with automatic failover.","Highly available app database."],
["Read replicas","Scale reads across replicas and regions.","Offload reporting."],
["Automated backups and PITR","Restore to any second in retention.","Undo a bad delete."],
["Blue/green deployments","Safe upgrades with quick switchover.","Major version upgrade."],
["RDS Proxy","Connection pooling.","Lambda apps connecting to RDS."]
],"Amazon Relational Database Service"],
["Amazon Aurora","rds/","MySQL- and PostgreSQL-compatible database built for the cloud.",[
["High performance","Faster than standard MySQL/Postgres.","High-traffic e-commerce."],
["Aurora Serverless v2","Scales capacity automatically.","Variable workloads."],
["Global Database","Low-latency reads across regions and fast DR.","Global apps."],
["Zero-ETL integrations","Replicate to Redshift automatically.","Real-time analytics."]
]],
["Amazon Aurora DSQL","aurora-dsql/","Serverless, distributed SQL database with active-active multi-region and PostgreSQL compatibility.",[
["Active-active multi-region","Write in multiple regions with strong consistency.","Globally available apps."],
["Serverless scaling","No instances to manage.","Unpredictable growth."],
["PostgreSQL compatible","Familiar SQL and drivers.","Reuse Postgres skills."]
]],
["Amazon DynamoDB","dynamodb/","Serverless key-value and document database with single-digit millisecond performance.",[
["On-demand or provisioned capacity","Pay per request or provision throughput.","Spiky app traffic."],
["Global tables","Multi-region, multi-active replication.","Global user profiles."],
["Streams","Change data capture to Lambda.","Trigger actions on writes."],
["DAX","In-memory cache for DynamoDB.","Microsecond reads."],
["Point-in-time recovery","Continuous backups.","Restore after a bug."]
]],
["Amazon DocumentDB","documentdb/","Managed document database with MongoDB compatibility.",[
["MongoDB API compatibility","Use MongoDB drivers.","Move a MongoDB app."],
["Elastic clusters","Scale to millions of writes.","Large document workloads."],
["Vector search","Semantic search on documents.","RAG on JSON data."]
],"with MongoDB compatibility"],
["Amazon ElastiCache","elasticache/","Managed Valkey, Redis OSS and Memcached caching.",[
["Serverless caching","No capacity planning.","Cache for a new app."],
["Valkey and Redis OSS","In-memory data structures.","Sessions and leaderboards."],
["Global Datastore","Cross-region replication.","Global low-latency cache."]
]],
["Amazon MemoryDB","memorydb/","Durable in-memory database compatible with Valkey and Redis OSS.",[
["Durability","Multi-AZ transaction log.","Primary database at memory speed."],
["Vector search","Fast vector similarity.","Real-time recommendations."]
]],
["Amazon Keyspaces","keyspaces/","Serverless Apache Cassandra-compatible database.",[
["CQL compatibility","Use Cassandra drivers.","Migrate Cassandra."],
["Serverless","No clusters to manage.","Wide-column workloads."]
],"for Apache Cassandra"],
["Amazon Neptune","neptune/","Managed graph database.",[
["Property graph and RDF","Gremlin, openCypher and SPARQL.","Fraud ring detection."],
["Neptune Analytics","In-memory graph analytics and vector search.","GraphRAG."]
]],
["Amazon Timestream","timestream/","Time-series databases, including managed InfluxDB.",[
["Timestream for InfluxDB","Managed InfluxDB.","IoT metrics."],
["Time-series queries","Purpose-built time functions.","Device monitoring dashboards."]
]],
["Oracle Database@AWS","odb/","Oracle Exadata databases running in AWS data centers.",[
["Exadata infrastructure","Oracle-managed Exadata in AWS.","Move Oracle workloads with low latency."],
["AWS integration","Connect to AWS apps and analytics.","Zero-ETL to Redshift."]
]]
]});
