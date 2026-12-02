C({id:"databases",name:"Databases",color:"#ef4444",products:[
["Cloud SQL","sql/docs","Fully managed MySQL, PostgreSQL and SQL Server.",[
["Three engines","Managed MySQL, PostgreSQL and SQL Server.","Move an existing Postgres app without changes."],
["High availability","Automatic failover to a standby in another zone.","Keep an app up during a zone failure."],
["Automated backups and PITR","Daily backups and point-in-time recovery.","Restore to 5 minutes before a bad delete."],
["Read replicas","Scale reads and replicate across regions.","Offload reporting queries."],
["Enterprise Plus edition","Higher performance, data cache and near-zero downtime maintenance.","Demanding production workloads."],
["Vector and AI integrations","pgvector and calls to AI models from SQL.","Semantic search inside Postgres."]
]],
["AlloyDB for PostgreSQL","alloydb/docs","PostgreSQL-compatible database built for high performance transactional and analytical work.",[
["High-performance Postgres","Faster transactional performance than standard Postgres.","Scale a busy e-commerce database."],
["Columnar engine","Accelerates analytical queries in memory.","Run dashboards on live operational data."],
["AlloyDB AI","Vector search with ScaNN and model calls from SQL.","Build RAG directly on your database."],
["99.99% availability","Regional HA with fast failover.","Mission-critical apps."],
["Read pools","Horizontally scalable read nodes.","Handle read-heavy traffic."]
]],
["AlloyDB Omni","alloydb/omni/docs","Downloadable edition of AlloyDB to run anywhere: on-premises, other clouds or laptops.",[
["Run anywhere","Containers on Kubernetes, VMs or edge.","Same database on-prem and in cloud."],
["Columnar engine included","Fast analytics outside Google Cloud.","Analytics at an edge site."],
["Kubernetes operator","Manage deployments on Kubernetes.","Automated backups on any K8s cluster."]
]],
["Spanner","spanner/docs","Globally distributed database with strong consistency, unlimited scale and 99.999% availability.",[
["Global consistency","Strongly consistent transactions across regions.","A global banking ledger."],
["Horizontal scaling","Add capacity without sharding your app.","Grow from 1 GB to petabytes."],
["Multi-model","Relational, key-value, graph, full-text and vector search.","Fraud detection with Spanner Graph."],
["GoogleSQL and PostgreSQL interfaces","Use either SQL dialect.","Reuse Postgres skills and tools."],
["Editions and autoscaling","Standard, Enterprise and Enterprise Plus with managed autoscaler.","Pay for only what traffic needs."]
]],
["Spanner Omni","spanner-omni","Self-managed Spanner you run on-premises or on other clouds.",[
["Self-managed deployment","Operate Spanner in your own environment.","Data that must stay on-premises."],
["VM or Kubernetes","Deploy on virtual machines or Kubernetes.","Run on an existing K8s platform."],
["Spanner consistency and scale","Same consistency model as the cloud service.","Hybrid global apps."]
]],
["Bigtable","bigtable/docs","Wide-column NoSQL database for very large, low-latency workloads.",[
["Massive scale","Petabytes of data with single-digit ms latency.","Store IoT time-series data."],
["Autoscaling","Adds and removes nodes automatically.","Handle variable ingest rates."],
["Replication","Multi-cluster replication for availability.","Serve users from nearby regions."],
["SQL and HBase API","Query with SQL or use the HBase API.","Migrate an HBase workload."],
["Continuous materialized views","Precompute aggregates as data arrives.","Real-time counters for an ad platform."]
]],
["Firestore in Native mode","firestore/native/docs","Serverless document database for mobile, web and server apps with real-time sync.",[
["Real-time listeners","Clients get live updates when data changes.","Live chat messages."],
["Offline support","Mobile and web SDKs work offline and sync later.","App works on a plane."],
["Serverless scaling","No capacity planning; pay per operation.","Startup app that grows fast."],
["Security rules","Declarative access rules for client apps.","Users only read their own data."],
["Vector search","Find nearest-neighbor documents.","Semantic search in an app."]
]],
["Firestore in Datastore mode","datastore/docs","Firestore with the Datastore API for server-side apps.",[
["Datastore API compatibility","Existing Datastore apps run unchanged.","Legacy App Engine apps."],
["Strong consistency","All queries strongly consistent.","Reliable reads after writes."],
["Automatic scaling","Scales to millions of writes per second.","High-volume backend data."]
]],
["Firestore with MongoDB compatibility","firestore/mongodb-compatibility/docs","Use MongoDB drivers and tools against serverless Firestore.",[
["MongoDB API","Connect with existing MongoDB drivers.","Move a MongoDB app with few code changes."],
["Serverless operations","No servers or clusters to manage.","Reduce database ops."],
["High availability","Multi-zone and multi-region options.","Resilient document storage."]
]],
["Memorystore for Redis","memorystore/docs/redis","Fully managed Redis for in-memory caching.",[
["Managed Redis","Provisioning, patching and failover handled.","Cache database queries."],
["High availability","Standard tier with automatic failover.","Session store that survives failures."],
["Read replicas","Scale reads.","Heavy-read leaderboard."]
]],
["Memorystore for Redis Cluster","memorystore/docs/cluster","Sharded, scalable managed Redis Cluster.",[
["Sharded scaling","Scale to terabytes across shards.","Large-scale caching."],
["Zero-downtime scaling","Add or remove shards online.","Grow cache during a launch."],
["99.99% SLA","Multi-zone high availability.","Critical real-time apps."]
]],
["Memorystore for Valkey","memorystore/docs/valkey","Fully managed Valkey, the open-source Redis-compatible engine.",[
["Open-source engine","Valkey with Redis-protocol compatibility.","Avoid licensing concerns."],
["Cluster mode","Sharded scalability and high availability.","High-throughput cache."],
["Vector search","In-memory vector search.","Ultra-low-latency recommendations."]
]],
["Memorystore for Memcached","memorystore/docs/memcached","Fully managed Memcached for simple distributed caching.",[
["Managed Memcached","Clusters of memcached nodes.","Cache rendered pages."],
["Auto-discovery","Clients find nodes automatically.","Scale nodes without config changes."]
]],
["Database Migration Service","database-migration/docs","Serverless migrations to Cloud SQL, AlloyDB and Spanner with minimal downtime.",[
["Continuous replication","Keeps target in sync until cutover.","Migrate with minutes of downtime."],
["Heterogeneous migrations","Oracle or SQL Server to PostgreSQL with conversion.","Leave Oracle licensing."],
["Gemini-assisted conversion","AI helps convert code and schemas.","Translate stored procedures."]
]],
["Database Center","database-center/docs","AI-assisted dashboard to monitor the health, security and cost of your whole database fleet.",[
["Fleet view","All database instances in one place.","See every Cloud SQL and AlloyDB instance."],
["Health and security issues","Flags risks like missing backups or public IPs.","Find databases without backups."],
["Gemini chat","Ask questions about your fleet.","'Which databases are out of date?'"]
]]
]});
