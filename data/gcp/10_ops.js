C({id:"observability",name:"Observability & Monitoring",color:"#f97316",products:[
["Google Cloud Observability","stackdriver/docs/observability","Integrated suite for logs, metrics, traces and errors.",[
["Unified suite","Logging, Monitoring, Trace and Error Reporting together.","One place to troubleshoot."],
["Application Monitoring","App-centric dashboards using App Hub.","Monitor the checkout app."],
["Gemini Cloud Assist investigations","AI root-cause analysis.","Find why latency jumped."]
]],
["Cloud Logging","logging/docs","Store, search, analyze and alert on log data at scale.",[
["Logs Explorer","Search and filter logs.","Find errors for one request ID."],
["Log Analytics","Query logs with SQL.","Count errors by service per hour."],
["Log sinks","Route logs to BigQuery, Storage or Pub/Sub.","Archive audit logs for 7 years."],
["Log-based metrics and alerts","Turn log patterns into metrics.","Alert on payment failures."]
]],
["Cloud Monitoring","monitoring/docs","Metrics, dashboards, uptime checks and alerting.",[
["Metrics and dashboards","Built-in and custom metrics.","CPU and latency dashboards."],
["Alerting policies","Notify via email, SMS, Slack and PagerDuty.","Page on-call on high error rate."],
["Uptime checks","Probe endpoints from around the world.","Alert when the website is down."],
["SLO monitoring","Track service level objectives.","Measure 99.9% availability."],
["Managed Prometheus","Fully managed Prometheus.","Prometheus metrics without running Prometheus."]
]],
["Cloud Trace","trace/docs","Distributed tracing to find latency bottlenecks.",[
["Request traces","See time spent in each service.","Find the slow microservice."],
["OpenTelemetry support","Standard instrumentation.","Vendor-neutral tracing."],
["Latency reports","Automatic latency analysis.","Spot regressions after a release."]
]],
["Error Reporting","error-reporting/docs","Aggregates and alerts on application errors.",[
["Error grouping","Groups similar crashes.","See top exceptions."],
["Notifications","Alerts on new errors.","Know when a new bug appears."],
["Stack traces","Links to code and logs.","Jump to the failing line."]
]],
["Cloud Profiler","profiler/docs","Continuous, low-overhead CPU and memory profiling in production.",[
["Continuous profiling","Always-on profiling with low overhead.","Find hot functions in production."],
["Flame graphs","Visualize where resources go.","Reduce CPU costs."],
["Compare profiles","Compare versions or time ranges.","See if a release made code slower."]
]]
]});
C({id:"management",name:"Management, Cost & Tools",color:"#64748b",products:[
["Cloud Billing","billing/docs","Manage billing accounts, budgets, reports and exports.",[
["Budgets and alerts","Alerts when spend crosses thresholds.","Email at 80% of monthly budget."],
["Cost reports","Visual spend breakdowns.","See cost by project and service."],
["BigQuery billing export","Detailed billing data in BigQuery.","Build a FinOps dashboard."],
["Committed use discounts","Discounts for commitments.","Save on steady usage."],
["FinOps hub","Savings recommendations in one view.","Track optimization progress."]
]],
["App Optimize API","app-optimize","Analyze cloud spend and find optimization opportunities per application (Preview).",[
["Cost and usage analysis","Programmatic cost analysis per app.","Cost of each application."],
["Optimization opportunities","Finds efficiency improvements.","Spot oversized resources."],
["BigQuery exports","Automate data export.","Custom FinOps reports."]
]],
["Free cloud features and trial","free/docs/free-cloud-features","Free tier usage limits and the free trial credit for new customers.",[
["Free trial credit","Credit for new customers to explore.","Learn Google Cloud at no cost."],
["Always Free tier","Monthly free usage of many services.","Run a small VM free."]
]],
["Cloud Quotas","docs/quotas","View and manage quotas for Google Cloud services.",[
["Quota visibility","See limits and usage.","Check GPU quota."],
["Quota increase requests","Request higher limits.","Raise CPU quota before a launch."],
["Quota adjuster","Automatic quota adjustments.","Avoid hitting limits."]
]],
["Carbon Footprint","carbon-footprint/docs/view-carbon-data","Measure the carbon emissions of your Google Cloud usage.",[
["Emissions reports","Emissions by project, region and service.","Sustainability reporting."],
["BigQuery export","Analyze emissions data.","Track reduction goals."]
]],
["Cloud Hub","hub/docs","Centralized data and insights for your Google Cloud applications and resources.",[
["Central insights","Health, issues and trends in one view.","See problems across apps."],
["Actionable recommendations","Act on patterns and trends.","Fix issues from one place."]
]],
["Recommender","recommender/docs","Automatic recommendations to optimize cost, security and performance.",[
["Cost recommendations","Idle and oversized resources.","Delete idle disks."],
["Security recommendations","Excess IAM permissions.","Remove unused roles."],
["Recommender API","Automate acting on recommendations.","Auto-apply rightsizing."]
]],
["Cloud API Registry","api-registry/docs","Find, govern and monitor APIs and MCP servers/tools for AI agents (Preview).",[
["Discovery","Find Google and internal APIs via API hub.","Find an API for an agent."],
["Governance","Control which APIs and MCP tools are available.","Approve tools for agents."],
["Monitoring","Track API and tool usage.","See which agents call which tools."]
]],
["Cloud Marketplace","marketplace/docs","Discover and deploy partner software and SaaS on Google Cloud.",[
["Partner solutions","Thousands of apps, datasets and SaaS.","Deploy a partner firewall."],
["Integrated billing","Pay through your Google Cloud bill.","Draw down committed spend."],
["Private offers","Negotiated pricing.","Custom vendor deals."]
]],
["Service Catalog","service-catalog/docs","Curate approved solutions for internal teams.",[
["Approved solutions","Share vetted templates.","Self-service approved stacks."],
["Governance","Control who sees which solutions.","Team-specific catalogs."]
]],
["Service Usage","service-usage/docs","Enable, disable and inspect APIs and services in projects.",[
["Enable/disable APIs","Control which APIs are on.","Turn on the BigQuery API."],
["Usage visibility","See enabled services.","Audit enabled APIs."]
]],
["Config Connector","config-connector/docs","Manage Google Cloud resources as Kubernetes objects.",[
["Kubernetes-style resources","Define buckets and databases in YAML.","GitOps for cloud resources."],
["Reconciliation","Continuously keeps resources as declared.","Fix drift automatically."]
]],
["Google Cloud CLI","sdk/gcloud","Command-line tools (gcloud, gsutil, bq) for Google Cloud.",[
["gcloud commands","Manage nearly every service.","Create a VM from the terminal."],
["Scripting","Automate tasks in scripts.","Nightly cleanup scripts."],
["Components","bq, kubectl and emulators.","Run the Pub/Sub emulator locally."]
]],
["Cloud Client Libraries & APIs","apis/docs/overview","Libraries for Python, Java, Go, Node.js, .NET, C++, PHP, Ruby, Rust and the REST/gRPC APIs.",[
["Idiomatic libraries","Native libraries in many languages.","Read BigQuery from Python."],
["REST and gRPC APIs","Direct API access.","Call services from any language."],
["Framework integrations","Spring, Prometheus and more.","Spring Boot on Google Cloud."]
]],
["Infrastructure Manager","infrastructure-manager/docs","Managed service to deploy and manage infrastructure using Terraform.",[
["Managed Terraform runs","Google runs Terraform for you.","No self-hosted Terraform runner."],
["State management","Stores state and revisions.","Roll back infrastructure changes."],
["Previews","See changes before applying.","Review a plan before deploy."]
]],
["Terraform on Google Cloud","docs/terraform","Infrastructure as code with Terraform and other IaC tools (Pulumi, Ansible, Crossplane, CDKTF).",[
["Google provider","Terraform resources for Google Cloud.","Define a whole project in code."],
["Blueprints","Opinionated modules.","Secure landing zone in Terraform."],
["Other IaC tools","Pulumi, Ansible, Crossplane support.","Use Python IaC with Pulumi."]
]],
["Cloud Deployment Manager","deployment-manager/docs","Legacy Google-native infrastructure deployment with YAML templates.",[
["YAML templates","Declare resources in YAML/Jinja/Python.","Maintain older deployments."],
["Deprecation path","Migrate to Infrastructure Manager.","Move to Terraform."]
]]
]});
