C({id:"devops",name:"Developer Tools & DevOps",color:"#a855f7",products:[
["Azure DevOps","https://learn.microsoft.com/en-us/azure/devops/","Suite for planning, code, CI/CD, testing and packages.",[
["Azure Boards","Agile planning and work tracking.","Sprint planning."],
["Azure Repos","Git repositories.","Private code hosting."],
["Azure Pipelines","CI/CD for any language and cloud.","Build and deploy apps."],
["Azure Test Plans","Manual and exploratory testing.","Release testing."],
["Azure Artifacts","Package feeds.","Private NuGet/npm."]
]],
["GitHub (Enterprise, Copilot, Advanced Security)","https://docs.github.com/","Developer platform with AI coding and security, from Microsoft.",[
["GitHub Copilot","AI pair programmer and coding agent.","Generate code and PRs."],
["GitHub Actions","CI/CD workflows.","Deploy to Azure."],
["Advanced Security","Code scanning and secret detection.","Find vulnerabilities."]
]],
["Azure Deployment Environments","deployment-environments/","Self-service app infrastructure from templates.",[
["Environment templates","Approved IaC templates.","Spin up test environments."]
]],
["Azure DevTest Labs","devtest-labs/","Manage dev/test VMs with cost controls.",[
["Lab policies","Auto-shutdown and quotas.","Training labs."]
]],
["Azure App Testing","app-testing/","Load and end-to-end testing at scale, including Playwright testing.",[
["Load testing","High-scale load tests.","Test before launch."],
["Playwright testing","Run browser tests in parallel.","Faster UI test suites."]
],"includes Azure Load Testing and Microsoft Playwright Testing"],
["Artifact Signing","trusted-signing/","Managed code signing service.",[
["Code signing","Sign apps and binaries.","Sign Windows apps."]
],"formerly Trusted Signing"],
["Azure SDKs and CLI","https://learn.microsoft.com/en-us/cli/azure/","Azure CLI, PowerShell and SDKs for many languages.",[
["Azure CLI","Manage Azure from a terminal.","Script deployments."],
["SDKs","Python, .NET, Java, JavaScript, Go.","Call Azure from code."]
]],
["Azure Cloud Shell","cloud-shell/","Browser-based shell with Azure tools.",[
["Bash and PowerShell","Preauthenticated shell.","Quick commands."]
]],
["Bicep and ARM templates","azure-resource-manager/bicep/","Infrastructure as code for Azure.",[
["Bicep language","Declarative, readable IaC.","Repeatable environments."],
["What-if","Preview changes.","Safe deployments."]
]]
]});
C({id:"management",name:"Management, Monitoring & Cost",color:"#64748b",products:[
["Azure Monitor","azure-monitor/","Collect, analyze and act on metrics, logs and traces.",[
["Metrics and alerts","Alert on conditions.","High CPU alerts."],
["Log Analytics","Query logs with KQL.","Investigate errors."],
["Application Insights","APM for apps.","Track request latency."],
["Workbooks","Interactive reports.","Ops dashboards."]
]],
["Azure Managed Grafana","managed-grafana/","Managed Grafana dashboards.",[
["Dashboards","Visualize Azure Monitor and Prometheus.","Kubernetes dashboards."]
]],
["Azure Resource Manager","azure-resource-manager/","Deployment and management layer for Azure resources.",[
["Resource groups and tags","Organize resources.","Group by app."],
["Management groups","Hierarchy across subscriptions.","Org structure."],
["Locks","Prevent deletion.","Protect production."]
]],
["Azure Policy","governance/policy/","Enforce rules and compliance on resources.",[
["Policy definitions and initiatives","Allowed regions, required tags.","Block public IPs."],
["Remediation","Fix non-compliant resources.","Enable encryption."]
]],
["Microsoft Cost Management","cost-management-billing/","Analyze, budget and optimize cloud costs.",[
["Cost analysis","Spend by service and tag.","Cost by team."],
["Budgets and alerts","Spending alerts.","Alert at 80%."],
["Exports and FinOps","Cost data exports.","FinOps dashboards."]
]],
["Azure Advisor","advisor/","Personalized best-practice recommendations.",[
["Recommendations","Cost, security, reliability, performance.","Resize idle VMs."]
]],
["Azure Copilot","copilot/","AI assistant for managing Azure.",[
["Natural language operations","Ask questions and get guidance.","'Why did my costs rise?'"]
]],
["Azure Automation","automation/","Runbooks and configuration automation.",[
["Runbooks","PowerShell/Python automation.","Start/stop VMs nightly."]
]],
["Azure Update Manager","update-manager/","Manage OS updates across Azure and hybrid machines.",[
["Patch scheduling","Maintenance windows.","Monthly patching."]
],"formerly Update management center"],
["Azure Automanage","automanage/","Automated best-practice VM management.",[
["Best-practice profiles","Auto-configure backup, monitoring, security.","Hands-off VM ops."]
]],
["Azure Lighthouse","lighthouse/","Manage resources across tenants.",[
["Cross-tenant management","Service providers manage customers.","MSP operations."]
]],
["Azure Managed Applications","azure-resource-manager/managed-applications/","Offer turnkey managed apps to customers.",[
["Packaged solutions","Publisher-managed apps.","ISV offerings."]
]],
["Azure Chaos Studio","chaos-studio/","Chaos engineering experiments.",[
["Fault injection","CPU pressure, shutdowns, network faults.","Test resilience."]
]],
["Azure Infrastructure Resiliency Manager","https://learn.microsoft.com/en-us/azure/","Assess and improve infrastructure resiliency.",[
["Resiliency assessments","Find single points of failure.","Improve availability."]
]],
["Azure Resource Mover","resource-mover/","Move resources across regions.",[
["Region moves","Move VMs, SQL and more.","Relocate to a new region."]
]]
]});
C({id:"hybrid",name:"Hybrid, Edge & IoT",color:"#f97316",products:[
["Azure Arc","azure-arc/","Manage servers, Kubernetes and data services anywhere from Azure.",[
["Arc-enabled servers","Manage on-prem and multicloud servers.","Patch servers in AWS."],
["Arc-enabled Kubernetes","GitOps and policy anywhere.","Manage EKS from Azure."],
["Arc-enabled data services","Run Azure SQL anywhere.","SQL on-premises."]
]],
["Azure Local","azure-local/","Hyperconverged infrastructure to run Azure services on-premises.",[
["On-prem VMs and AKS","Azure-managed local infrastructure.","Factory edge workloads."]
],"formerly Azure Stack HCI"],
["Azure Stack Hub","azure-stack/operator/","Integrated systems running Azure services in your data center.",[
["Disconnected scenarios","Run Azure services offline.","Remote or regulated sites."]
]],
["Azure Stack Edge","databox-online/","Edge appliances with compute and AI acceleration.",[
["Edge compute","Run containers and VMs at the edge.","Retail video analytics."]
]],
["Azure IoT Hub","iot-hub/","Connect and manage IoT devices.",[
["Device messaging","Bidirectional communication.","Telemetry and commands."],
["Device twins","Device state.","Remote configuration."]
]],
["Azure IoT Operations","iot-operations/","Edge data platform for industrial IoT on Arc-enabled Kubernetes.",[
["MQTT broker and data flows","Process data at the edge.","Factory telemetry."]
]],
["Azure IoT Edge","iot-edge/","Run cloud workloads on IoT devices.",[
["Edge modules","Containers on devices.","Local ML inference."]
]],
["Azure IoT Central","iot-central/","Managed IoT application platform.",[
["IoT app templates","Dashboards and rules.","Connected products."]
]],
["Azure Digital Twins","digital-twins/","Model real-world environments.",[
["Twin graphs","Model buildings, factories.","Smart building."]
]],
["Azure Operator Nexus","operator-nexus/","Hybrid cloud platform for telecom network functions.",[
["Carrier-grade platform","Run 5G network functions.","Telecom core."]
]]
]});
C({id:"migration",name:"Migration",color:"#14b8a6",products:[
["Azure Migrate","migrate/","Discover, assess and migrate to Azure.",[
["Discovery and assessment","Inventory and readiness.","Plan a data center exit."],
["Server migration","Replicate and migrate VMs.","Lift and shift."],
["Business case","Cost and savings estimates.","Migration ROI."]
]]
]});
