C({id:"hybrid",name:"Hybrid & Multicloud",color:"#14b8a6",products:[
["Google Distributed Cloud connected","distributed-cloud/connected/latest/docs","Google-managed hardware and software at your edge or data center, connected to Google Cloud.",[
["Managed edge hardware","Google delivers and manages racks and servers.","Run apps in retail stores."],
["Local Kubernetes","GKE-based clusters on-premises.","Low-latency factory apps."],
["Gemini on GDC connected","Run Gemini models locally.","AI on data that can't leave the site."]
]],
["Google Distributed Cloud air-gapped","distributed-cloud/hosted/docs/latest/gdcag","Fully disconnected cloud for highly regulated and sovereign workloads.",[
["No internet connection","Operates completely air-gapped.","Defense and intelligence workloads."],
["Cloud services on-prem","Compute, storage, databases and AI.","Sovereign cloud services."],
["Appliance and sandbox","Portable appliance and a sandbox to try it.","Tactical edge deployments."]
]],
["GDC software only (bare metal & VMware)","kubernetes-engine/distributed-cloud/bare-metal/docs","Run GKE-based Kubernetes on your own servers or VMware.",[
["Bare metal clusters","Kubernetes directly on your servers.","Edge Kubernetes without VMware."],
["VMware clusters","Kubernetes on vSphere.","Modernize on existing VMware."],
["Fleet management","Manage alongside cloud clusters.","One policy for all clusters."]
],"formerly Anthos clusters"],
["GKE Multi-Cloud","kubernetes-engine/multi-cloud/docs","Run and manage GKE clusters on AWS and Azure, or attach any conformant cluster.",[
["GKE on AWS and Azure","Google-managed Kubernetes in other clouds.","Same platform on every cloud."],
["Attached clusters","Manage EKS, AKS and other clusters.","Central view of all K8s clusters."]
]],
["Cloud Location Finder","location-finder/docs","Find and filter cloud regions and zones across Google, AWS, Azure and Oracle.",[
["Multicloud locations","Lists locations across providers.","Pick regions for a multicloud app."],
["Proximity and geography filters","Find locations close to users.","Lowest latency regions."],
["Carbon data","Consider sustainability.","Choose low-carbon regions."]
]],
["Knative serving","kubernetes-engine/enterprise/knative-serving/docs","Serverless workloads on your own Kubernetes clusters.",[
["Scale to zero","Serverless behavior on Kubernetes.","Cut idle costs on GKE."],
["Revisions and traffic","Revision-based rollouts.","Canary deployments."]
]],
["Config Sync","kubernetes-engine/config-sync/docs","GitOps: sync cluster configuration from Git.",[
["GitOps","Clusters follow Git automatically.","Consistent config on 100 clusters."],
["Drift correction","Reverts manual changes.","Prevent config drift."]
]],
["Policy Controller","kubernetes-engine/policy-controller/docs","Enforce policies on Kubernetes clusters with OPA Gatekeeper.",[
["Policy bundles","Prebuilt CIS and security policies.","Enforce pod security."],
["Audit mode","Report violations without blocking.","Find non-compliant resources."]
]],
["Config Controller","kubernetes-engine/config-controller/docs","Hosted service combining Config Connector, Config Sync and Policy Controller.",[
["Managed control plane","Hosted declarative management.","Platform team manages resources via GitOps."],
["Guardrails","Policies on cloud resources.","Block non-compliant resources."]
]],
["Service Directory","service-directory/docs","Managed registry to publish and discover services.",[
["Service registry","One place for service endpoints.","Find endpoints across environments."],
["DNS integration","Resolve services via DNS.","Hybrid service discovery."]
]]
]});
C({id:"migration",name:"Migration",color:"#a855f7",products:[
["Migration Center","migration-center/docs","Assess, plan and track migrations to Google Cloud.",[
["Discovery","Inventory on-prem and other-cloud assets.","Scan a data center."],
["TCO reports","Estimate costs on Google Cloud.","Build a migration business case."],
["Migration planning","Group assets into waves.","Plan a phased migration."]
]],
["Migrate to Virtual Machines","migrate/virtual-machines/docs/5.0","Move VMs from VMware, AWS and Azure into Compute Engine.",[
["Continuous replication","Replicates disks before cutover.","Minimal-downtime migration."],
["Test clones","Test migrated VMs safely.","Validate before cutover."],
["Bulk migration","Migrate many VMs in waves.","Move 500 VMs."]
]],
["Migrate to Containers","migrate/containers/docs","Convert VM-based workloads into containers for GKE or Cloud Run.",[
["Workload analysis","Assess fit for containers.","Find containerizable apps."],
["Artifact generation","Creates Dockerfiles and manifests.","Containerize a Tomcat app."]
]],
["Modernization Hub","modernize/hub","Tools and guidance to modernize applications on Google Cloud.",[
["Modernization assessment","Find modernization opportunities.","Plan monolith to microservices."],
["Gemini-assisted modernization","AI help converting code.","Upgrade old Java versions."]
]],
["Mainframe Assessment Tool","mainframe-assessment-tool/docs","Analyzes mainframe applications to plan modernization.",[
["Code analysis","Understands COBOL and dependencies.","Map a mainframe app."],
["AI explanations","Gemini summarizes legacy code.","Explain decades-old COBOL."]
]],
["Mainframe Connector","mainframe-connector/docs","Move mainframe data to BigQuery and Cloud Storage.",[
["Data transfer","Copy mainframe datasets to the cloud.","Analyze mainframe data in BigQuery."],
["Format conversion","Converts EBCDIC/COBOL formats.","Readable data from copybooks."]
]],
["Dual Run","mainframe-dual-run/docs","Run mainframe and Google Cloud apps in parallel to validate migration.",[
["Parallel execution","Same transactions on both systems.","Prove the new system matches."],
["Result comparison","Compares outputs automatically.","Safe cutover."]
]]
]});
C({id:"industry",name:"Industry Solutions",color:"#84cc16",products:[
["Anti Money Laundering AI","financial-services/anti-money-laundering/docs","AI that detects money-laundering risk for banks.",[
["Risk scoring","Scores customers for AML risk.","Prioritize investigations."],
["Explainability","Explains why risk was flagged.","Support regulator reviews."]
]],
["Cloud Healthcare API","healthcare-api/docs","Store and exchange healthcare data in FHIR, HL7v2 and DICOM.",[
["FHIR store","Standard clinical data store.","Build a patient records app."],
["HL7v2 and DICOM","Messaging and medical imaging.","Store radiology images."],
["De-identification","Remove PHI from data.","Research on de-identified data."],
["BigQuery streaming","Analytics on clinical data.","Population health analytics."]
]],
["AI Commerce Search","retail/docs","Google-quality product search, browse and recommendations for retailers.",[
["Product search","Semantic search for catalogs.","Better on-site search."],
["Recommendations","Personalized product suggestions.","'You might also like'."],
["Browse ranking","Optimized category pages.","Increase conversion on category pages."]
],"formerly Vertex AI Search for commerce"],
["Vision API Product Search","vision/product-search/docs","Find visually similar products from an image.",[
["Visual search","Match photos to catalog items.","Snap a photo to find a product."],
["Product sets","Manage indexed catalogs.","Index a furniture catalog."]
]],
["Cloud Talent Solution","talent-solution/job-search/docs","AI job search and matching for job boards and employers.",[
["Job search","Understands job titles and skills.","Better results on a career site."],
["Commute search","Search by commute time.","Jobs within 30 minutes."]
]],
["Telecom Subscriber Insights","telecom-subscriber-insights/docs","AI insights on telecom subscriber data.",[
["Subscriber analytics","Find upsell and churn signals.","Target offers to customers."]
]],
["Telecom Network Automation","telecom-network-automation/docs","Automates deployment and management of telecom network functions.",[
["Network function automation","Deploy 5G network functions on Kubernetes.","Automate 5G core deployment."]
]]
]});
