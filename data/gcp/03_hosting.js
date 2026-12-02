C({id:"hosting",name:"Containers & App Hosting",color:"#06b6d4",products:[
["Cloud Run","run/docs","Fully managed serverless platform for running containers, functions and jobs that scale to zero.",[
["Services","Run HTTP containers that autoscale with requests.","Host a REST API that scales from 0 to 1,000 instances."],
["Jobs","Run containers to completion on demand or on a schedule.","Nightly data export script."],
["Worker pools","Always-on background workloads that pull work.","Consume messages from Kafka."],
["Source deploy","Deploy straight from source code; buildpacks build the container.","Deploy a Python app with one command."],
["GPU support","Attach GPUs to serverless services.","Serve an open LLM that scales to zero."],
["Traffic splitting and revisions","Route traffic across revisions for canaries and rollbacks.","Send 5% of traffic to a new release."],
["Networking","Custom domains, VPC access, load balancer integration and IAP.","Private internal app behind Google login."]
]],
["Cloud Run functions","functions/docs","Event-driven functions: write a single function and Google runs it on Cloud Run.",[
["Event triggers","Run on HTTP, Pub/Sub, Cloud Storage and Eventarc events.","Resize an image when it's uploaded."],
["Many runtimes","Node.js, Python, Go, Java, .NET, Ruby, PHP.","Write a webhook in Python."],
["Pay per use","Billed only while code runs.","Low-traffic automation that costs pennies."],
["Concurrency","One instance handles many requests.","Lower cost for bursty APIs."]
],"formerly Cloud Functions"],
["App Engine","appengine/docs","Platform as a service for web apps with managed runtimes and automatic scaling.",[
["Standard environment","Sandboxed runtimes that scale to zero quickly.","Low-cost web app hosting."],
["Flexible environment","Custom runtimes on managed VMs.","App needing native libraries."],
["Versions and traffic splitting","Deploy versions and split traffic.","A/B test a new feature."],
["Built-in services","Task queues, cron and memcache integrations.","Scheduled cleanup jobs."]
]],
["Google Kubernetes Engine (GKE)","kubernetes-engine/docs","Managed Kubernetes for running containerized apps at any scale.",[
["Autopilot mode","Google manages nodes; you pay per pod resources.","Run Kubernetes without managing nodes."],
["Standard mode","Full control over node pools and configuration.","Custom kernels or special hardware."],
["Autoscaling","Pod, node and cluster autoscaling, up to 65,000 nodes.","Scale with traffic spikes."],
["GPU and TPU workloads","Accelerators for AI training and inference.","Serve LLMs on GKE."],
["Fleet management","Manage many clusters as a fleet with shared policies.","Consistent policy across 50 clusters."],
["Security posture","Vulnerability scanning, Workload Identity and policy checks.","Find vulnerable container images."],
["Release channels","Automatic upgrades on rapid, regular or stable tracks.","Stay patched without manual upgrades."]
]],
["Buildpacks","docs/buildpacks","Turn source code into secure container images without writing a Dockerfile.",[
["Auto-detection","Detects language and builds an image.","Containerize a Node app automatically."],
["Secure base images","Maintained, patched base layers.","Rebase images to get security fixes."],
["Used by Cloud Run","Powers source deploys on Cloud Run and functions.","Deploy from source without Docker."]
]],
["Blockchain Node Engine","blockchain-node-engine/docs","Fully managed blockchain nodes for Web3 development.",[
["Managed nodes","Google runs and maintains the nodes.","Run an Ethereum node without ops work."],
["Secure endpoints","Private and authenticated access.","Back-end for a Web3 app."],
["Monitoring","Node health and performance metrics.","Track node sync status."]
]],
["Blockchain RPC","blockchain-rpc/docs","Enterprise-grade RPC endpoints for blockchain networks.",[
["RPC access","Read and write blockchain data via standard RPC.","Query wallet balances from an app."],
["Reliability","Google-grade uptime and scale.","High-traffic dApp backend."]
]]
]});
