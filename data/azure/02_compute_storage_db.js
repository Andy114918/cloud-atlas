C({id:"compute",name:"Compute",color:"#3b82f6",products:[
["Azure Virtual Machines","virtual-machines/","Linux and Windows virtual machines.",[
["VM sizes","General, compute, memory, storage, GPU and HPC series.","Memory-optimized for SAP."],
["Spot VMs","Discounted interruptible capacity.","Cheap batch jobs."],
["Reserved instances and savings plans","Discounts for commitments.","Steady workloads."],
["Availability sets and zones","Spread VMs for resilience.","Highly available apps."],
["Azure Hybrid Benefit","Use existing Windows/SQL licenses.","Lower Windows costs."]
]],
["Virtual Machine Scale Sets","virtual-machine-scale-sets/","Groups of identical, autoscaling VMs.",[
["Autoscale","Scale by metrics or schedule.","Scale a web tier."],
["Flexible orchestration","Mix VM sizes and zones.","Resilient fleets."]
]],
["Azure Dedicated Host","virtual-machines/dedicated-hosts","Physical servers dedicated to your VMs.",[
["Isolation","Single-tenant hardware.","Compliance and licensing."]
]],
["Azure VM Image Builder","virtual-machines/image-builder-overview","Build custom VM images automatically.",[
["Image pipelines","Customize and distribute images.","Patched golden images."]
]],
["Azure Compute Fleet","azure-compute-fleet/","Deploy and manage large mixes of VM types and pricing models (preview).",[
["Mixed fleets","Spot and standard VMs across sizes.","Lowest-cost capacity."]
]],
["Batch","batch/","Large-scale parallel and HPC batch jobs.",[
["Pools and jobs","Auto-provision VMs for tasks.","Rendering farm."],
["Low-priority/Spot nodes","Cheaper compute.","Cost-saving batch."]
]],
["Azure Functions","azure-functions/","Event-driven serverless functions.",[
["Triggers and bindings","HTTP, Blob, Queue, Event Grid, Cosmos DB.","Process uploaded files."],
["Flex Consumption plan","Fast scaling with VNet support.","Spiky APIs."],
["Durable Functions","Stateful workflows in code.","Order orchestration."]
]],
["Azure Quantum","quantum/","Quantum computing development and hardware access.",[
["Quantum hardware","Access partner quantum computers.","Quantum experiments."],
["Q# and resource estimation","Develop and estimate quantum programs.","Algorithm research."]
]],
["Azure Linux","azure-linux/","Microsoft's Linux distribution for Azure (used by AKS).",[
["Container host OS","Lightweight, secure host.","AKS nodes."]
]],
["Azure VMware Solution","azure-vmware/","Run VMware workloads natively on Azure.",[
["VMware stack","vSphere, vSAN, NSX on Azure.","Data center exit."]
]],
["SQL Server on Azure Virtual Machines","azure-sql/virtual-machines/","Full SQL Server on Azure VMs.",[
["Full control","OS and SQL Server access.","Lift-and-shift SQL Server."]
]],
["Azure Virtual Desktop","virtual-desktop/","Virtual desktops and apps delivered from Azure.",[
["Multi-session Windows","Many users per VM.","Remote workforce."],
["App streaming","Publish single apps.","Line-of-business app access."]
]],
["Microsoft Dev Box","dev-box/","Ready-to-code cloud workstations for developers.",[
["Project-based dev boxes","Preconfigured images per team.","Onboard developers fast."]
]]
]});
C({id:"hosting",name:"Containers & App Hosting",color:"#06b6d4",products:[
["Azure App Service","app-service/","Managed platform for web apps and APIs.",[
["Web Apps","Host .NET, Java, Node.js, Python, PHP apps.","Company website."],
["Deployment slots","Stage and swap with zero downtime.","Blue/green releases."],
["Autoscale and custom domains","Scale out and TLS.","Busy web app."]
]],
["Azure Container Apps","container-apps/","Serverless containers with scale to zero, built on Kubernetes.",[
["Serverless scaling","KEDA-based scaling, including to zero.","Event-driven microservices."],
["Revisions and traffic splitting","Gradual rollouts.","Canary releases."],
["Jobs and serverless GPUs","Run tasks and AI inference.","Batch and model serving."],
["Dapr integration","Building blocks for microservices.","Pub/sub between services."]
]],
["Azure Kubernetes Service (AKS)","aks/","Managed Kubernetes.",[
["Managed control plane","Azure runs Kubernetes masters.","Production Kubernetes."],
["AKS Automatic","Opinionated, mostly managed clusters.","Kubernetes with less ops."],
["Node autoprovisioning and autoscaling","Scale nodes automatically.","Scale for spikes."],
["GPU node pools","AI workloads.","Model serving."]
]],
["Azure Kubernetes Fleet Manager","kubernetes-fleet/","Manage many AKS clusters together.",[
["Multi-cluster updates","Orchestrate upgrades.","Upgrade 30 clusters safely."]
]],
["Azure Container Instances","container-instances/","Run single containers without servers.",[
["Fast container startup","Per-second billing.","Short tasks."]
]],
["Azure Container Registry","container-registry/","Private container image registry.",[
["Geo-replication","Images close to clusters.","Global AKS."],
["Tasks and scanning","Build and scan images.","Patch base images."]
]],
["Azure Red Hat OpenShift","openshift/","Jointly managed OpenShift clusters.",[
["Managed OpenShift","Microsoft and Red Hat supported.","Standardize on OpenShift."]
]],
["Azure Static Web Apps","static-web-apps/","Host static frontends with serverless APIs.",[
["Global hosting","Static content with CI/CD from GitHub.","React site."],
["Integrated APIs","Functions backends.","Contact form API."]
]],
["Azure Container Storage","storage/container-storage/","Volume management for containers.",[
["Persistent volumes","Disk, ephemeral and SAN-backed volumes.","Stateful apps on AKS."]
]],
["Azure Maps","azure-maps/","Mapping, search, routing and geospatial APIs.",[
["Maps and search","Map rendering and geocoding.","Store locator."],
["Routing","Directions and route optimization.","Delivery routes."]
]],
["Azure Communication Services","communication-services/","Add voice, video, chat, SMS and email to apps.",[
["Voice and video calling","Real-time calls in apps.","Telehealth."],
["SMS and email","Messaging APIs.","Notifications."]
]]
]});
C({id:"storage",name:"Storage",color:"#f59e0b",products:[
["Azure Blob Storage","storage/blobs/","Object storage for unstructured data.",[
["Access tiers","Hot, Cool, Cold and Archive.","Archive old backups."],
["Lifecycle management","Move or delete blobs by rules.","Delete logs after 90 days."],
["Immutable storage","WORM policies.","Compliance records."],
["Redundancy options","LRS, ZRS, GRS, GZRS.","Geo-redundant data."]
]],
["Azure Data Lake Storage","storage/blobs/data-lake-storage-introduction","Hierarchical namespace on Blob Storage for analytics.",[
["Hierarchical namespace","Folders and POSIX ACLs.","Data lake for Spark."],
["Analytics integration","Works with Fabric, Databricks, Synapse.","Lakehouse storage."]
]],
["Azure Files","storage/files/","Managed SMB and NFS file shares.",[
["SMB and NFS shares","Mount from Windows, Linux, macOS.","Shared team drives."],
["Azure File Sync","Cache shares on-premises.","Branch office file servers."]
]],
["Azure Disk Storage","virtual-machines/managed-disks-overview","Block storage for VMs.",[
["Disk types","Ultra, Premium SSD v2, Premium, Standard.","Ultra disks for databases."],
["Snapshots","Point-in-time disk copies.","VM backups."]
]],
["Azure Elastic SAN","storage/elastic-san/","Cloud-native SAN with iSCSI volumes.",[
["Shared SAN capacity","Provision and share performance.","Consolidate SAN workloads."]
]],
["Azure NetApp Files","azure-netapp-files/","Enterprise NFS/SMB file storage powered by NetApp.",[
["High performance","Low-latency file storage.","SAP HANA and HPC."],
["Snapshots and replication","Fast copies and DR.","Cross-region DR."]
]],
["Azure Managed Lustre","azure-managed-lustre/","Managed parallel file system for HPC and AI.",[
["High throughput","Fast reads for many clients.","Feed GPU training."]
]],
["Queue Storage","storage/queues/","Simple message queues in storage accounts.",[
["Simple queues","Decouple components cheaply.","Background job queue."]
]],
["Table Storage","storage/tables/","Simple NoSQL key-attribute store.",[
["Low-cost NoSQL","Schemaless entities.","Device metadata."]
]],
["Azure Backup","backup/","Managed backup for VMs, databases, files and more.",[
["Backup policies","Schedules and retention.","Daily VM backups."],
["Immutable and soft-deleted vaults","Ransomware protection.","Protected backups."]
]],
["Azure Site Recovery","site-recovery/","Disaster recovery by replicating workloads.",[
["Replication and failover","Replicate VMs to another region.","Regional DR."]
]],
["Azure Data Box","databox/","Physical devices for offline data transfer.",[
["Offline transfer","Ship data to Azure.","Move petabytes."]
]],
["Azure Storage Mover","storage-mover/","Migrate file shares to Azure Storage.",[
["Managed migration","Move NFS/SMB data.","NAS to Azure Files."]
]],
["Azure Storage Actions","storage-actions/","Serverless data management operations on storage at scale.",[
["Bulk operations","Tag, tier or delete millions of blobs.","Clean up old data."]
]],
["Azure Storage Discovery","storage-discovery/","Insights into storage estate usage.",[
["Estate insights","Capacity and activity reports.","Find unused data."]
]],
["Storage Explorer","storage/storage-explorer/","Desktop app to manage storage.",[
["Visual management","Browse blobs, files, queues.","Upload files quickly."]
]]
]});
C({id:"databases",name:"Databases",color:"#ef4444",products:[
["Azure SQL Database","azure-sql/database/","Fully managed SQL Server database engine (PaaS).",[
["Serverless and Hyperscale","Auto-pause compute; scale to 100+ TB.","Variable workloads."],
["High availability and geo-replication","Built-in HA and failover groups.","Regional DR."],
["Intelligent performance","Automatic tuning.","Index recommendations."],
["Vector support","Native vector type and search.","RAG on relational data."]
]],
["Azure SQL Managed Instance","azure-sql/managed-instance/","Near-100% SQL Server compatibility as a managed service.",[
["Instance-level features","SQL Agent, cross-db queries.","Lift-and-shift SQL Server."],
["Link feature","Hybrid with SQL Server.","DR from on-premises."]
]],
["Azure Database for PostgreSQL","postgresql/","Managed PostgreSQL (Flexible Server).",[
["Flexible Server","HA, burstable to high-performance tiers.","App database."],
["Extensions","pgvector, PostGIS and more.","Vector search."],
["Elastic clusters","Distributed Postgres.","Multi-tenant SaaS."]
]],
["Azure HorizonDB","postgresql/","Cloud-native PostgreSQL-compatible database built for scale (preview).",[
["Scale-out storage and compute","High throughput Postgres.","Large transactional apps."]
]],
["Azure Database for MySQL","mysql/","Managed MySQL (Flexible Server).",[
["Flexible Server","HA and read replicas.","Web app database."]
]],
["Azure Cosmos DB","cosmos-db/","Globally distributed NoSQL and vector database with multiple APIs.",[
["Global distribution","Multi-region reads and writes.","Global apps."],
["APIs","NoSQL, MongoDB (RU), Cassandra, Gremlin, Table.","Use familiar APIs."],
["Serverless and autoscale","Pay per request or autoscale throughput.","Spiky workloads."],
["Vector search","Integrated vector indexing.","AI apps."],
["Change feed","React to changes.","Trigger Functions on writes."]
]],
["Azure DocumentDB","documentdb/","Managed MongoDB-compatible document database based on the open-source DocumentDB project.",[
["MongoDB compatibility","Use MongoDB drivers and tools.","Migrate MongoDB apps."],
["vCore-based scaling","Predictable compute and storage.","Steady document workloads."],
["Vector search","Search embeddings.","RAG on JSON."]
],"formerly Azure Cosmos DB for MongoDB (vCore)"],
["Azure Managed Redis","redis/","Managed Redis for caching and in-memory data.",[
["Caching tiers","Memory, compute and flash-optimized.","Session store."],
["Active geo-replication","Multi-region caches.","Global apps."],
["Vector search","Fast similarity search.","Semantic caching."]
]],
["Azure Managed Instance for Apache Cassandra","managed-instance-apache-cassandra/","Managed open-source Cassandra.",[
["Cassandra clusters","Hybrid with on-prem Cassandra.","Migrate Cassandra."]
]],
["Azure Database Migration Service","dms/","Migrate databases to Azure.",[
["Online and offline migrations","SQL Server, MySQL, PostgreSQL, MongoDB.","SQL Server to Azure SQL."]
]],
["Azure confidential ledger","confidential-ledger/","Tamper-proof ledger for sensitive records.",[
["Immutable records","Cryptographically verifiable data.","Audit trails."]
]]
]});
