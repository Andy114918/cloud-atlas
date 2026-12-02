C({id:"networking",name:"Networking",color:"#0ea5e9",products:[
["Azure Virtual Network","virtual-network/","Private networks in Azure.",[
["Subnets and NSGs","Segment and filter traffic.","Private database subnet."],
["VNet peering","Connect virtual networks.","Hub-and-spoke."],
["Service endpoints","Private access to Azure services.","Storage without internet."]
]],
["Azure Virtual Network Manager","virtual-network-manager/","Centrally manage virtual networks at scale.",[
["Connectivity and security admin rules","Org-wide rules.","Mesh connectivity."]
]],
["Azure Load Balancer","load-balancer/","Layer 4 load balancing.",[
["Public and internal","TCP/UDP balancing.","VM backends."],
["Cross-region","Global layer 4.","Multi-region apps."]
]],
["Azure Application Gateway","application-gateway/","Layer 7 load balancer with WAF.",[
["URL and host routing","Route by path.","Microservices routing."],
["Application Gateway for Containers","Ingress for AKS.","Kubernetes ingress."]
]],
["Azure Front Door","frontdoor/","Global CDN, load balancing and WAF at the edge.",[
["Global routing","Fastest backend for users.","Global website."],
["Caching","Edge caching.","Static assets."],
["WAF and bot protection","Secure at the edge.","Block attacks."]
]],
["Azure Content Delivery Network","cdn/","Content caching at the edge (many profiles migrating to Front Door).",[
["Edge caching","Deliver content quickly.","Images and videos."]
]],
["Azure DNS","dns/","DNS hosting and private DNS.",[
["Public and private zones","Name resolution.","Domain DNS."],
["DNS Private Resolver","Hybrid DNS.","Resolve on-prem names."]
]],
["Azure Traffic Manager","traffic-manager/","DNS-based global traffic routing.",[
["Routing methods","Priority, weighted, performance, geographic.","Failover between regions."]
]],
["Azure ExpressRoute","expressroute/","Private dedicated connections to Azure.",[
["Private connectivity","Up to 100 Gbps.","Hybrid data center links."],
["Global Reach","Connect sites via Microsoft backbone.","Branch connectivity."]
]],
["Azure VPN Gateway","vpn-gateway/","Encrypted site-to-site and point-to-site VPN.",[
["Site-to-site","Office to Azure.","Hybrid network."],
["Point-to-site","Remote users.","Developer access."]
]],
["Azure Virtual WAN","virtual-wan/","Unified networking, security and routing hub.",[
["Managed hubs","Branches, VPN, ExpressRoute together.","Global network backbone."]
]],
["Azure Route Server","route-server/","BGP routing with network virtual appliances.",[
["Dynamic routing","Exchange routes with NVAs.","Third-party firewalls."]
]],
["Azure NAT Gateway","nat-gateway/","Outbound internet for private resources.",[
["Static outbound IPs","Scalable SNAT.","Allow-listed egress."]
]],
["Azure Private Link","private-link/","Private endpoints for Azure and partner services.",[
["Private endpoints","Services on private IPs.","Private SQL Database."]
]],
["Azure Bastion","bastion/","Secure RDP/SSH to VMs via the browser.",[
["No public IPs","Access VMs safely.","Admin access."]
]],
["Azure Firewall","firewall/","Managed cloud firewall.",[
["Stateful filtering and IDPS","Premium threat protection.","Inspect egress."],
["FQDN filtering","Allow domains.","Restrict outbound."]
]],
["Azure Firewall Manager","firewall-manager/","Central firewall policy management.",[
["Central policies","Many firewalls, one policy.","Org-wide rules."]
]],
["Azure Web Application Firewall","web-application-firewall/","WAF for Front Door and Application Gateway.",[
["Managed rule sets","OWASP protection.","Block SQL injection."],
["Bot protection","Detect bad bots.","Stop scraping."]
]],
["Azure DDoS Protection","ddos-protection/","DDoS mitigation for Azure resources.",[
["Adaptive tuning","Traffic profiling.","Protect public apps."]
]],
["Azure Network Watcher","network-watcher/","Network monitoring and diagnostics.",[
["Connection troubleshoot","Find connectivity issues.","Why can't VM A reach B?"],
["Flow logs","Traffic records.","Security analysis."]
]],
["Azure Multicloud Interconnect","https://learn.microsoft.com/en-us/azure/","Private connectivity between Azure and other clouds (preview).",[
["Cross-cloud links","Managed private links to other clouds.","Connect Azure and AWS."]
]]
]});
C({id:"security",name:"Security & Identity",color:"#dc2626",products:[
["Microsoft Entra ID","https://learn.microsoft.com/en-us/entra/identity/","Cloud identity and access management.",[
["Single sign-on","SSO to thousands of apps.","One login for SaaS."],
["Conditional Access","Policies based on risk, device, location.","Require MFA off-network."],
["Privileged Identity Management","Just-in-time admin access.","Temporary admin rights."],
["Managed identities","Identities for Azure resources.","Apps without secrets."]
],"formerly Azure Active Directory"],
["Microsoft Entra External ID","https://learn.microsoft.com/en-us/entra/external-id/","Customer and partner identity for apps.",[
["Customer sign-up and sign-in","Branded login.","Consumer app accounts."],
["B2B collaboration","Guest access.","Partner access to apps."]
],"successor to Azure AD B2C"],
["Microsoft Entra Domain Services","https://learn.microsoft.com/en-us/entra/identity/domain-services/","Managed domain services (LDAP, Kerberos, group policy).",[
["Managed domain","Domain join without DCs.","Legacy Windows apps."]
]],
["Microsoft Entra Verified ID","https://learn.microsoft.com/en-us/entra/verified-id/","Issue and verify decentralized credentials.",[
["Verifiable credentials","Prove facts without sharing data.","Employee verification."]
]],
["Azure role-based access control","role-based-access-control/","Fine-grained access to Azure resources.",[
["Built-in and custom roles","Assign at scope.","Read-only for auditors."]
]],
["Azure Key Vault","key-vault/","Secrets, keys and certificates management.",[
["Secrets and keys","Store and control access.","Database passwords."],
["Managed HSM","FIPS-validated HSM pools.","Regulated key custody."],
["Certificate management","Auto-renew TLS certs.","Hands-off TLS."]
]],
["Azure Cloud HSM","cloud-hsm/","Single-tenant hardware security modules.",[
["Dedicated HSMs","Full customer control.","Lift HSM workloads."]
]],
["Microsoft Defender for Cloud","defender-for-cloud/","Cloud security posture management and workload protection across clouds.",[
["Secure score and recommendations","Find misconfigurations.","Fix public storage."],
["Workload protection","Servers, containers, databases, storage.","Detect malware on VMs."],
["Multicloud","Protect AWS and GCP too.","One security view."]
]],
["Microsoft Sentinel","sentinel/","Cloud-native SIEM and SOAR.",[
["Data connectors","Ingest security data from many sources.","Centralize logs."],
["Analytics rules","Detect threats.","Impossible travel alerts."],
["Playbooks","Automated response with Logic Apps.","Disable compromised users."]
]],
["Microsoft Security Copilot","https://learn.microsoft.com/en-us/copilot/security/","Generative AI for security operations.",[
["Incident summaries","Explain and triage incidents.","Faster investigations."]
]],
["Defender External Attack Surface Management","external-attack-surface-management/","Discover your internet-facing assets.",[
["Attack surface discovery","Find unknown exposed assets.","Shadow IT."]
]],
["Azure confidential computing","confidential-computing/","Protect data in use with hardware-based trusted execution.",[
["Confidential VMs and containers","Encrypted memory.","Regulated data processing."]
]],
["Microsoft Azure Attestation","attestation/","Verify trustworthiness of platforms and enclaves.",[
["Remote attestation","Validate TEEs.","Confidential workloads."]
]],
["Azure Information Protection","https://learn.microsoft.com/en-us/purview/","Classify and protect documents (now part of Microsoft Purview).",[
["Sensitivity labels","Label and encrypt files.","Confidential documents."]
]],
["Azure Enclave","https://learn.microsoft.com/en-us/azure/","Secure, isolated environments for sensitive workloads.",[
["Isolated environments","Segmented landing zones.","Regulated workloads."]
]]
]});
