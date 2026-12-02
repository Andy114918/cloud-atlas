C({id:"networking",name:"Networking & Content Delivery",color:"#0ea5e9",products:[
["Amazon VPC","vpc/","Isolated private networks in AWS.",[
["Subnets and route tables","Public and private subnets per AZ.","Private database subnets."],
["Security groups and NACLs","Instance and subnet firewalls.","Allow only app traffic."],
["NAT gateways","Outbound internet for private resources.","Private servers download updates."],
["VPC peering and Transit Gateway","Connect many VPCs and on-premises.","Hub-and-spoke network."],
["PrivateLink endpoints","Private access to AWS and partner services.","Reach S3 without internet."],
["Flow logs","Capture network traffic metadata.","Investigate traffic."]
],"Amazon Virtual Private Cloud"],
["Elastic Load Balancing","elasticloadbalancing/","Distribute traffic across targets.",[
["Application Load Balancer","Layer 7 routing by path and host.","Route /api to a service."],
["Network Load Balancer","Layer 4, ultra-low latency.","TCP game servers."],
["Gateway Load Balancer","Insert virtual appliances.","Third-party firewalls."]
]],
["Amazon CloudFront","cloudfront/","Global content delivery network.",[
["Edge caching","Cache content at 600+ locations.","Fast global website."],
["Functions at the edge","CloudFront Functions and Lambda@Edge.","Rewrite URLs at the edge."],
["Security","WAF, Shield and signed URLs.","Protect paid video."]
]],
["Amazon Route 53","route53/","DNS, domain registration and health checks.",[
["DNS hosting","Public and private zones.","Domain DNS."],
["Routing policies","Latency, geo, weighted, failover.","Route users to nearest region."],
["Domain registration","Buy domains.","Register a product domain."],
["Resolver","Hybrid DNS between VPC and on-premises.","Resolve on-prem names."]
]],
["AWS Global Accelerator","global-accelerator/","Static anycast IPs that route users over the AWS backbone.",[
["Anycast IPs","Two static IPs for global apps.","Fixed IPs for partners."],
["Fast failover","Health-based routing.","Multi-region resilience."]
]],
["AWS Direct Connect","directconnect/","Dedicated private network connections to AWS.",[
["Dedicated and hosted connections","1–100 Gbps links.","Large hybrid transfers."],
["MACsec","Encrypted links.","Secure dedicated links."]
]],
["AWS Interconnect","interconnect/","Private connectivity between AWS and other clouds.",[
["Multicloud links","Managed private links to other providers.","Connect AWS to Google Cloud privately."]
]],
["AWS Virtual Private Network","vpn/","Site-to-Site and Client VPN.",[
["Site-to-Site VPN","IPsec tunnels to on-premises.","Office to VPC."],
["Client VPN","Remote user access.","Employees reach private apps."]
]],
["Amazon VPC Lattice","vpc-lattice/","Connect, secure and monitor service-to-service communication.",[
["Service networks","Connect services across VPCs and accounts.","Microservices across accounts."],
["Auth policies","IAM-based access between services.","Zero-trust service calls."]
]],
["AWS Cloud Map","cloud-map/","Service discovery for cloud resources.",[
["Service registry","Register and discover endpoints.","Find microservice instances."]
]],
["Amazon Application Recovery Controller (ARC)","amazonarc/","Manage application recovery across AZs and regions.",[
["Zonal shift","Move traffic away from an impaired AZ.","Recover from an AZ issue."],
["Readiness and routing control","Check readiness and fail over.","Regional failover."]
]],
["AWS Verified Access","verified-access/","VPN-less, zero-trust access to corporate apps.",[
["Policy-based access","Identity and device posture checks.","Contractors reach internal apps."]
]],
["AWS Network Firewall","network-firewall/","Managed network firewall for VPCs.",[
["Stateful inspection and IPS","Suricata-compatible rules.","Block malicious traffic."],
["Domain filtering","Allow or deny domains.","Egress filtering."]
]],
["AWS Network Security Manager","network-security-manager/","Central management of network security across accounts.",[
["Central policies","Manage network security posture centrally.","Consistent rules across accounts."]
]],
["AWS RTB Fabric","rtb-fabric/","Low-latency networking for real-time bidding in advertising.",[
["Private ad-tech connections","Connect bidders and exchanges.","Lower-latency ad auctions."]
]]
]});
C({id:"security",name:"Security, Identity & Compliance",color:"#dc2626",products:[
["AWS IAM","iam/","Control who can access what in AWS.",[
["Users, groups and roles","Identities and temporary credentials.","Roles for EC2 and Lambda."],
["Policies","JSON permissions.","Least-privilege S3 access."],
["Access Analyzer","Find unintended access and unused permissions.","Find public resources."]
],"AWS Identity and Access Management"],
["AWS IAM Identity Center","singlesignon/","Single sign-on to AWS accounts and apps.",[
["Workforce SSO","One login for all accounts.","Engineers access many accounts."],
["Permission sets","Reusable access across accounts.","Read-only for auditors."]
],"formerly AWS SSO"],
["AWS Organizations","organizations/","Manage multiple AWS accounts centrally.",[
["Organizational units","Group accounts.","Separate prod and dev."],
["Service control policies","Guardrails across accounts.","Block regions."],
["Consolidated billing","One bill.","Volume discounts."]
]],
["Amazon Cognito","cognito/","Customer identity: sign-up, sign-in and access for apps.",[
["User pools","Managed user directory and hosted login.","App sign-up and login."],
["Social and enterprise federation","Google, Apple, SAML, OIDC.","Sign in with Google."],
["Identity pools","AWS credentials for app users.","Mobile app uploads to S3."]
]],
["AWS Directory Service","directory-service/","Managed Microsoft Active Directory.",[
["AWS Managed Microsoft AD","Real AD in AWS.","Windows workloads."],
["AD Connector","Proxy to on-prem AD.","Use existing AD."]
]],
["Amazon Verified Permissions","verifiedpermissions/","Fine-grained authorization for apps using Cedar policies.",[
["Cedar policies","Define who can do what in your app.","Document sharing permissions."]
]],
["AWS KMS","kms/","Create and control encryption keys.",[
["Customer managed keys","Encrypt data across services.","Encrypt S3 and EBS."],
["Key policies and rotation","Control and rotate keys.","Yearly rotation."]
],"AWS Key Management Service"],
["AWS CloudHSM","cloudhsm/","Dedicated hardware security modules.",[
["Single-tenant HSMs","FIPS-validated hardware.","Regulatory key custody."]
]],
["AWS Secrets Manager","secretsmanager/","Store and rotate secrets.",[
["Secret storage","Encrypted secrets.","Database passwords."],
["Automatic rotation","Rotate credentials on schedule.","Rotate RDS passwords."]
]],
["AWS Certificate Manager","acm/","Provision and manage TLS certificates.",[
["Free public certificates","For AWS-integrated services.","HTTPS on ALB and CloudFront."],
["Automatic renewal","No expired certificates.","Hands-off TLS."]
]],
["AWS Private Certificate Authority","privateca/","Managed private CAs.",[
["Private certificates","Internal TLS and device certs.","mTLS between services."]
]],
["AWS Signer","signer/","Code signing service.",[
["Sign code and containers","Ensure integrity.","Sign Lambda code."]
]],
["AWS Payment Cryptography","payment-cryptography/","Managed payment HSM functions.",[
["Payment operations","PIN, card and EMV cryptography.","Card issuing."]
]],
["Amazon GuardDuty","guardduty/","Intelligent threat detection.",[
["Threat findings","Detect compromised accounts and instances.","Crypto-mining detection."],
["Malware and runtime protection","Scan workloads and containers.","EKS runtime threats."]
]],
["Amazon Inspector","inspector/","Automated vulnerability management.",[
["Continuous scanning","EC2, ECR images and Lambda.","Find CVEs."],
["Code scanning","Scan source and IaC.","Fix vulnerabilities before deploy."]
]],
["Amazon Macie","macie/","Discover sensitive data in S3.",[
["Sensitive data discovery","Find PII in buckets.","Locate exposed customer data."]
]],
["Amazon Detective","detective/","Investigate security findings.",[
["Graph-based investigation","Visualize related activity.","Trace an attacker's actions."]
]],
["AWS Security Hub","securityhub/","Unified security posture and findings.",[
["Central findings","Aggregate GuardDuty, Inspector and more.","One security dashboard."],
["Standards checks","CIS and AWS best practices.","Compliance scoring."],
["Correlation and exposure","Prioritize critical risks.","Fix the riskiest issues first."]
]],
["Amazon Security Lake","security-lake/","Centralize security data in an OCSF data lake.",[
["OCSF normalization","Standard schema.","Query logs across sources."]
]],
["AWS Security Incident Response","security-ir/","Prepare for and respond to security incidents.",[
["Triage and response","Automated triage and AWS responders.","Handle a breach."]
]],
["AWS Security Agent","securityagent/","AI agent for application security reviews and testing.",[
["Security reviews","Automated design and code reviews.","Review a new app."],
["Penetration testing","Agent-driven testing.","Test before launch."]
]],
["AWS WAF","waf/","Web application firewall.",[
["Managed rules","OWASP and bot rules.","Block SQL injection."],
["Rate limiting","Throttle abusive IPs.","Stop credential stuffing."],
["Bot Control and fraud prevention","Detect bots and account takeover.","Block scraping."]
]],
["AWS Shield","shield/","DDoS protection.",[
["Shield Standard","Automatic, free protection.","Baseline DDoS defense."],
["Shield Advanced","Enhanced protection and response team.","Critical public apps."]
]],
["AWS Firewall Manager","firewall-manager/","Centrally manage firewall rules across accounts.",[
["Central policies","WAF, security groups, Network Firewall.","Org-wide WAF."]
]],
["AWS Artifact","artifact/","On-demand compliance reports and agreements.",[
["Compliance reports","SOC, ISO, PCI reports.","Share with auditors."]
]],
["AWS Audit Manager","audit-manager/","Automate evidence collection for audits.",[
["Frameworks","Prebuilt compliance frameworks.","SOC 2 evidence."]
]],
["AWS Resource Access Manager","ARG/","Share resources across accounts.",[
["Resource shares","Share subnets, Transit Gateways and more.","Shared VPC subnets."]
]],
["AWS GovCloud (US)","govcloud-us/","Isolated regions for US government workloads.",[
["Regulated workloads","FedRAMP High, ITAR.","Government systems."]
]]
]});
