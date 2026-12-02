C({id:"ai",name:"AI & Machine Learning",color:"#8b5cf6",products:[
["Gemini Enterprise Agent Platform","gemini-enterprise-agent-platform","Google Cloud's unified platform for building, scaling, governing and optimizing AI agents and ML models. It replaced Vertex AI in April 2026.",[
["Model Garden","Catalog of 200+ first-party (Gemini, Imagen, Veo), partner and open models you can test, tune and deploy.","Compare Gemini and an open model like Llama for a support chatbot before choosing one."],
["Generative AI APIs","Call Gemini and other models for text, code, image, video and multimodal reasoning through one API.","Summarize thousands of PDF contracts with Gemini."],
["Model tuning","Supervised fine-tuning and preference tuning to adapt foundation models to your data and tone.","Tune a model on past tickets so it answers in your company's support style."],
["Evaluation service","Score model and agent outputs against metrics such as groundedness, safety and task success.","Run regression tests on a prompt change before shipping it."],
["Provisioned Throughput","Reserve dedicated model capacity for predictable latency and cost at scale.","Guarantee capacity for a peak shopping-season assistant."],
["Agent Observability","Traces, logs and metrics for every agent step, tool call and model call.","Debug why an agent picked the wrong tool."]
],"formerly Vertex AI"],
["Gemini Enterprise","gemini/enterprise/docs","Company-wide platform combining intranet search, an AI assistant and agents over your organization's data.",[
["Unified enterprise search","One search box across company data, showing only what each user may see.","Find a contract across Drive, SharePoint and Jira."],
["Prebuilt connectors","Connectors for Confluence, Jira, SharePoint, ServiceNow and more.","Bring ticket history into answers."],
["AI assistant","Conversational help for complex questions over your data.","'Summarize all Q3 customer escalations.'"],
["Agent Gallery","Out-of-the-box agents plus custom RAG agents.","Use a ready-made research agent."],
["Access controls","SSO and user-level permissions built in.","HR files stay visible only to HR."]
],"absorbed Agentspace"],
["Gemini Cloud Assist","cloud-assist","AI assistant inside the Google Cloud console for designing, operating and troubleshooting cloud resources.",[
["Natural-language help","Ask questions about your projects and resources.","'Why is my Cloud Run service returning 500s?'"],
["Investigations","Analyzes logs, metrics and config to find root causes.","Diagnose a failed deployment."],
["Architecture design","Generates architectures you can deploy.","Design a three-tier web app."],
["Cost optimization tips","Finds savings in your environment.","Spot idle VMs."]
]],
["Agent Studio","gemini-enterprise-agent-platform/agent-studio","Shared workspace for exploring models, refining system instructions and optimizing prompts before production.",[
["Interactive canvas","Dual-pane view to preview and edit the code of what you build.","Iterate on a prompt and see generated code side by side."],
["Prompt refinement","Generates system instructions and compares prompts and models side by side.","A/B test two prompts against the same inputs."],
["Grounding and RAG","Grounds responses in Google Search, Google Maps or your enterprise data.","Answer questions using your own product manuals."],
["Granular controls","Tune thinking level, structured output and safety filters.","Force JSON output for an extraction pipeline."],
["Media generation","Access image and video models such as Nano Banana and Veo.","Generate product imagery for a campaign."]
],"formerly Vertex AI Studio"],
["Agent Development Kit (ADK)","gemini-enterprise-agent-platform/build/adk","Open-source framework for building single and multi-agent systems in code.",[
["Multi-agent orchestration","Compose agents into sequential, parallel and loop workflows with delegation.","A planner agent hands tasks to research and writer agents."],
["Tool integration","Give agents functions, MCP tools, OpenAPI tools and other agents as tools.","Let an agent query BigQuery and send Slack messages."],
["Sessions and state","Keeps conversation history and state across turns.","Remember a customer's order number through a chat."],
["Built-in evaluation","Test agent trajectories and final answers against expected results.","Check an agent always calls the refund tool before replying."],
["Deploy anywhere","Run locally, on Cloud Run, GKE or Agent Runtime.","Prototype on a laptop, then deploy to production."]
]],
["Agent Runtime","gemini-enterprise-agent-platform/build/runtime","Fully managed runtime for deploying, running and scaling agent applications without managing infrastructure.",[
["Managed deployment and scaling","Deploys agents with lifecycle management and automatic scaling.","Serve an internal HR agent to 50,000 employees."],
["Custom containers","Bring your own images and build-time scripts for system dependencies.","Ship an agent that needs a PDF rendering library."],
["Sessions and Memory Bank","Stores conversation sessions and long-term memories agents can recall.","An assistant remembers a user's preferences next week."],
["Security controls","VPC Service Controls, authentication and IAM for agents.","Keep a finance agent inside a security perimeter."],
["Framework support","Runs agents built with ADK, LangGraph and other frameworks, plus the Agent2Agent protocol.","Host a LangGraph agent without rewriting it."]
],"formerly Agent Engine"],
["Agent Registry","gemini-enterprise-agent-platform/govern/agent-registry","One catalog to store, discover and govern AI agents, MCP servers, tools and skills.",[
["Unified catalog","Lists agents, MCP servers, tools and skills in one place.","See every agent your company has deployed."],
["Auto-registration","Registers agents automatically from supported runtimes.","New agents appear without manual paperwork."],
["Discovery and search","Keyword, prefix and semantic search for capabilities.","An orchestrator finds a tool that can create invoices."],
["Auth manager","Authenticates agents to the tools they discover.","An agent calls a CRM tool with the right credentials."],
["Egress control","IAM policies decide which registered endpoints agents may reach.","Block agents from calling unapproved external APIs."]
]],
["Agent Gateway","gemini-enterprise-agent-platform/govern/gateways/agent-gateway-overview","Entry and exit point that enforces security and governance on all agent traffic across runtimes and clouds.",[
["Agent identity","Gives each agent a unique identity with mTLS and DPoP authentication.","Know exactly which agent made a request."],
["Default-deny access","Blocks connections unless an IAM policy allows them.","Least-privilege access between agents and tools."],
["Model Armor scanning","Scans prompts and tool responses for prompt injection and data leaks.","Stop an injected web page from hijacking an agent."],
["Semantic policies","Plain-language rules on how agents may use tools.","'Agents may not issue refunds over $500.'"],
["Protocol support","Works with MCP, A2A, REST and gRPC traffic.","Govern both MCP tools and REST APIs in one place."]
]],
["Agent Search","generative-ai-app-builder/docs/enterprise-search-introduction","Google-quality search and recommendations over your websites and enterprise data, ready to ground AI apps.",[
["Website and document search","Index websites, PDFs and structured data for semantic search.","Search across 10 years of internal policy documents."],
["Grounded answers","Generates summarized answers with citations from your data.","An intranet that answers 'What is our travel policy?'"],
["Connectors","Ingest from Cloud Storage, BigQuery and third-party sources.","Search Confluence and Drive content together."],
["Recommendations","Personalized content recommendations from user events.","Suggest related articles on a media site."],
["Search tuning","Boost, bury and filter results with controls.","Promote the newest product docs."]
],"formerly Vertex AI Search"],
["RAG Engine","gemini-enterprise-agent-platform/build/rag-engine/rag-overview","Managed retrieval-augmented generation pipeline: ingest, chunk, embed, index and retrieve context for models.",[
["Data ingestion","Imports files from Cloud Storage, Drive and other sources.","Load a folder of manuals into a knowledge base."],
["Chunking and embedding","Splits documents and creates vector embeddings automatically.","Prepare long documents for semantic retrieval."],
["Pluggable vector stores","Use the managed store or Vector Search, AlloyDB and others.","Keep vectors in an existing database."],
["Retrieval for grounding","Feeds relevant chunks into Gemini prompts.","Answer questions accurately from your own data."]
]],
["Vector Search","gemini-enterprise-agent-platform/build/vector-search/overview","Low-latency, highly scalable vector similarity search built on Google's ScaNN technology.",[
["ANN search at scale","Approximate nearest-neighbor search over billions of vectors in milliseconds.","Find visually similar products in a catalog."],
["Hybrid search","Combines dense (semantic) and sparse (keyword) vectors.","Match both meaning and exact part numbers."],
["Filtering","Restrict results with metadata filters.","Only return items that are in stock."],
["Streaming updates","Insert and update vectors in near real time.","New listings become searchable immediately."]
]],
["Enterprise Knowledge Graph","enterprise-knowledge-graph/docs","Links and reconciles entities across your data and Google's Knowledge Graph.",[
["Entity reconciliation","Finds records that refer to the same real-world entity.","Merge duplicate customer records."],
["Knowledge Graph search","Look up entities from Google's public Knowledge Graph.","Enrich company names with official details."],
["Graph building","Builds a knowledge graph from BigQuery data.","Connect suppliers, parts and products."]
]],
["Agent Platform Workbench","gemini-enterprise-agent-platform/notebooks/workbench/introduction","Managed JupyterLab instances for data science, integrated with BigQuery, Cloud Storage and the agent platform.",[
["Managed JupyterLab","Ready-made notebook environments with common ML frameworks.","Start a PyTorch notebook in minutes."],
["Data integrations","Browse and query BigQuery and Cloud Storage from the notebook.","Pull a BigQuery table straight into pandas."],
["Scheduled executions","Run notebooks on a schedule.","Retrain a model every night."],
["GPU support","Attach GPUs and change machine types.","Train a model on an NVIDIA GPU."],
["Idle shutdown","Stops idle instances to save cost.","Avoid paying for a forgotten notebook."]
],"formerly Vertex AI Workbench"],
["Colab Enterprise","colab/docs","Google Colab with enterprise security, managed runtimes and Gemini assistance inside Google Cloud.",[
["Managed runtimes","Serverless notebook runtimes with configurable templates.","Data scientists share one approved runtime setup."],
["Gemini code help","Generates and explains code inside notebooks.","Ask Gemini to write a plot for a dataframe."],
["Sharing and IAM","Share notebooks with IAM-based access.","Collaborate on analysis with teammates securely."],
["BigQuery integration","Open notebooks directly from BigQuery Studio.","Explore a table with Python next to SQL."]
]],
["TensorFlow Enterprise","tensorflow-enterprise/docs","Long-term supported, Google Cloud-optimized TensorFlow distribution.",[
["Long-term support","Security patches and fixes for selected versions for up to 3 years.","Keep a production model on a stable TF version."],
["Optimized performance","Faster reading from Cloud Storage and BigQuery.","Speed up training input pipelines."],
["Packaged images","Available in Deep Learning VMs and containers.","Launch a ready TensorFlow environment."]
]],
["Agent Platform Managed Training","gemini-enterprise-agent-platform/machine-learning/training/overview","Run custom training jobs on managed infrastructure with CPUs, GPUs or TPUs.",[
["Custom training jobs","Train with any framework using prebuilt or custom containers.","Train an XGBoost model on 100 GB of data."],
["Distributed training","Scale training across many machines and accelerators.","Train a large vision model on 64 GPUs."],
["Hyperparameter tuning","Automatically searches for the best hyperparameters.","Find the best learning rate and tree depth."],
["AutoML","Train high-quality models on tabular, image, text or video data without code.","Build a churn model from a CSV with no code."]
]],
["Cloud TPU","tpu/docs","Google's custom AI accelerators for training and serving large models.",[
["TPU generations","Multiple TPU versions tuned for training or inference.","Pick an inference-optimized TPU for serving."],
["TPU Pods and slices","Connect thousands of chips with high-speed interconnect.","Pretrain a large language model."],
["Framework support","Works with JAX, PyTorch/XLA and TensorFlow.","Run a JAX training script on TPUs."],
["GKE integration","Schedule TPU workloads on Kubernetes.","Run TPU training jobs from a GKE cluster."],
["Spot and reserved capacity","Lower-cost preemptible TPUs or guaranteed reservations.","Cut costs on fault-tolerant experiments."]
]],
["Deep Learning Containers","deep-learning-containers/docs","Prebuilt, tested Docker images with ML frameworks and GPU drivers.",[
["Prebuilt framework images","PyTorch, TensorFlow and more, ready to run.","Skip CUDA setup for a training job."],
["Consistent environments","Same image from laptop to GKE to training jobs.","Avoid 'works on my machine' issues."],
["Performance tuning","Images optimized for Google Cloud hardware.","Faster GPU training out of the box."]
]],
["Deep Learning VM Images","deep-learning-vm/docs","Compute Engine images preinstalled with ML frameworks, drivers and tools.",[
["Preinstalled frameworks","Images with PyTorch, TensorFlow and CUDA set up.","Launch a GPU VM ready for training."],
["JupyterLab included","Notebook server available on the VM.","Experiment on a big GPU VM via notebooks."],
["Marketplace launch","Deploy from Cloud Marketplace in a few clicks.","Quick one-off experiments."]
]],
["Experiments & TensorBoard","gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments","Track, compare and visualize ML training runs with managed Experiments and TensorBoard.",[
["Run tracking","Logs parameters, metrics and artifacts for every run.","Compare 20 training runs to pick the best."],
["Managed TensorBoard","Hosted TensorBoard for loss curves and visualizations.","Share training curves with your team."],
["Lineage","Connects datasets, runs and resulting models.","Trace which data produced a deployed model."]
],"formerly Vertex AI Experiments"],
["Neural Architecture Search","gemini-enterprise-agent-platform/machine-learning/training/neural-architecture-search/overview","Automatically searches for the best neural network architecture under accuracy, latency and size limits.",[
["Architecture search","Explores model designs automatically.","Find a fast model for a mobile device."],
["Latency constraints","Optimizes for on-device or serving latency.","Meet a 10 ms inference budget."],
["Prebuilt search spaces","Ready spaces for vision and other tasks.","Start a search without designing one."]
]],
["Ray on Agent Platform","gemini-enterprise-agent-platform/machine-learning/open-source/ray","Managed Ray clusters for scaling Python and ML workloads.",[
["Managed Ray clusters","Create and scale Ray clusters without operating them.","Distributed hyperparameter search with Ray Tune."],
["Ray ecosystem","Use Ray Data, Train, Tune and Serve.","Preprocess a large dataset in parallel."],
["Platform integration","Register models and connect to BigQuery.","Train on BigQuery data with Ray."]
]],
["Agent Platform Pipelines","gemini-enterprise-agent-platform/machine-learning/pipelines/introduction","Serverless orchestration of ML workflows built with Kubeflow Pipelines or TFX.",[
["Serverless pipelines","Runs pipeline steps without managing a cluster.","Automate data prep, training and evaluation."],
["Reusable components","Prebuilt Google Cloud pipeline components.","Add a BigQuery export step in one line."],
["Metadata and lineage","Tracks artifacts and runs automatically.","Audit which pipeline run built a model."],
["Scheduling","Run pipelines on a schedule or trigger.","Retrain weekly when new data arrives."]
],"formerly Vertex AI Pipelines"],
["Agent Platform Inference","gemini-enterprise-agent-platform/machine-learning/predictions/get-predictions","Serve models for online (real-time) and batch predictions.",[
["Online prediction endpoints","Low-latency endpoints with autoscaling.","Real-time fraud scoring at checkout."],
["Batch prediction","Score large datasets asynchronously.","Score all customers for churn every night."],
["Traffic splitting","Split traffic across model versions.","Canary a new model on 10% of traffic."],
["Accelerator serving","Serve on GPUs or TPUs.","Host a large open model with GPUs."]
],"formerly Vertex AI Prediction"],
["Feature Store","gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview","Manage, share and serve ML features, backed by BigQuery.",[
["BigQuery-backed features","Uses BigQuery as the offline source of truth.","Define features once in SQL."],
["Online serving","Low-latency feature lookup at prediction time.","Fetch a user's recent activity for a recommendation."],
["Feature sharing","Reuse features across teams and models.","Two teams use the same 'customer lifetime value' feature."],
["Embedding management","Store and serve embeddings with vector search.","Serve item embeddings for similarity."]
],"formerly Vertex AI Feature Store"],
["Model Monitoring","gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview","Detects drift and skew in model inputs and predictions over time.",[
["Drift detection","Alerts when production data drifts from training data.","Notice when customer behavior changes."],
["Training-serving skew","Compares serving data with training data.","Catch a broken feature pipeline."],
["Alerts","Email or Cloud Monitoring notifications.","Page the ML team when drift exceeds a threshold."]
]],
["Model Registry","gemini-enterprise-agent-platform/machine-learning/model-registry/introduction","Central repository to version, organize and deploy ML models.",[
["Versioning","Keep versions and aliases like 'default' or 'champion'.","Roll back to the previous model."],
["Deploy from registry","Push a version straight to an endpoint.","One-click deploy after evaluation."],
["BigQuery ML models","Register BigQuery ML models alongside others.","Serve a SQL-trained model online."]
]],
["AI on Cloud Run & GKE","run/docs/ai","Patterns and tooling to run AI/ML inference and orchestration on Cloud Run and GKE.",[
["GPU on Cloud Run","Serverless GPUs for inference.","Host an open model that scales to zero."],
["GKE AI infrastructure","GPU/TPU node pools, inference gateway and autoscaling.","Serve LLMs at scale with custom control."],
["Inference quickstart","Recommended configs for popular models.","Deploy Gemma on GKE with tested settings."]
]],
["Agent Assist","agent-assist/docs","Real-time AI help for human contact center agents.",[
["Smart reply and suggestions","Suggests responses during live chats.","Agents answer faster with suggested replies."],
["Knowledge assist","Surfaces relevant articles during calls.","Pull up the right policy mid-call."],
["Summarization","Summarizes conversations automatically.","Auto-write post-call notes."],
["Real-time transcription","Transcribes calls as they happen.","Show live captions to agents."]
]],
["Cloud Natural Language","natural-language/docs","Extracts meaning from text with pretrained models.",[
["Entity analysis","Identifies people, places, organizations and more.","Tag companies mentioned in news articles."],
["Sentiment analysis","Scores text as positive, negative or neutral.","Track sentiment in product reviews."],
["Content classification","Sorts text into hundreds of categories.","Auto-categorize support tickets."],
["Syntax analysis","Parses sentences into tokens and grammar.","Build a grammar-aware text tool."],
["Moderation","Flags harmful or sensitive text.","Screen user comments."]
]],
["Conversational AI","conversational-ai/docs","Suite of tools to build virtual agents, automate contact centers and process speech and language.",[
["Virtual agents","Build chat and voice agents with Dialogflow.","A 24/7 booking assistant."],
["Contact center automation","Combine virtual agents, Insights and Agent Assist.","Automate common calls, assist the rest."],
["Speech and language APIs","Speech-to-Text, Text-to-Speech, Natural Language, Translation.","Voice bots in multiple languages."]
]],
["Conversational Agents (Dialogflow CX)","dialogflow/cx/docs","Build advanced chat and voice agents with visual flows and generative AI.",[
["Visual flow builder","Design conversations as state machines.","Model a multi-step insurance claim."],
["Generative playbooks","Define agents with natural-language goals and instructions.","Describe the task instead of building every flow."],
["Data store agents","Answer from websites and documents.","Answer FAQs from your help center."],
["Telephony and channels","Phone, web chat and messaging integrations.","Same agent on phone and website."],
["Versions and environments","Test, stage and release agent versions.","Safely ship agent updates."]
]],
["Dialogflow ES","dialogflow/es/docs","Simpler virtual agent builder based on intents and entities for small to medium use cases.",[
["Intents and entities","Match user phrases to intents and extract parameters.","Detect 'book a table for 4 at 7pm'."],
["Fulfillment","Call webhooks to perform actions.","Check availability in a reservation system."],
["Integrations","Connect to messaging and voice channels.","A simple bot on a website."]
]],
["Customer Experience Insights","contact-center/insights/docs","Analytics on contact center conversations to find trends and improve service.",[
["Topic modeling","Discovers why customers are contacting you.","Find the top 10 call reasons."],
["Sentiment and highlights","Tracks sentiment and key moments.","Spot calls where customers got angry."],
["Quality AI","Scores agent performance against scorecards.","Automate agent quality reviews."],
["BigQuery export","Export insights for custom analysis.","Join call reasons with sales data."]
],"formerly Contact Center AI Insights"],
["Document AI","document-ai/docs","Extracts structured data from documents with OCR and AI processors.",[
["Enterprise OCR","Reads text from scans and images in 200+ languages.","Digitize scanned paper archives."],
["Form and layout parsing","Extracts key-value pairs, tables and layout.","Pull fields out of application forms."],
["Specialized processors","Prebuilt parsers for invoices, receipts, IDs and more.","Automate accounts-payable invoice entry."],
["Custom extractor","Train extraction for your own document types with generative AI.","Extract fields from custom shipping manifests."],
["Human review","Route low-confidence results to people.","Verify uncertain invoice totals."]
]],
["Google Cloud CCaaS","contact-center/ccai-platform/docs","Contact center as a service platform with AI routing, virtual agents and CRM integration.",[
["AI routing","Routes interactions across voice and digital channels.","Send VIP customers to senior agents."],
["Virtual agents","Automate conversations before human handoff.","Handle password resets automatically."],
["Agent tools","Assist human agents during live interactions.","Show customer history from the CRM."],
["Analytics and reporting","Agent performance and customer satisfaction reports.","Track CSAT by team."],
["Mobile SDKs","Embeddable APIs for apps, photo/video sharing and on-device auth.","In-app support with photo upload."]
],"also called CCAI Platform"],
["Speech-to-Text","speech-to-text/docs","Converts audio to text in 125+ languages using Google's speech models.",[
["Real-time streaming","Transcribe live audio as it's spoken.","Live captions for a webinar."],
["Batch transcription","Transcribe long audio files.","Transcribe a podcast archive."],
["Speaker diarization","Labels who spoke when.","Separate interviewer from guest."],
["Model adaptation","Boost recognition of custom words.","Recognize product names correctly."],
["Chirp models","Large universal speech models for high accuracy.","Accurate transcription in many languages."]
]],
["Text-to-Speech","text-to-speech/docs","Turns text into natural-sounding speech in many voices and languages.",[
["Natural voices","Hundreds of voices including high-quality generative voices.","Narrate articles for an audio app."],
["SSML control","Control pronunciation, pauses and emphasis.","Pronounce brand names correctly."],
["Custom voice","Create a unique brand voice.","A recognizable voice for your IVR."],
["Audio formats","Output MP3, WAV and more.","Generate audio for video voiceovers."]
]],
["Cloud Translation","translate/docs","Dynamic translation between 100+ languages using neural and LLM models.",[
["Text translation","Translate text instantly.","Translate product reviews."],
["Document translation","Translate files while keeping formatting.","Translate a PDF manual."],
["Glossaries","Force consistent translations of your terms.","Keep brand names untranslated."],
["Adaptive and custom models","Tune translations with your examples.","Match your legal translation style."]
]],
["Agent Platform Vision","vision-ai/docs","Build and deploy computer vision apps on video streams and images.",[
["Streaming video analytics","Ingest and analyze live camera feeds.","Count people entering a store."],
["Prebuilt models","Occupancy, PPE detection, object detection and more.","Check workers wear hard hats."],
["App builder","Drag-and-drop vision app pipelines.","Build a pipeline without code."],
["Media warehouse","Store and search video by content.","Find footage containing a forklift."]
],"formerly Vertex AI Vision"],
["Cloud Vision API","vision/docs","Pretrained image analysis: labels, text, faces, landmarks, logos and more.",[
["Label detection","Identifies objects and concepts in images.","Auto-tag a photo library."],
["OCR","Detects printed and handwritten text.","Read text from signs or receipts."],
["Safe search","Flags explicit or violent content.","Moderate user uploads."],
["Landmark and logo detection","Recognizes famous places and brands.","Find brand logos in social images."],
["Object localization","Finds and boxes multiple objects.","Locate items in a shelf photo."]
]],
["Live Stream API","livestream/docs","Transcodes live video into streaming formats in real time.",[
["Live transcoding","Converts live input into HLS and DASH.","Stream a sports event to millions."],
["Adaptive bitrate","Multiple quality renditions automatically.","Smooth playback on slow networks."],
["DVR and clips","Rewind and create clips from live streams.","Share a highlight while still live."],
["Encryption","DRM-ready output.","Protect premium content."]
]],
["Transcoder API","transcoder/docs","Converts video files into formats optimized for web and mobile delivery.",[
["Batch transcoding","Convert uploaded files into streaming formats.","Prepare a video library for streaming."],
["Job templates","Reusable output configurations.","Same output presets for every upload."],
["Overlays and thumbnails","Add watermarks and generate thumbnails.","Watermark videos with your logo."],
["Encryption","Content protection for outputs.","DRM-encrypted on-demand video."]
]],
["Video Intelligence API","video-intelligence/docs","Analyzes video to detect objects, scenes, text and more.",[
["Label detection","Identifies entities across shots and frames.","Make a video library searchable."],
["Shot change detection","Finds scene boundaries.","Auto-split videos into chapters."],
["Explicit content detection","Flags adult content.","Moderate user-uploaded videos."],
["Text and logo detection","Reads on-screen text and brand logos.","Measure sponsor logo screen time."],
["Object tracking","Follows objects across frames.","Track cars in traffic footage."]
]],
["Video Stitcher API","video-stitcher/docs","Inserts ads into video streams on the server side for seamless playback.",[
["Server-side ad insertion","Stitches ads into the stream itself.","Ads that ad blockers can't remove."],
["Live and VOD","Works for live streams and on-demand video.","Monetize a live news stream."],
["Ad tracking","Reports ad impressions and events.","Report ad views to advertisers."],
["Slates","Fallback content when no ad is available.","Show a brand slate during empty breaks."]
]],
["Model Armor","model-armor","Screens prompts and responses of AI apps for security and safety risks.",[
["Prompt injection detection","Detects jailbreaks and injection attempts.","Block a user trying to override system instructions."],
["Sensitive data protection","Finds and redacts PII in prompts and outputs.","Stop credit card numbers from reaching the model."],
["Harmful content filters","Screens for hate, harassment and dangerous content.","Keep a public chatbot safe."],
["Malicious URL detection","Flags harmful links.","Stop a bot from sharing phishing links."],
["Model-agnostic","Works with any model, on any cloud.","Protect an app that uses several LLMs."]
]]
]});
