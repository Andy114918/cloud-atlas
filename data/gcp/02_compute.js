C({id:"compute",name:"Compute",color:"#3b82f6",products:[
["Compute Engine","compute/docs","Virtual machines running in Google's data centers, from tiny shared-core VMs to massive GPU machines.",[
["Machine families","General-purpose, compute-, memory-, storage- and accelerator-optimized VM types.","Pick memory-optimized VMs for SAP HANA."],
["Custom machine types","Choose exact vCPU and memory amounts.","Right-size a VM to 6 vCPUs and 20 GB RAM."],
["Spot VMs","Up to 60-91% cheaper VMs that can be reclaimed.","Run batch rendering cheaply."],
["Managed instance groups","Autoscaling, autohealing groups of identical VMs.","Scale a web tier with traffic."],
["Live migration","Moves running VMs during host maintenance without reboot.","No downtime for infrastructure patching."],
["Sole-tenant nodes","Dedicated physical servers for your VMs.","Meet licensing or compliance needs."],
["Reservations and committed use discounts","Reserve capacity and get discounts for 1-3 year commitments.","Cut steady-state VM costs."]
]],
["Capacity Planner","capacity-planner/docs","Shows current and forecasted usage of VMs, Persistent Disks and GPUs across projects and organizations.",[
["Usage forecasting","Current and forecasted resource usage views.","Plan GPU needs for next quarter."],
["Quota adjuster","Optionally adjusts quotas based on usage.","Avoid hitting quota limits."],
["Capacity requests","Request more capacity in several ways.","Secure GPUs for a launch."],
["Data export and API","Download data or use the REST API.","Feed forecasts into a planning sheet."]
]],
["Cloud GPUs","compute/docs/gpus","NVIDIA GPUs attached to VMs for AI, HPC and graphics.",[
["Many GPU types","From inference GPUs to the latest training-class GPUs.","Train large models or serve inference cheaply."],
["Accelerator-optimized VMs","Machine types built around GPUs.","High-throughput multi-GPU training."],
["Flexible consumption","On-demand, Spot, reservations and dynamic workload scheduling.","Get GPUs for a short training burst."],
["Virtual workstations","GPU workstations for graphics work.","Remote 3D rendering for designers."]
]],
["AI Hypercomputer","ai-hypercomputer/docs","Integrated supercomputing system of hardware, software and consumption models for AI.",[
["Optimized hardware","TPUs, GPUs, storage and networking tuned together.","Train frontier-scale models."],
["Open software","JAX, PyTorch, vLLM and reference recipes.","Use tested training recipes."],
["Flexible consumption","Dynamic Workload Scheduler, reservations and Spot.","Queue large jobs for capacity."],
["Reference architectures","Blueprints for training and inference.","Stand up an inference stack quickly."]
]],
["Cluster Director","cluster-director/docs","Deploys, manages and monitors clusters for AI, ML and HPC workloads.",[
["Automated setup","Handles complex cluster configuration.","Stand up a GPU training cluster fast."],
["Optimized resources","Configures compute, network and storage for performance.","Reduce training downtime."],
["Templates","Create clusters from templates.","Repeatable research clusters."],
["Monitoring","Monitor cluster health after deployment.","Spot failing nodes in a training run."]
]],
["Batch","batch/docs","Fully managed service to schedule, queue and run batch jobs on VMs.",[
["Managed job scheduling","Queues jobs and provisions VMs automatically.","Run 10,000 simulation tasks."],
["Containers or scripts","Run tasks as containers or shell scripts.","Process genomics files with a container."],
["Spot and GPU support","Use Spot VMs and GPUs for jobs.","Cheap GPU batch inference."],
["Retries and dependencies","Automatic retries and task ordering.","Rerun failed tasks only."]
]],
["Local SSD","compute/docs/disks/local-ssd","Physically attached, very fast temporary SSD storage for VMs.",[
["Very high IOPS","Low-latency storage attached to the host.","Scratch space for databases or caches."],
["Ephemeral by design","Data lasts only for the VM's life.","Temporary processing files."]
]],
["Persistent Disk","compute/docs/disks/persistent-disks","Durable network block storage for VMs.",[
["Disk types","Standard, balanced, SSD and extreme options.","Choose SSD for a database VM."],
["Snapshots","Incremental backups of disks.","Back up a VM nightly."],
["Regional disks","Synchronous replication across two zones.","High availability for a database."],
["Resize online","Grow disks without downtime.","Add space to a full disk."]
]],
["Hyperdisk","compute/docs/disks/hyperdisks","Next-generation block storage where you tune capacity, IOPS and throughput separately.",[
["Independent performance tuning","Set IOPS and throughput apart from size.","High IOPS on a small disk."],
["Storage pools","Share capacity and performance across disks.","Thin-provision many disks."],
["Hyperdisk ML","Read-only volumes for fast model loading across many VMs.","Load model weights quickly for inference."],
["Balanced, Extreme, Throughput tiers","Options for general, high-IOPS and throughput workloads.","Pick Throughput for big data scans."]
]],
["Container-Optimized OS","container-optimized-os/docs","Minimal, secure, Google-maintained OS image for running containers.",[
["Minimal footprint","Only what's needed to run containers.","Smaller attack surface."],
["Automatic updates","Security patches applied automatically.","Hands-off OS patching."],
["Default for GKE","Default node image on GKE.","Secure Kubernetes nodes."]
]],
["Shielded VM","compute/shielded-vm/docs","VMs hardened with Secure Boot, vTPM and integrity monitoring.",[
["Secure Boot","Only signed boot components run.","Block rootkits at boot."],
["vTPM","Virtual trusted platform module for keys and measured boot.","Store keys securely."],
["Integrity monitoring","Alerts if boot integrity changes.","Detect tampering."]
]],
["VM Manager","compute/vm-manager/docs","Tools to manage operating systems across large VM fleets.",[
["Patch management","Schedule and apply OS patches across VMs.","Patch 1,000 VMs on Sunday night."],
["OS inventory","See installed packages and versions.","Find VMs with a vulnerable library."],
["OS policies","Enforce software and config state.","Ensure an agent is installed everywhere."]
]],
["Google Cloud VMware Engine","vmware-engine/docs","Run VMware workloads natively on dedicated Google Cloud infrastructure.",[
["Native VMware stack","vSphere, vSAN and NSX on Google Cloud.","Lift and shift VMware VMs unchanged."],
["Fast provisioning","Private clouds ready in about an hour.","Data center exit quickly."],
["Google Cloud integration","Connect to BigQuery, AI and other services.","Analyze VMware app data in BigQuery."]
]],
["SAP on Google Cloud","sap/docs","Certified infrastructure and tooling to run SAP workloads.",[
["Certified VMs","SAP-certified machines including very large memory.","Run SAP HANA in the cloud."],
["Agent for SAP","Monitoring and BigQuery integration for SAP.","Stream SAP data into BigQuery."],
["Backup and HA guides","Reference architectures for availability.","Set up SAP HANA high availability."]
]],
["Workload Manager","workload-manager/docs","Evaluates workloads like SAP against best practices and helps deploy them.",[
["Rule-based evaluation","Checks configs against Google and custom rules.","Validate SAP setup against best practices."],
["Guided deployment","Deploys supported workloads with automation.","Deploy SAP systems consistently."],
["Custom rules","Write your own policies.","Enforce internal VM labeling rules."]
]],
["Cluster Toolkit","cluster-toolkit/docs","Open-source tooling to deploy turnkey HPC and AI clusters with blueprints.",[
["Blueprints","YAML blueprints for Slurm and other clusters.","Deploy a Slurm HPC cluster."],
["Modular design","Mix compute, storage and network modules.","Add Lustre storage to a cluster."],
["Terraform-based","Generates Terraform/Packer deployments.","Version-control your cluster setup."]
]],
["Oracle on Google Cloud Compute","oracle/compute","Run Oracle workloads on Google Cloud infrastructure, including Oracle Database@Google Cloud options.",[
["Oracle-ready infrastructure","Guidance for running Oracle on Google Cloud.","Move Oracle apps to the cloud."],
["Database@Google Cloud","Oracle-managed databases in Google data centers.","Low-latency Oracle DB next to your apps."]
]],
["Cluster Services for OpenShift","openshift-cluster","Run Red Hat OpenShift clusters on Google Cloud.",[
["Managed OpenShift deployment","Provision OpenShift on Google Cloud.","Standardize on OpenShift across clouds."],
["Google Cloud integration","Use Google Cloud networking and storage.","OpenShift apps using Cloud Storage."]
]]
]});
