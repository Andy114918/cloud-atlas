C({id:"ai",name:"AI & Machine Learning",color:"#8b5cf6",products:[
["Amazon Bedrock","bedrock/","Fully managed service to build generative AI apps with foundation models from Amazon, Anthropic, Meta, Mistral and others through one API.",[
["Model choice","Access many foundation models through a single API.","Compare Claude and Amazon Nova for a support bot."],
["Knowledge Bases","Managed retrieval-augmented generation over your documents.","Answer questions from an S3 folder of manuals."],
["Guardrails","Filter harmful content, block topics and redact PII.","Keep a public chatbot on-topic and safe."],
["Model customization","Fine-tune and distill models with your data.","Adapt a model to your support tone."],
["Evaluations","Compare models and RAG setups with automatic and human evaluation.","Pick the most accurate model for summaries."],
["Flows and prompt management","Build and version prompts and multi-step generative workflows.","A reusable summarize-then-classify flow."]
]],
["Amazon Bedrock AgentCore","bedrock-agentcore/","Services to deploy and operate AI agents securely at scale, with any framework or model.",[
["Runtime","Serverless, session-isolated hosting for agents.","Host a LangGraph agent without servers."],
["Memory","Short- and long-term memory for agents.","Remember user preferences across sessions."],
["Gateway","Turn APIs and Lambda functions into agent tools (MCP).","Expose an internal API as an agent tool."],
["Identity","Agent identity and access to tools and third-party services.","Let an agent act on a user's behalf safely."],
["Observability","Traces and metrics for agent steps.","Debug why an agent called the wrong tool."]
]],
["Claude Platform on AWS","claude-platform/","Anthropic's Claude Platform offered through AWS accounts and billing.",[
["Claude models and APIs","Use Claude through the Claude Platform experience.","Build with Claude using AWS billing."],
["AWS integration","Billing, IAM and procurement through AWS.","Use committed AWS spend for Claude."]
]],
["Amazon Nova","nova/","Amazon's own family of foundation models for text, images, video and speech.",[
["Understanding models","Text, image and video understanding at several price/performance points.","Low-cost document summarization."],
["Creative models","Image and video generation.","Generate product imagery."],
["Speech-to-speech","Real-time voice conversations.","A natural voice assistant."]
]],
["Amazon Nova Act","nova-act/","Build agents that take actions in web browsers.",[
["Browser agents","Agents that navigate and complete tasks in websites.","Automate filling out supplier portals."],
["SDK and workflows","Define reliable multi-step browser workflows.","Nightly report download from a web portal."]
]],
["Amazon SageMaker AI","sagemaker/","Build, train and deploy machine learning models at scale.",[
["Studio and notebooks","IDE and managed notebooks for ML.","Explore data and train a model."],
["Training jobs","Managed distributed training on CPUs and GPUs.","Train a model on 8 GPUs."],
["HyperPod","Resilient clusters for large-scale foundation model training.","Pretrain a large model."],
["Inference endpoints","Real-time, serverless, async and batch inference.","Real-time fraud scoring."],
["Pipelines and Model Registry","MLOps workflows and model versioning.","Retrain and register weekly."],
["JumpStart","Pretrained models and solutions to deploy quickly.","Deploy an open LLM in clicks."]
]],
["Amazon SageMaker (unified studio)","next-generation-sagemaker/","Unified platform for data, analytics and AI with one studio, built on a lakehouse.",[
["Unified Studio","One place for SQL, notebooks, ETL and ML.","Analysts and data scientists share projects."],
["Lakehouse","Unified access to S3 data lakes and Redshift.","Query lake and warehouse data together."],
["Catalog and governance","Data discovery and access governance (powered by DataZone).","Find and request access to datasets."]
]],
["Amazon Q Developer","assistant/","AI assistant for software development and AWS operations.",[
["Code generation and chat","Inline suggestions and chat in IDEs.","Write a Lambda handler from a comment."],
["Agents for tasks","Multi-step agents for features, tests and docs.","Generate unit tests for a module."],
["Code transformation","Upgrade Java versions and modernize code.","Upgrade Java 8 to 21."],
["AWS console help","Answers questions about your AWS resources.","'Why is my Lambda timing out?'"]
]],
["Amazon Rekognition","rekognition/","Image and video analysis with pretrained and custom models.",[
["Object and scene detection","Labels for objects and scenes.","Auto-tag a photo library."],
["Face analysis and comparison","Detect and compare faces.","Identity verification."],
["Content moderation","Detect unsafe content.","Moderate user uploads."],
["Custom Labels","Train detectors for your own objects.","Detect product defects."]
]],
["Amazon Textract","textract/","Extract text, forms and tables from scanned documents.",[
["OCR","Printed and handwritten text.","Digitize archives."],
["Forms and tables","Key-value pairs and tables.","Extract invoice fields."],
["Queries","Ask questions of documents.","'What is the policy number?'"],
["Specialized APIs","Invoices, receipts, IDs, lending documents.","Mortgage document processing."]
]],
["Amazon Comprehend","comprehend/","Natural language processing to find insights in text.",[
["Entities and key phrases","Find people, places and topics.","Tag news articles."],
["Sentiment","Positive, negative, neutral, mixed.","Track review sentiment."],
["Custom classification","Train your own text categories.","Route support tickets."],
["PII detection","Find and redact personal data.","Redact transcripts."]
]],
["Amazon Comprehend Medical","comprehend-medical/","Extract medical information from clinical text.",[
["Medical entities","Conditions, medications, dosages, tests.","Structure clinical notes."],
["Ontology linking","Map to ICD-10, RxNorm and SNOMED CT.","Assist medical coding."]
]],
["Amazon Transcribe","transcribe/","Speech-to-text for audio and video.",[
["Batch and streaming","Transcribe files or live audio.","Live captions."],
["Speaker diarization","Who said what.","Meeting transcripts."],
["Custom vocabulary","Recognize domain terms.","Product names in calls."],
["Call Analytics","Sentiment and insights for contact centers.","Analyze support calls."]
]],
["Amazon Polly","polly/","Text-to-speech with lifelike voices.",[
["Neural and generative voices","Natural-sounding voices.","Narrate articles."],
["SSML","Control pronunciation and pacing.","Pronounce brand names."],
["Brand voice","Custom voices.","Unique IVR voice."]
]],
["Amazon Translate","translate/","Neural machine translation.",[
["Real-time and batch","Translate text or documents.","Translate product reviews."],
["Custom terminology","Keep your terms consistent.","Leave brand names untranslated."]
]],
["Amazon Lex","lex/","Build conversational chat and voice bots.",[
["Intents and slots","Understand requests and collect details.","Book an appointment by chat."],
["Generative AI features","Use LLMs for intents and answers.","Answer FAQs from a knowledge base."],
["Channel integrations","Amazon Connect, web, messaging.","Phone bot in Connect."]
]],
["Amazon Kendra","kendra/","Intelligent enterprise search across your content.",[
["Connectors","Index SharePoint, S3, Salesforce and more.","Search across company docs."],
["Natural language answers","Returns answers, not just links.","'How many vacation days do I get?'"],
["Retriever for RAG","Feed relevant passages to LLMs.","Ground a Bedrock chatbot."]
]],
["Amazon Personalize","personalize/","Real-time personalized recommendations.",[
["Recommendations","User-item recommendations.","'Recommended for you' rows."],
["Similar items","Item-to-item similarity.","'Customers also viewed'."],
["Real-time events","Adapt to user behavior instantly.","Update recommendations after a click."]
]],
["Amazon Fraud Detector","frauddetector/","Detect online fraud with ML models trained on your data.",[
["Fraud models","Online fraud and account takeover models.","Score new sign-ups."],
["Rules and outcomes","Combine model scores with rules.","Block high-risk orders."]
]],
["Amazon A2I","augmented-ai/","Add human review to machine learning predictions.",[
["Human review workflows","Route low-confidence predictions to people.","Review uncertain Textract results."],
["Workforce options","Your team, vendors or Mechanical Turk.","Use your own reviewers."]
]],
["Amazon DevOps Guru","devops-guru/","ML-powered detection of operational issues.",[
["Anomaly detection","Find abnormal app behavior.","Spot rising latency early."],
["Recommendations","Suggests likely causes and fixes.","Fix a misconfigured database."]
]],
["Amazon CodeGuru","codeguru/","ML-based code security scanning and performance profiling.",[
["Security scanning","Find vulnerabilities in code.","Scan pull requests."],
["Profiler","Find expensive lines of code.","Reduce CPU costs."]
]],
["Amazon Monitron","Monitron/","End-to-end equipment monitoring with sensors and ML.",[
["Sensors and gateway","Vibration and temperature sensors.","Monitor motors and pumps."],
["Anomaly alerts","ML detects abnormal machine behavior.","Predictive maintenance."]
]],
["AWS Deep Learning AMIs & Containers","dlami/","Preconfigured machine images and containers with deep learning frameworks.",[
["Deep Learning AMIs","EC2 images with PyTorch, CUDA and drivers.","Launch a ready GPU training VM."],
["Deep Learning Containers","Docker images optimized for AWS.","Run training on EKS or SageMaker."]
]]
]});
