C({id:"migration",name:"Migration & Transfer",color:"#14b8a6",products:[
["AWS Transform MGN","mgn/","Lift-and-shift servers to AWS with continuous replication.",[
["Continuous replication","Block-level replication.","Migrate VMs with minimal downtime."],
["Test and cutover","Launch test instances first.","Validate before cutover."]
],"formerly AWS Application Migration Service"],
["AWS Migration Hub","migrationhub/","Track migrations across tools.",[
["Migration tracking","Single view of progress.","Track a data center exit."]
]],
["AWS Application Discovery Service","application-discovery/","Discover on-premises servers and dependencies.",[
["Agent and agentless discovery","Inventory servers.","Plan migration waves."]
]],
["AWS Database Migration Service","dms/","Migrate databases with minimal downtime.",[
["Homogeneous and heterogeneous","Same or different engines.","Oracle to Aurora PostgreSQL."],
["Schema conversion","Convert schemas and code (DMS Schema Conversion).","Convert stored procedures."],
["Ongoing replication","CDC until cutover.","Near-zero downtime."]
]],
["AWS Schema Conversion Tool","SchemaConversionTool/","Desktop tool to convert database schemas.",[
["Schema conversion","Convert schemas between engines.","SQL Server to PostgreSQL."]
]],
["AWS DataSync","datasync/","Online data transfer to and from AWS storage.",[
["Accelerated transfer","Move files fast and securely.","NAS to S3."],
["Scheduled syncs","Recurring transfers.","Nightly sync."]
]],
["AWS Transfer Family","transfer/","Managed SFTP, FTPS, FTP and AS2 into S3 or EFS.",[
["Managed SFTP","Partners upload via SFTP.","Vendor file drops."],
["Workflows","Process files after upload.","Scan and move files."]
]],
["AWS Data Transfer Terminal","datatransferterminal/","Physical locations to upload large data quickly.",[
["High-speed upload sites","Bring storage devices to upload.","Move media archives."]
]],
["Amazon Elastic VMware Service","evs/","Run VMware Cloud Foundation in your VPC.",[
["VMware in VPC","Native VMware on EC2 bare metal.","Lift VMware workloads."]
]],
["AWS Mainframe Modernization","m2/","Migrate and modernize mainframe applications.",[
["Replatform and refactor","Run or convert COBOL apps.","Mainframe exit."]
]]
]});
C({id:"hybrid",name:"Hybrid, Edge & IoT",color:"#f97316",products:[
["AWS Outposts","outposts/","AWS infrastructure and services on-premises.",[
["Outposts racks and servers","Run EC2, EBS, RDS locally.","Low-latency factory apps."]
]],
["AWS Local Zones","local-zones/","AWS infrastructure near large population centers.",[
["Low-latency compute","Single-digit ms to nearby users.","Real-time gaming."]
]],
["AWS Wavelength","wavelength/","AWS compute in 5G networks.",[
["5G edge","Ultra-low latency to mobile devices.","AR apps."]
]],
["AWS IoT Core","iot/","Connect IoT devices to the cloud.",[
["MQTT messaging","Secure device communication.","Connected thermostats."],
["Rules engine","Route device data to AWS services.","Sensor data into DynamoDB."],
["Device shadows","Device state when offline.","Set a device's target state."]
]],
["AWS IoT Greengrass","greengrass/","Edge runtime for IoT devices.",[
["Local compute and ML","Run Lambda and models on devices.","Edge anomaly detection."]
]],
["AWS IoT Device Management","iot-device-management/","Register, organize, monitor and update devices.",[
["Fleet management","Bulk onboarding and OTA updates.","Update 10,000 devices."]
]],
["AWS IoT Device Defender","iot-device-defender/","Security for IoT fleets.",[
["Audits and anomaly detection","Find insecure devices.","Detect compromised devices."]
]],
["AWS IoT SiteWise","iot-sitewise/","Collect and analyze industrial equipment data.",[
["Asset modeling","Model factories and machines.","OEE dashboards."]
]],
["AWS IoT TwinMaker","iot-twinmaker/","Build digital twins of real-world systems.",[
["Digital twins","3D scenes with live data.","Factory floor twin."]
]],
["AWS IoT FleetWise","iot-fleetwise/","Collect and transfer vehicle data.",[
["Vehicle data campaigns","Targeted data collection.","EV battery analytics."]
]],
["FreeRTOS","freertos/","Real-time OS for microcontrollers.",[
["Embedded OS","Libraries for connectivity and security.","Firmware for sensors."]
]],
["AWS IoT ExpressLink and Wireless","iot-wireless/","Connectivity modules and LoRaWAN/Sidewalk device support.",[
["LoRaWAN","Long-range low-power devices.","Agricultural sensors."]
]]
]});
C({id:"media",name:"Media Services",color:"#e11d48",products:[
["AWS Elemental MediaConvert","mediaconvert/","File-based video transcoding.",[
["Transcoding","Formats for any device.","Prepare a video library."]
]],
["AWS Elemental MediaLive","medialive/","Live video encoding.",[
["Live encoding","Broadcast-grade live streams.","Live sports."]
]],
["AWS Elemental MediaPackage","mediapackage/","Package and protect video for delivery.",[
["Just-in-time packaging","HLS, DASH and DRM.","Protected streaming."]
]],
["AWS Elemental MediaTailor","mediatailor/","Server-side ad insertion and channel assembly.",[
["Ad insertion","Personalized ads in streams.","Monetize video."]
]],
["AWS Elemental MediaConnect","mediaconnect/","Reliable live video transport.",[
["Live transport","Broadcast-quality contribution feeds.","Send feeds between sites."]
]],
["Amazon IVS","ivs/","Managed interactive live streaming.",[
["Low-latency streaming","Interactive live video.","Live shopping."],
["Real-time stages","Multi-host video.","Live podcasts."]
],"Amazon Interactive Video Service"],
["AWS Deadline Cloud","deadline-cloud/","Managed render farm for visual effects and animation.",[
["Render farms","Scale rendering on demand.","Animation studio rendering."]
]]
]});
C({id:"business",name:"Business Apps & End User",color:"#84cc16",products:[
["Amazon Connect","connect/","Cloud contact center with AI.",[
["Omnichannel contact center","Voice, chat, email and tasks.","Customer support center."],
["AI agents and agent assist","Self-service and real-time help.","Automate common calls."],
["Analytics","Contact Lens conversation analytics.","Find call reasons."]
],"also Amazon Connect Customer"],
["Amazon Simple Email Service (SES)","ses/","Send and receive email at scale.",[
["Transactional and marketing email","High-deliverability sending.","Order confirmations."],
["Receiving","Process inbound email.","Support inbox automation."]
]],
["AWS End User Messaging","end-user-messaging/","SMS, voice, push and WhatsApp messaging.",[
["SMS and voice","Send messages globally.","One-time passcodes."],
["Push and social","Mobile push and WhatsApp.","Order notifications."]
]],
["Amazon WorkSpaces","workspaces/","Managed virtual desktops.",[
["Persistent desktops","Windows and Linux desktops.","Remote workforce."],
["WorkSpaces Applications","Stream apps to browsers.","Deliver one app securely."],
["WorkSpaces Secure Browser","Secure browser access to internal sites.","Contractor access."]
]],
["Amazon Chime SDK","chime-sdk/","Add audio, video and messaging to apps.",[
["Real-time media","Meetings in your app.","Telehealth video."]
]],
["AWS Supply Chain","connect-decisions/","Supply chain visibility and planning with ML.",[
["Insights","Predict stockouts.","Inventory risk alerts."]
]],
["AWS Wickr","wickr/","End-to-end encrypted messaging for enterprises.",[
["Secure messaging","Encrypted chat and calls.","Sensitive team communication."]
]],
["Amazon WorkMail","workmail/","Managed business email and calendar.",[
["Email and calendar","Works with Outlook.","Company email."]
]],
["AWS AppFabric","appfabric/","Connect SaaS apps for security and productivity.",[
["SaaS log normalization","Normalize audit logs from SaaS apps.","Monitor SaaS security."]
]]
]});
C({id:"specialized",name:"Specialized & Industry",color:"#0d9488",products:[
["AWS HealthLake","healthlake/","Store and analyze health data in FHIR.",[
["FHIR data store","Standard health records.","Patient data platform."],
["NLP enrichment","Extract medical entities.","Structure clinical notes."]
]],
["AWS HealthImaging","healthimaging/","Store and access medical imaging (DICOM).",[
["Imaging store","Petabyte-scale DICOM.","Radiology archive."]
]],
["AWS HealthOmics","omics/","Store and analyze genomic data.",[
["Workflows","Run bioinformatics pipelines.","Genome sequencing analysis."]
]],
["Amazon Braket","braket/","Quantum computing service.",[
["Quantum hardware access","Run on different quantum computers.","Quantum experiments."],
["Simulators","Simulate quantum circuits.","Test algorithms."]
]],
["AWS Ground Station","ground-station/","Satellite ground stations as a service.",[
["Satellite communications","Downlink and process satellite data.","Earth observation data."]
]],
["Amazon Managed Blockchain","managed-blockchain/","Managed blockchain networks and access.",[
["Ethereum access","Nodes and blockchain data access.","Web3 apps."]
]],
["Amazon GameLift","gameliftservers/","Dedicated game servers and game streaming.",[
["GameLift Servers","Host multiplayer game servers.","Online matches."],
["GameLift Streams","Stream games to browsers.","Play without downloads."]
]],
["AWS Telco Network Builder","tnb/","Deploy and manage telecom networks.",[
["Network automation","Deploy 5G network functions.","Private 5G."]
]]
]});
