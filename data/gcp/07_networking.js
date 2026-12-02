C({id:"networking",name:"Networking",color:"#0ea5e9",products:[
["Virtual Private Cloud (VPC)","vpc/docs","Global private network for your Google Cloud resources.",[
["Global VPC","One network spans all regions with regional subnets.","Connect apps in the US and Europe privately."],
["Firewall rules and policies","Control traffic in and out of resources.","Only allow port 443 to web servers."],
["Shared VPC","Central network shared by many projects.","Network team manages one VPC for all teams."],
["VPC Network Peering","Private connectivity between VPCs.","Connect two business units' networks."],
["Private Service Connect","Private endpoints to Google and partner services.","Reach Cloud SQL without public IPs."],
["Private Google Access","Reach Google APIs without external IPs.","Private VMs writing to Cloud Storage."]
]],
["Cloud Number Registry","number-registry","IP address management (IPAM) to view, manage and plan IP address usage.",[
["Registry books and realms","Organize IP address space.","Plan ranges for each business unit."],
["Custom ranges","Define and track your own ranges.","Avoid overlapping subnets."],
["Querying","Look up who uses which addresses.","Find the owner of an IP."]
]],
["Cloud NAT","nat/docs","Managed network address translation for outbound internet access from private resources.",[
["Outbound internet without public IPs","Private VMs and GKE nodes reach the internet.","Download updates from private VMs."],
["Managed and scalable","No NAT VMs to run.","Scale egress automatically."],
["Static IPs","Use fixed outbound IPs.","Allow-list your IP at a partner."]
]],
["Network Service Tiers","network-tiers/docs","Choose Premium (Google backbone) or Standard (public internet) networking.",[
["Premium Tier","Traffic travels on Google's global network.","Lowest latency for global users."],
["Standard Tier","Lower-cost, regional internet routing.","Cost-sensitive regional apps."]
]],
["Network Connectivity Center","network-connectivity/docs/network-connectivity-center","Hub-and-spoke model to connect VPCs, on-premises and other clouds.",[
["Hub and spokes","Central hub connecting many networks.","Connect 30 VPCs simply."],
["Hybrid spokes","Add VPN, Interconnect and router appliances.","Branch offices into one network."],
["Site-to-site transit","Use Google's network between sites.","Connect two data centers via Google."]
]],
["Cloud VPN","network-connectivity/docs/vpn","Encrypted IPsec VPN tunnels between your network and Google Cloud.",[
["HA VPN","99.99% SLA with redundant tunnels.","Reliable hybrid connection."],
["Dynamic routing","BGP routes via Cloud Router.","Routes update automatically."],
["Encrypted over internet","IPsec encryption.","Secure connection without leased lines."]
]],
["Cloud Interconnect","network-connectivity/docs/interconnect","Dedicated, high-bandwidth private connections to Google.",[
["Dedicated Interconnect","Direct physical 10/100 Gbps links.","Move large data volumes on-prem to cloud."],
["Partner Interconnect","Connect through a service provider.","Private link without colocation."],
["Cross-Cloud Interconnect","Private links to other clouds.","Connect GCP to AWS privately."],
["MACsec encryption","Link-layer encryption.","Encrypt dedicated links."]
]],
["Cloud Router","network-connectivity/docs/router","Managed BGP routing for dynamic route exchange.",[
["BGP routing","Exchanges routes with on-prem routers.","Automatic failover routes."],
["Custom route advertisements","Control which routes are shared.","Advertise only certain subnets."]
]],
["Cloud DNS","dns/docs","Scalable, reliable managed DNS service.",[
["Public zones","Host your domains' DNS globally.","Serve DNS for example.com."],
["Private zones","Internal DNS for VPC resources.","Name internal services."],
["DNSSEC","Protects against DNS spoofing.","Secure your domain."],
["Routing policies","Geo-based and failover routing.","Send users to the nearest region."]
]],
["Cloud Load Balancing","load-balancing/docs","Fully distributed, software-defined load balancing for global and regional traffic.",[
["Global external Application Load Balancer","One anycast IP serving users worldwide.","Global website on one IP."],
["Network load balancers","TCP/UDP load balancing.","Game servers or non-HTTP apps."],
["Internal load balancers","Private load balancing inside VPC.","Internal microservices."],
["Autoscaling backends","Works with MIGs, GKE and serverless.","Scale backends with traffic."],
["Advanced traffic management","URL maps, header routing and weighted splits.","Route /api to a different service."]
]],
["Service Extensions","service-extensions/docs","Run custom code in the load balancer data path.",[
["Callouts","Call your own services for custom logic.","Custom authentication at the edge."],
["Plugins","Run Wasm plugins inside the load balancer.","Rewrite headers on the fly."]
]],
["Cloud Domains","domains/docs","Register and manage domain names in Google Cloud.",[
["Domain registration","Buy and renew domains.","Register a domain for a new product."],
["Cloud DNS integration","Automatic DNS setup.","Point a domain at your app quickly."]
]],
["Cloud CDN","cdn/docs","Content delivery network using Google's edge to cache content close to users.",[
["Edge caching","Caches content at Google's global edge.","Fast image delivery worldwide."],
["Signed URLs and cookies","Protect cached content.","Paid video downloads."],
["Cache invalidation","Purge content quickly.","Update a changed asset instantly."]
]],
["Media CDN","media-cdn/docs","Large-scale CDN built for streaming video and big downloads.",[
["Streaming optimization","Built on YouTube's infrastructure.","Stream a live sports event."],
["Origin shielding","Protects origins from load.","Reduce origin costs."],
["Edge extensions","Custom logic at the edge.","Token authentication at the edge."]
]],
["Cloud NGFW","firewall/docs","Distributed, cloud-native next-generation firewall.",[
["Hierarchical policies","Org- and folder-level firewall rules.","Block risky ports company-wide."],
["Intrusion prevention","Threat inspection (Enterprise tier).","Block known exploits."],
["FQDN and geo objects","Rules based on domain names and countries.","Block traffic from specific countries."],
["TLS inspection","Decrypt traffic for inspection.","Find threats in encrypted traffic."]
],"Cloud Next Generation Firewall"],
["Secure Access Connect","secure-access-connect/docs","Connects security service edge (SSE) products to NCC Gateway for security processing and secure egress.",[
["SSE integration","Plug partner SSE services into Google's network.","Route traffic through your SSE vendor."],
["Secure internet egress","Inspected outbound traffic.","Safe browsing for workloads."],
["Realms and attachments","Organize connections.","Separate egress per region."]
]],
["Network Security Integration","network-security-integration/docs","Insert third-party network security appliances into traffic paths.",[
["Out-of-band mirroring","Copy traffic to security tools.","Feed traffic to an IDS vendor."],
["In-band inspection","Steer traffic through partner firewalls.","Use your preferred firewall vendor."]
]],
["Secure Web Proxy","secure-web-proxy/docs","Managed proxy to secure and control outbound web traffic.",[
["Egress policies","Allow or block destinations.","Only allow approved SaaS sites."],
["TLS inspection","Inspect encrypted web traffic.","Detect data exfiltration."]
]],
["VPC Service Controls","vpc-service-controls/docs","Security perimeters around Google Cloud services to prevent data exfiltration.",[
["Service perimeters","Restrict which projects can access services.","Prevent copying data to outside projects."],
["Access levels","Allow access based on context.","Allow only corporate IPs."],
["Dry-run mode","Test perimeters before enforcing.","Avoid breaking apps."]
]],
["Google Cloud Armor","armor/docs","DDoS protection and web application firewall (WAF).",[
["DDoS protection","Absorbs large-scale attacks at Google's edge.","Survive a volumetric attack."],
["WAF rules","Preconfigured OWASP Top 10 rules.","Block SQL injection."],
["Rate limiting","Throttle abusive clients.","Stop credential stuffing."],
["Adaptive Protection","ML detects and suggests rules for attacks.","Catch new layer-7 attacks."],
["Bot management","Integrates with Fraud Defense.","Block scraping bots."]
]],
["Cloud IDS","intrusion-detection-system/docs","Managed intrusion detection for network threats.",[
["Threat detection","Detects malware, spyware and exploits.","Find compromised VMs."],
["Palo Alto Networks technology","Industry-leading threat signatures.","Up-to-date detections."]
]],
["Network Intelligence Center","network-intelligence-center/docs","Network monitoring, verification and optimization tools.",[
["Connectivity Tests","Diagnose reachability between endpoints.","Why can't VM A reach VM B?"],
["Network Topology","Visual map of your network.","See traffic flows between regions."],
["Performance Dashboard","Latency and packet loss views.","Check if Google's network has issues."],
["Firewall Insights","Find unused or shadowed rules.","Clean up firewall rules."]
]],
["VPC Flow Logs","vpc/docs/flow-logs","Records samples of network flows to and from VMs.",[
["Flow logging","Logs source, destination, bytes and more.","Investigate suspicious traffic."],
["Analysis","Send to Logging or BigQuery.","Analyze traffic costs."]
]],
["Cloud Service Mesh","service-mesh/docs","Managed Istio-based service mesh for microservices.",[
["Traffic management","Retries, timeouts and canary routing.","Gradual rollouts between services."],
["mTLS security","Encrypted, authenticated service-to-service traffic.","Zero-trust microservices."],
["Observability","Service-level metrics and dashboards.","See latency between services."]
]],
["Data Transfer Essentials","data-transfer-essentials/docs","Cost-effective data movement between services of multicloud applications, meeting regulatory needs.",[
["Multicloud data transfer","Move data between services across clouds.","App split across GCP and another cloud."],
["Regulatory alignment","Built to meet data transfer regulations.","EU Data Act compliance."]
]]
]});
