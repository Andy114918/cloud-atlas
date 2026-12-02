C({id:"devtools",name:"Developer Tools",color:"#a855f7",products:[
["AWS CodePipeline","codepipeline/","Continuous delivery pipelines.",[
["Pipeline stages","Source, build, test, deploy.","Release on every commit."],
["Integrations","GitHub, CodeBuild, CloudFormation, ECS.","Deploy containers to ECS."]
]],
["AWS CodeBuild","codebuild/","Managed build and test service.",[
["Managed build environments","Build on demand, pay per minute.","Build Docker images."],
["Reserved capacity and runners","Fast builds and GitHub Actions runners.","Self-hosted runner replacement."]
]],
["AWS CodeDeploy","codedeploy/","Automate deployments to EC2, Lambda, ECS and on-prem.",[
["Blue/green and canary","Safe rollouts.","Canary Lambda deploys."],
["Automatic rollback","Roll back on alarms.","Undo a bad release."]
]],
["AWS CodeArtifact","codeartifact/","Managed artifact repository for packages.",[
["Package formats","npm, PyPI, Maven, NuGet and more.","Private npm packages."],
["Upstream caching","Cache public registries.","Reliable builds."]
]],
["AWS Cloud Development Kit (CDK)","cdk/","Define infrastructure in TypeScript, Python, Java and more.",[
["Constructs","Reusable infrastructure components.","Standard VPC construct."],
["Synthesizes CloudFormation","Deploys through CloudFormation.","Code-reviewed infrastructure."]
]],
["AWS Infrastructure Composer","infrastructure-composer/","Visually design and build serverless apps.",[
["Visual canvas","Drag-and-drop architecture.","Design an event-driven app."],
["Generates IaC","Outputs CloudFormation/SAM.","Start from a diagram."]
]],
["AWS CloudShell","cloudshell/","Browser-based shell with the AWS CLI preinstalled.",[
["Preauthenticated shell","Uses your console credentials.","Quick CLI commands."],
["Persistent storage","1 GB home directory.","Keep scripts."]
]],
["AWS Command Line Interface","cli/","Command-line tool for all AWS services.",[
["All services","Manage AWS from a terminal.","Script deployments."]
]],
["AWS SDKs and toolkits","sdkref/latest/guide/overview.html","SDKs for Python, JavaScript, Java, Go, .NET, Rust and more, plus IDE toolkits.",[
["Language SDKs","Call AWS APIs from code.","Boto3 for Python."],
["IDE toolkits","VS Code, JetBrains, Visual Studio.","Browse resources in your IDE."]
]],
["AWS X-Ray","xray/","Distributed tracing for applications.",[
["Traces and service map","See requests across services.","Find the slow service."]
]],
["AWS Fault Injection Service","fis/","Chaos engineering experiments.",[
["Fault actions","Stop instances, inject latency, throttle APIs.","Test resilience to AZ loss."]
]],
["Kiro","https://kiro.dev/docs/","AI-powered IDE and agents for spec-driven development.",[
["Specs to code","Turn requirements into designs, tasks and code.","Build a feature from a spec."],
["Agent hooks","Automate tasks on file events.","Update tests on change."]
]],
["AWS App Studio","appstudio/","Generative AI-powered app builder for business apps.",[
["Natural-language app building","Describe an app to build it.","Inventory tracking app."]
]],
["AWS Transform","transform/","Agentic AI for migration and modernization (.NET, mainframe, VMware, Java).",[
["Code modernization","Port .NET Framework to cross-platform .NET.","Modernize legacy apps."],
["Mainframe modernization","Analyze and refactor COBOL.","Mainframe exit."],
["VMware migration","Plan and convert networks and VMs.","Leave VMware."]
]]
]});
C({id:"management",name:"Management, Monitoring & Cost",color:"#64748b",products:[
["Amazon CloudWatch","cloudwatch/","Monitoring and observability: metrics, logs, alarms, dashboards.",[
["Metrics and alarms","Track and alert on metrics.","Alarm on high CPU."],
["CloudWatch Logs and Logs Insights","Store and query logs.","Search error logs."],
["Application Signals and Synthetics","APM and canary tests.","Monitor API latency."],
["Dashboards","Custom views.","Service health dashboard."]
]],
["AWS CloudTrail","cloudtrail/","Record API activity for auditing.",[
["Event history","Who did what and when.","Find who deleted a bucket."],
["CloudTrail Lake","Query activity with SQL.","Audit investigations."]
]],
["AWS Config","config/","Track resource configurations and compliance.",[
["Configuration history","See how resources changed.","Find a changed security group."],
["Config rules","Evaluate compliance automatically.","Flag unencrypted volumes."]
]],
["AWS CloudFormation","cloudformation/","Infrastructure as code with templates.",[
["Stacks and change sets","Deploy and preview changes.","Repeatable environments."],
["StackSets","Deploy across accounts and regions.","Org-wide baselines."],
["Drift detection","Find manual changes.","Detect config drift."]
]],
["AWS Control Tower","controltower/","Set up and govern a secure multi-account environment.",[
["Landing zone","Best-practice multi-account setup.","New company AWS setup."],
["Controls","Preventive and detective guardrails.","Enforce encryption."],
["Account Factory","Provision new accounts.","Self-service accounts."]
]],
["AWS Systems Manager","systems-manager/","Operations hub for managing servers and applications.",[
["Session Manager","Shell access without SSH keys.","Secure server access."],
["Patch Manager","Automate patching.","Monthly patching."],
["Parameter Store","Store configuration and secrets.","App config values."],
["Automation and Run Command","Runbooks and fleet commands.","Restart services fleet-wide."],
["Incident Manager","Respond to incidents. Closed to new customers since Nov 2025; AWS recommends OpsCenter plus partner paging tools.","Existing users: on-call escalation."]
]],
["AWS AppConfig","appconfig/","Feature flags and dynamic configuration.",[
["Feature flags","Turn features on safely.","Gradual feature rollout."],
["Validators and rollback","Safe config deploys.","Roll back bad config."]
]],
["AWS Health","health/","Visibility into AWS events affecting your resources.",[
["Personalized events","Issues and maintenance for your account.","Know about EC2 retirement."]
]],
["AWS Trusted Advisor","aws-support/","Best-practice checks for cost, security, performance and limits.",[
["Checks","Find idle resources and risks.","Find unused EBS volumes."]
]],
["AWS Compute Optimizer","compute-optimizer/","Rightsizing recommendations.",[
["Rightsizing","EC2, Lambda, EBS, ECS recommendations.","Downsize over-provisioned instances."]
]],
["AWS Billing and Cost Management","account-billing/","Bills, budgets, Cost Explorer and cost optimization.",[
["Cost Explorer","Analyze spend.","Cost by service."],
["Budgets","Alerts on spend.","Alert at 80% of budget."],
["Cost and Usage Reports (Data Exports)","Detailed billing data.","FinOps dashboards."],
["Cost Optimization Hub","Savings recommendations.","Find biggest savings."]
]],
["Savings Plans","savingsplans/","Discounts for 1- or 3-year compute usage commitments.",[
["Compute Savings Plans","Flexible across EC2, Fargate, Lambda.","Save on steady compute."]
]],
["AWS Pricing Calculator","pricing-calculator/","Estimate AWS costs.",[
["Estimates","Model architectures and costs.","Price a new project."]
]],
["Service Quotas","servicequotas/","View and manage service limits.",[
["Quota requests","Request increases.","Raise vCPU limits."]
]],
["AWS Resource Explorer and Resource Groups","ARG/","Search, group and tag resources across accounts.",[
["Resource search","Find resources anywhere.","Find all untagged instances."],
["Tag Editor","Bulk tagging.","Add cost-center tags."]
]],
["AWS Service Catalog","servicecatalog/","Approved IaC products for self-service.",[
["Portfolios","Curated products.","Approved database stack."]
]],
["AWS License Manager","license-manager/","Track software licenses.",[
["License rules","Enforce license limits.","Oracle and Windows licensing."]
]],
["AWS Launch Wizard","launchwizard/","Guided deployment of SAP, SQL Server and other apps.",[
["Guided deployments","Best-practice app setups.","Deploy SAP HANA."]
]],
["AWS Resilience Hub","resilience-hub/","Assess and improve app resilience.",[
["Resilience assessments","Check RTO/RPO targets.","Validate DR plans."]
]],
["AWS Well-Architected Tool","wellarchitected/","Review workloads against AWS best practices.",[
["Workload reviews","Six pillars assessment.","Architecture review."]
]],
["Amazon Managed Service for Prometheus","prometheus/","Managed Prometheus-compatible monitoring.",[
["Prometheus metrics","Scale container metrics.","EKS monitoring."]
]],
["Amazon Managed Grafana","grafana/","Managed Grafana dashboards.",[
["Dashboards","Visualize metrics and logs.","Ops dashboards."]
]],
["AWS DevOps Agent","devopsagent/","AI agent that investigates incidents and suggests fixes.",[
["Incident investigation","Correlates metrics, logs and changes.","Find root cause of an outage."]
]],
["AWS User Notifications","notifications/","Central notifications for AWS events.",[
["Notification configs","Email, chat and mobile alerts.","Alert on Health events."]
]],
["AWS Marketplace","marketplace/","Buy and deploy third-party software.",[
["Listings","SaaS, AMIs, containers, data.","Buy a security tool."],
["Private offers","Negotiated pricing.","Custom vendor contracts."]
]]
]});
