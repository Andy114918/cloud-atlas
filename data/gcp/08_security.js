C({id:"security",name:"Security & Identity",color:"#dc2626",products:[
["Identity and Access Management (IAM)","iam/docs","Control who can do what on which resources.",[
["Roles and permissions","Predefined, basic and custom roles.","Give a developer read-only access."],
["Service accounts","Identities for apps and workloads.","Let a VM write to Cloud Storage."],
["Workload Identity Federation","Access from AWS, Azure or GitHub without keys.","GitHub Actions deploy without secrets."],
["IAM Conditions","Grant access based on time or resource attributes.","Temporary access until Friday."],
["Deny policies and PAM","Deny rules and just-in-time privileged access.","Approve admin access for 1 hour."]
]],
["Cloud Identity","identity/docs","Identity as a service: user accounts, groups, SSO and device management.",[
["User and group management","Manage employee identities.","Onboard a new hire."],
["SSO","Single sign-on to SaaS apps.","Log in to Salesforce with Google."],
["2-step verification","MFA and security keys.","Enforce security keys for admins."],
["Device management","Manage mobile and desktop devices.","Wipe a lost phone."]
]],
["Identity Platform","identity-platform/docs","Customer identity and access management (CIAM) for your apps.",[
["Many sign-in methods","Email, phone, social and SAML/OIDC.","Sign in with Google or Apple."],
["Multi-tenancy","Separate user pools per tenant.","B2B SaaS with per-customer users."],
["MFA","SMS and TOTP second factors.","Secure customer accounts."],
["Blocking functions","Custom logic during sign-in.","Block sign-ups from disposable emails."]
]],
["Managed Service for Microsoft Active Directory","managed-microsoft-ad/docs","Highly available, hardened Microsoft Active Directory.",[
["Managed domain controllers","Google runs AD domain controllers.","Windows apps needing AD."],
["Trusts with on-prem AD","Connect to existing domains.","Hybrid identity."],
["Patching and HA","Automatic updates and multi-region.","No AD maintenance."]
]],
["Access Approval","assured-workloads/access-approval/docs","Approve or deny Google staff access to your data.",[
["Explicit approval","Google must ask before accessing content.","Control support access to data."],
["Notifications","Email or Pub/Sub alerts for requests.","Security team approves requests."]
]],
["Security Command Center","security-command-center/docs","Centralized security and risk management for Google Cloud.",[
["Asset and misconfiguration findings","Finds public buckets, open ports and weak settings.","Fix a publicly exposed bucket."],
["Threat detection","Detects crypto mining, malware and suspicious activity.","Catch a compromised service account."],
["Attack path simulation","Shows how attackers could reach critical assets.","Prioritize the riskiest issues."],
["Compliance reporting","Maps findings to CIS, PCI and more.","Prepare for an audit."],
["AI protection","Discovers and secures AI workloads.","Inventory models and agents."]
]],
["Google Security Operations","chronicle/docs","Cloud-native SIEM and SOAR with Google threat intelligence.",[
["SIEM","Ingest and search petabytes of security telemetry.","Hunt threats across a year of logs."],
["SOAR","Automate incident response playbooks.","Auto-disable compromised accounts."],
["Threat intelligence","Mandiant and VirusTotal intelligence built in.","Match logs against known threats."],
["Gemini in Security Operations","AI-assisted investigations and detections.","'Show me all logins from new countries.'"]
],"formerly Chronicle"],
["Advisory Notifications","advisory-notifications/docs","Receive important security and privacy notices from Google Cloud.",[
["Security notices","Alerts about incidents affecting your org.","Learn about a vulnerability impacting you."],
["Contact routing","Deliver to the right contacts.","Notify the security team."]
]],
["Cyber Insurance Hub","risk-manager/docs","Generates security posture reports to help obtain cyber insurance.",[
["Posture reports","Scans and reports security posture.","Share evidence with an insurer."],
["Insurance partners","Connect with participating insurers.","Get better insurance terms."]
],"formerly Risk Manager"],
["Access Context Manager","access-context-manager/docs","Define fine-grained, attribute-based access levels.",[
["Access levels","Conditions based on IP, device and identity.","Only corporate devices can access data."],
["Used by VPC-SC and Chrome Enterprise Premium","Powers context-aware access.","Zero-trust access to apps."]
]],
["Certificate Authority Service","certificate-authority-service/docs","Managed private certificate authorities.",[
["Private CAs","Create root and subordinate CAs.","Issue certs for internal services."],
["High-volume issuance","Millions of certs per day.","mTLS for IoT devices."],
["HSM-backed keys","Keys protected in hardware.","Strong CA security."]
]],
["Binary Authorization","binary-authorization/docs","Deploy-time policy enforcement so only trusted container images run.",[
["Attestations","Require signed images.","Only images that passed CI can deploy."],
["Policy enforcement","Enforce on GKE and Cloud Run.","Block unsigned images."],
["Continuous validation","Re-checks running workloads.","Find pods that violate policy."]
]],
["Certificate Manager","certificate-manager/docs","Provision and manage TLS certificates for load balancers.",[
["Google-managed certificates","Automatic issuance and renewal.","Never let a cert expire."],
["Scale","Thousands of certs per load balancer.","SaaS with custom customer domains."]
]],
["Identity-Aware Proxy (IAP)","iap/docs","Zero-trust access to apps and VMs based on identity and context.",[
["App access","Protect web apps with Google login.","Internal tool without a VPN."],
["TCP forwarding","SSH/RDP to VMs without public IPs.","Secure admin access to VMs."],
["Context-aware rules","Use device and location in access decisions.","Block unmanaged devices."]
]],
["Fraud Defense","recaptcha/docs","Platform for stopping bots, account takeover and transaction fraud; includes reCAPTCHA.",[
["Bot protection","Detects bots on websites and mobile apps.","Stop fake sign-ups."],
["Account defense","Detects account takeover and suspicious account activity.","Flag a hijacked login."],
["Password leak detection","Checks credentials against breaches.","Warn users with leaked passwords."],
["Payment fraud prevention","Scores transactions for fraud.","Block card testing attacks."],
["MFA","Built-in multi-factor verification.","Step-up verification for risky logins."]
],"formerly reCAPTCHA Enterprise"],
["Web Risk","web-risk/docs","Check URLs against Google's lists of unsafe web resources.",[
["URL lookup","Detect phishing and malware links.","Scan links in user messages."],
["Submission API","Report suspicious URLs.","Report phishing sites targeting your brand."]
]],
["Access Transparency","assured-workloads/access-transparency/docs","Logs of actions Google staff take on your content.",[
["Near real-time logs","Records Google personnel access and reasons.","Audit support access."],
["Compliance evidence","Proof for auditors.","Meet regulatory requirements."]
]],
["Audit Manager","audit-manager/docs","Automates compliance audits by assessing controls and collecting evidence.",[
["Control assessments","Checks workloads against frameworks.","Assess against a compliance framework."],
["Evidence collection","Gathers audit evidence automatically.","Save weeks of audit prep."],
["Reports","Generates audit-ready reports.","Hand reports to auditors."]
]],
["Cloud Audit Logs","logging/docs/audit","Who did what, where and when across Google Cloud.",[
["Admin Activity logs","Records config changes, always on.","Find who deleted a VM."],
["Data Access logs","Records data reads and writes.","Track who read sensitive data."],
["System Event and Policy Denied logs","Google actions and denied requests.","Investigate access denials."]
]],
["Cloud provider access management","assured-workloads/cloud-provider-access-management/docs","Controls and visibility over Google's access to your data.",[
["Key Access Justifications","See and control why keys are accessed.","Deny unexpected key access."],
["Combined controls","Works with Access Approval and Transparency.","End-to-end provider access control."]
]],
["Personalized Service Health","service-health/docs","Notifications about Google Cloud incidents that affect your projects.",[
["Relevant incidents","Only incidents affecting your resources.","Know when an outage hits your region."],
["Alerts and API","Pub/Sub, email and API integrations.","Page on-call automatically."]
]],
["Unified Maintenance","unified-maintenance/docs","Visibility of planned maintenance across Google Cloud services.",[
["Maintenance notifications","Advance notice of scheduled changes.","Prepare before a database maintenance."],
["Cloud Logging integration","Maintenance info in Logging.","Correlate maintenance with incidents."]
]],
["Assured Workloads","assured-workloads/docs","Compliance controls for regulated workloads such as FedRAMP, CJIS and data residency.",[
["Compliance regimes","Preconfigured control packages.","Run a FedRAMP High workload."],
["Data residency","Keep data in specific regions.","EU-only data storage."],
["Personnel controls","Restrict support to approved staff.","Support only by local personnel."]
]],
["Cloud Asset Inventory","asset-inventory/docs","Inventory of all your cloud resources and policies with history.",[
["Search all resources","Find resources across the organization.","List all public IPs."],
["Change history","Track how assets change.","See who changed a firewall."],
["Real-time feeds","Notifications on changes.","Alert when a bucket goes public."],
["BigQuery export","Analyze inventory in SQL.","Report resources by team."]
]],
["Organization Policy Service","organization-policy","Centralized guardrails restricting how resources can be configured.",[
["Built-in constraints","Ready-made restrictions.","Block public IPs on VMs."],
["Custom constraints","Write your own rules in CEL.","Require specific machine types."],
["Inheritance","Apply at org, folder or project.","Company-wide region restrictions."]
]],
["Policy Intelligence","policy-intelligence/docs","Understand and manage policies to reduce risk.",[
["IAM recommender","Suggests removing excess permissions.","Right-size over-privileged accounts."],
["Policy Analyzer","Answer who has access to what.","Who can read this dataset?"],
["Policy Troubleshooter","Explain why access is allowed or denied.","Debug a permission error."],
["Policy Simulator","Test policy changes before applying.","Check a role change won't break apps."]
]],
["Resource Manager","resource-manager/docs","Organize resources into organizations, folders and projects.",[
["Resource hierarchy","Org, folders and projects.","Folders per department."],
["Tags and labels","Organize and apply policies by tag.","Apply policies to 'prod' resources."],
["Project lifecycle","Create, move and delete projects.","Automate project creation."]
]],
["Cloud Key Management Service","kms/docs","Manage encryption keys, including HSM and external keys.",[
["Customer-managed keys (CMEK)","Encrypt data in Google services with your keys.","Control BigQuery encryption keys."],
["Cloud HSM","Hardware-protected keys.","FIPS 140-2 Level 3 keys."],
["Cloud External Key Manager","Keys kept outside Google.","Hold keys with a third-party provider."],
["Autokey","Automatic key provisioning.","Every new resource gets a CMEK key."]
]],
["Confidential Computing","confidential-computing/docs","Encrypts data while it is being processed in memory.",[
["Confidential VMs","Memory encrypted with AMD SEV or Intel TDX.","Process sensitive data in the cloud."],
["Confidential GKE nodes","Confidential computing for Kubernetes.","Secure multi-tenant clusters."],
["Confidential GPUs","Protect AI workloads on GPUs.","Train on regulated data."],
["Confidential Space","Collaborate on data without sharing it.","Two banks analyze joint data privately."]
]],
["Secret Manager","secret-manager/docs","Store and manage API keys, passwords and certificates.",[
["Versioned secrets","Keep and roll back secret versions.","Rotate a database password."],
["IAM access","Fine-grained secret access.","Only the app can read its secret."],
["Rotation schedules","Reminders and automation for rotation.","Rotate keys every 90 days."],
["Regional secrets","Store secrets in specific regions.","Data residency for secrets."]
]],
["Sensitive Data Protection","sensitive-data-protection/docs","Discover, classify and de-identify sensitive data.",[
["Discovery","Scans BigQuery, Cloud SQL and Storage for sensitive data.","Find where SSNs are stored."],
["150+ infoType detectors","Detects PII, credentials and more.","Identify credit card numbers."],
["De-identification","Mask, tokenize or redact.","Share data safely with analysts."],
["Risk analysis","Measures re-identification risk.","Check if a dataset is safe to publish."]
],"formerly Cloud DLP"],
["Chrome Enterprise Premium","chrome-enterprise-premium/docs","Zero-trust access and threat/data protection through the Chrome browser.",[
["Context-aware access","Access apps based on user and device.","No VPN for employees."],
["Data loss prevention","Block uploads and downloads of sensitive data.","Prevent pasting secrets into AI sites."],
["Threat protection","Malware and phishing scanning.","Block malicious downloads."]
],"formerly BeyondCorp Enterprise"],
["Spectrum Access System","spectrum-access-system/docs","Manages shared CBRS wireless spectrum.",[
["Spectrum coordination","Allocates CBRS spectrum to devices.","Deploy a private LTE network."],
["Device registration","Register radio devices.","Manage access points."]
]],
["Assured Open Source Software","assured-open-source-software/docs","Open-source packages scanned, built and signed by Google.",[
["Trusted packages","Java and Python packages Google built and tested.","Reduce supply chain risk."],
["Metadata and SBOMs","Provenance and vulnerability info.","Prove where code came from."]
]],
["Sovereign Controls by Partners","sovereign-controls-by-partners/docs","Partner-operated sovereignty controls for regulated regions.",[
["Partner-managed controls","Local partners provide sovereignty controls.","Meet EU sovereignty needs."],
["Data residency","Keep data in-country.","National data requirements."]
]]
]});
