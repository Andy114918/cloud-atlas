C({id:"storage",name:"Storage",color:"#f59e0b",products:[
["Cloud Storage","storage/docs","Object storage for any amount of data, with global durability and multiple storage classes.",[
["Storage classes","Standard, Nearline, Coldline and Archive for different access patterns.","Keep backups in Archive for low cost."],
["Autoclass","Moves objects between classes automatically based on access.","Save cost without writing lifecycle rules."],
["Lifecycle management","Rules to delete or change class of objects over time.","Delete logs after 90 days."],
["Location options","Regional, dual-region and multi-region buckets.","Geo-redundant storage for critical data."],
["Object versioning and retention","Keep old versions, soft delete and lock retention.","Protect against accidental deletes."],
["Anywhere Cache","SSD cache near compute for faster reads.","Speed up AI training data reads."],
["Signed URLs and IAM","Fine-grained access control and temporary links.","Let users download a file for 1 hour."]
]],
["Filestore","filestore/docs","Fully managed NFS file storage for applications that need a shared file system.",[
["Managed NFS","Shared file system mountable by many VMs or pods.","Shared home directories."],
["Service tiers","Basic, zonal, regional and enterprise tiers.","Regional tier for high availability."],
["Snapshots and backups","Point-in-time copies of file shares.","Restore a deleted folder."],
["GKE integration","Use as persistent volumes in Kubernetes.","Shared storage for a CMS on GKE."]
]],
["NetApp Volumes","netapp/volumes/docs","Fully managed file storage built on NetApp ONTAP, supporting NFS and SMB.",[
["NFS and SMB","Serve Linux and Windows workloads.","Windows file shares in the cloud."],
["Snapshots and replication","Instant snapshots and cross-region replication.","Disaster recovery for file data."],
["Flexible service levels","Choose performance tiers.","High-performance volume for databases."]
]],
["Managed Lustre","managed-lustre/docs","Fully managed parallel file system for high-performance AI and HPC workloads.",[
["High throughput","Very high throughput and low latency at scale.","Feed thousands of GPUs during training."],
["Cloud Storage integration","Import from and export to buckets.","Stage datasets from Cloud Storage."],
["GKE and Compute Engine","Mount from VMs and Kubernetes.","Checkpoint storage for training."]
]],
["Backup and DR Service","backup-disaster-recovery/docs","Centralized, managed backup and disaster recovery for Google Cloud workloads.",[
["Backup vaults","Immutable, isolated storage for backups.","Protect backups from ransomware."],
["Policy-based backups","Schedule backups for VMs, disks and databases.","Daily VM backups with 30-day retention."],
["Fast recovery","Restore to the same or another region.","Recover after a regional outage."],
["Central management","Monitor and report across projects.","One dashboard for all backups."]
]],
["Backup for GKE","kubernetes-engine/docs/add-on/backup-for-gke","Back up and restore GKE workloads and their persistent volumes.",[
["Workload backups","Captures Kubernetes resources and volume data.","Back up a stateful app on GKE."],
["Scheduled plans","Automated backup schedules and retention.","Nightly cluster backups."],
["Cross-cluster restore","Restore into another cluster or region.","Clone production into staging."]
]],
["Cloud FTP","cloud-ftp","Managed SFTP service for moving data securely in and out of Cloud Storage.",[
["Internal or external servers","Create SFTP servers for private or internet access.","Partners upload files via SFTP."],
["User management","Add SFTP users and control access.","One login per vendor."],
["Cloud Storage backend","Files land directly in buckets.","Process uploaded files automatically."]
]],
["Storage Transfer Service","storage-transfer/docs/overview","Moves large amounts of data from other clouds, on-premises or between buckets.",[
["Cloud-to-cloud transfers","Copy from Amazon S3, Azure Blob and others.","Migrate an S3 data lake."],
["On-premises transfers","Agents transfer data from your file systems.","Move NAS data to Cloud Storage."],
["Scheduled syncs","Recurring incremental transfers.","Sync a bucket every night."],
["Event-driven transfers","Transfer when new objects arrive.","Near real-time replication."]
]],
["Transfer Appliance","transfer-appliance/docs/4.0/overview","Physical, high-capacity storage device shipped to you for offline data migration.",[
["Offline transfer","Load data locally, ship the device to Google.","Move petabytes when network is too slow."],
["Encryption","Data encrypted on the device.","Secure physical transport."],
["Rackable or portable","Different capacities and form factors.","Move a full data center archive."]
]]
]});
