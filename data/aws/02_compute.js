C({id:"compute",name:"Compute",color:"#3b82f6",products:[
["Amazon EC2","ec2/","Virtual servers in the cloud with hundreds of instance types.",[
["Instance families","General, compute, memory, storage and accelerated instances, including Graviton (Arm).","Graviton instances for cheaper web servers."],
["Purchase options","On-Demand, Savings Plans, Reserved and Spot.","Spot for batch jobs at large discounts."],
["AMIs","Machine images to launch identical servers.","Golden image for all web servers."],
["Security groups","Instance-level firewalls.","Allow only HTTPS to web servers."],
["Elastic IPs and placement groups","Static IPs and low-latency instance placement.","Tightly coupled HPC jobs."]
],"Amazon Elastic Compute Cloud"],
["Amazon EC2 Auto Scaling","autoscaling/","Automatically add or remove EC2 instances to match demand.",[
["Auto Scaling groups","Groups of instances with min, max and desired sizes.","Scale a web tier."],
["Scaling policies","Target tracking, step, scheduled and predictive scaling.","Scale ahead of morning traffic."],
["Health checks and replacement","Replace unhealthy instances.","Self-healing fleet."]
]],
["AWS Lambda","lambda/","Run code without servers; pay only for compute time used.",[
["Event sources","Triggered by S3, SQS, DynamoDB, API Gateway, EventBridge and more.","Resize images on upload."],
["Runtimes and container images","Many languages, or deploy as a container image.","Python data processing function."],
["Function URLs","Built-in HTTPS endpoint.","Simple webhook."],
["Concurrency controls","Reserved and provisioned concurrency.","Avoid cold starts on an API."],
["Layers and extensions","Share libraries and add monitoring tools.","Shared logging library."]
]],
["AWS Batch","batch/","Fully managed batch computing on EC2, Spot and Fargate.",[
["Job queues","Queue and prioritize jobs.","Thousands of simulations."],
["Managed compute","Provisions EC2/Spot/Fargate capacity.","Cheap Spot batch."],
["Array and multi-node jobs","Parallel and tightly coupled jobs.","Genomics pipelines."]
]],
["Amazon Lightsail","lightsail/","Simple virtual servers, databases and load balancers at a fixed monthly price.",[
["Bundled instances","VM, storage and transfer in one price.","Host a WordPress site."],
["Managed databases","Simple MySQL/PostgreSQL.","Small app database."],
["Containers and CDN","Simple container service and distribution.","Small web app."]
]],
["AWS Elastic Beanstalk","elastic-beanstalk/","Deploy and scale web apps by uploading code; AWS handles the infrastructure.",[
["Platform environments","Java, .NET, Node.js, Python, PHP, Ruby, Go, Docker.","Deploy a Java web app."],
["Managed updates","Platform patching.","Keep runtime patched."],
["Deployment policies","Rolling and immutable deploys.","Zero-downtime release."]
]],
["AWS App Runner","apprunner/","Fully managed service for web apps and APIs from source or containers.",[
["Source or image deploy","Deploy from GitHub or ECR.","Deploy an API from a repo."],
["Automatic scaling","Scales with requests.","Spiky API traffic."],
["Managed TLS and domains","HTTPS out of the box.","Custom domain for an app."]
]],
["EC2 Image Builder","imagebuilder/","Automate creating, testing and distributing machine and container images.",[
["Image pipelines","Build and patch images on a schedule.","Monthly patched AMIs."],
["Tests and distribution","Validate and share images across accounts and regions.","Distribute images org-wide."]
]],
["AWS Parallel Computing Service","pcs/","Managed Slurm clusters for HPC workloads.",[
["Managed Slurm","AWS runs the scheduler.","Engineering simulations."],
["Elastic compute","Scale nodes with jobs.","Burst HPC capacity."]
]],
["AWS ParallelCluster","parallelcluster/","Open-source tool to deploy HPC clusters.",[
["Cluster templates","Define clusters as config.","Repeatable research clusters."],
["Schedulers","Slurm support with autoscaling.","Weather modeling."]
]],
["Research and Engineering Studio","res/","Web portal for researchers and engineers to run HPC and virtual desktops.",[
["Self-service projects","Launch preconfigured environments.","Engineers start CAD desktops."],
["Shared storage","Project file systems.","Team datasets."]
]],
["Amazon Linux","linux/","AWS-supported Linux distribution optimized for EC2.",[
["Long-term support","Security updates from AWS.","Stable server OS."],
["EC2 optimization","Tuned for AWS.","Default AMI choice."]
]],
["AWS Serverless Application Model (SAM)","serverless-application-model/","Framework for building and deploying serverless apps.",[
["Shorthand templates","Simplified CloudFormation for serverless.","Define Lambda and API in a few lines."],
["Local testing","Run functions locally.","Debug a Lambda locally."]
]],
["AWS Serverless Application Repository","serverlessrepo/","Find and deploy prebuilt serverless applications.",[
["Public and private apps","Share serverless components.","Reuse a log processing app."]
]]
]});
C({id:"hosting",name:"Containers & App Hosting",color:"#06b6d4",products:[
["Amazon ECS","ecs/","Fully managed container orchestration.",[
["Task definitions and services","Run and keep containers running.","Long-running web service."],
["Fargate or EC2 launch","Serverless or self-managed capacity.","Serverless containers on Fargate."],
["Service Connect","Service discovery and traffic between services.","Microservices calling each other."],
["Load balancer integration","ALB/NLB integration.","Public API behind ALB."]
],"Amazon Elastic Container Service"],
["Amazon EKS","eks/","Managed Kubernetes.",[
["Managed control plane","AWS runs Kubernetes masters.","Run Kubernetes without managing masters."],
["EKS Auto Mode","AWS manages nodes, scaling and add-ons.","Hands-off Kubernetes."],
["Managed node groups and Karpenter","Node lifecycle and fast autoscaling.","Scale for batch spikes."],
["EKS Anywhere and Hybrid Nodes","Run on-premises.","Kubernetes in a data center."]
],"Amazon Elastic Kubernetes Service"],
["AWS Fargate","AmazonECS/latest/developerguide/AWS_Fargate.html","Serverless compute for containers with ECS or EKS.",[
["No servers","Specify CPU and memory per task.","Run containers without EC2."],
["Isolation","Each task in its own environment.","Multi-tenant workloads."],
["Fargate Spot","Discounted interruptible capacity.","Cheap batch containers."]
]],
["Amazon ECR","ecr/","Container image registry.",[
["Private and public repos","Store and share images.","Images for ECS and EKS."],
["Image scanning","Vulnerability scanning.","Block vulnerable images."],
["Replication and pull-through cache","Cross-region copies and cache upstream registries.","Cache Docker Hub images."]
],"Amazon Elastic Container Registry"],
["Red Hat OpenShift Service on AWS (ROSA)","rosa/","Managed OpenShift on AWS.",[
["Managed OpenShift","Jointly supported by Red Hat and AWS.","Standardize on OpenShift."],
["AWS integration","Use AWS services from OpenShift.","Apps using RDS and S3."]
]],
["AWS Amplify","amplify/","Build, host and connect full-stack web and mobile apps.",[
["Hosting","CI/CD and hosting for web frontends.","Deploy a Next.js site."],
["Backend building blocks","Auth, data, storage and functions.","Add login and a database to an app."],
["Libraries","JavaScript, iOS, Android, Flutter SDKs.","Mobile app backend."]
]],
["AWS AppSync","appsync/","Managed GraphQL and Pub/Sub APIs.",[
["GraphQL APIs","Unified API over many data sources.","One API over DynamoDB and Lambda."],
["Real-time subscriptions","Push updates to clients.","Live chat."],
["Events API","Serverless WebSocket pub/sub.","Live sports scores."]
]],
["AWS Device Farm","devicefarm/","Test apps on real mobile devices and browsers.",[
["Real devices","Test on many phones and tablets.","Regression tests on 20 devices."],
["Browser testing","Desktop browser testing.","Selenium tests."]
]],
["Amazon Location Service","location/","Maps, places, routes and geofencing.",[
["Maps and places","Map tiles and place search.","Store locator."],
["Routes","Directions and route matrices.","Delivery routing."],
["Geofencing and tracking","Track devices and trigger events.","Alert when a truck arrives."]
]]
]});
