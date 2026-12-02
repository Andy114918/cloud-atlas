/* ---------- Gemini Enterprise Agent Platform ---------- */
F("ai--gemini-enterprise-agent-platform","model-garden","Browse, test and deploy Google, partner and open models from one catalog.",
["You're choosing a model for a task","You want open models like Gemma or Llama hosted for you"],
"Text, images, video, audio, code depending on the model.",
"Model selection and comparison.",
["Pick a model for summarizing tickets",["Open Model Garden and filter by summarization.","Try Gemini Flash and an open model on 10 sample tickets.","Compare quality, speed and price.","Deploy the winner or call it through the API."]]);

F("ai--gemini-enterprise-agent-platform","generative-ai-apis","Call Gemini and other models from code for text, chat, images, video and reasoning.",
["Adding AI features to an app","Processing documents, images or audio with AI"],
"Prompts with text, PDFs, images, audio, video.",
"Summarization, extraction, classification, generation, Q&A, coding.",
["Invoice summary API",["Install the Google Gen AI SDK.","Send a PDF invoice and ask for vendor, total and due date as JSON.","Validate the JSON schema.","Wrap it in a Cloud Run endpoint."]]);

F("ai--gemini-enterprise-agent-platform","model-tuning","Adapt a model to your style or task using your own examples.",
["Prompting alone doesn't reach the quality you need","You have hundreds of good input/output examples"],
"Labeled prompt-response pairs (JSONL).",
"Specialized classification, extraction, brand-tone generation.",
["Tune a support reply model",["Export 500 past tickets with the best agent replies.","Format them as JSONL prompt/response pairs.","Start a supervised tuning job.","Compare tuned vs. base model on held-out tickets."]]);

F("ai--gemini-enterprise-agent-platform","evaluation-service","Measure model and agent quality with automatic and model-based metrics.",
["Before changing a prompt or model in production","Comparing two models or agents"],
"Test sets of prompts, expected answers and outputs.",
"Quality evaluation, regression testing.",
["Prompt regression test",["Build a set of 50 test questions with good answers.","Run old and new prompts through the evaluation service.","Compare groundedness and correctness scores.","Ship only if the new prompt scores higher."]]);

F("ai--gemini-enterprise-agent-platform","provisioned-throughput","Reserve model capacity for steady, predictable performance.",
["High, steady production traffic","Strict latency requirements"],
"Any model requests.",
"Production capacity planning.",
["Reserve capacity for peak season",["Measure peak tokens per second.","Buy provisioned throughput for that level.","Route production calls to it.","Let overflow use pay-as-you-go."]]);

F("ai--gemini-enterprise-agent-platform","agent-observability","See every step, tool call and model call an agent makes.",
["Agents behave unexpectedly","You need audit trails for agent actions"],
"Agent traces, logs, metrics.",
"Debugging, performance analysis.",
["Debug a wrong answer",["Open the agent's trace for the failing conversation.","Find the tool call that returned bad data.","Fix the tool's query.","Re-run and compare traces."]]);

/* ---------- Vector Search ---------- */
F("ai--vector-search","ann-search-at-scale","Find the most similar items among billions in milliseconds.",
["Large catalogs or document sets","Low-latency semantic search or recommendations"],
"Embeddings of text, images, products, users.",
"Similarity search, recommendations, RAG retrieval.",
["Visual product search",["Create image embeddings for all product photos.","Build a Vector Search index.","Deploy it to an endpoint.","Query with a user's photo embedding and return the top 10 matches."]]);

F("ai--vector-search","hybrid-search","Combine meaning-based and keyword-based matching.",
["Users search with exact terms like part numbers and also with descriptions"],
"Dense and sparse embeddings.",
"Search relevance.",
["Parts catalog search",["Create dense embeddings and keyword sparse vectors for each part.","Index both.","Query 'waterproof connector PX-200'.","Compare results with dense-only search."]]);

F("ai--vector-search","filtering","Limit search results by attributes like category or stock.",
["Results must respect business rules"],
"Embeddings plus metadata tags.",
"Filtered retrieval.",
["Only in-stock items",["Add a stock tag to each vector.","Query with a restriction on in_stock = true.","Confirm out-of-stock items never appear.","Add a category filter next."]]);

F("ai--vector-search","streaming-updates","Add or update vectors in near real time.",
["Catalogs or documents change often"],
"New and changed embeddings.",
"Fresh retrieval.",
["New listings searchable instantly",["Create an index with streaming updates.","Upsert a new item's vector when it's listed.","Search for it seconds later.","Delete a sold item's vector."]]);

/* ---------- RAG Engine ---------- */
F("ai--rag-engine","data-ingestion","Import documents from Cloud Storage, Drive and other sources into a knowledge base.",
["You want a chatbot that answers from your own documents"],
"PDFs, Docs, HTML, text, slides.",
"Knowledge base creation.",
["HR policy bot, step 1",["Put HR policy PDFs in a Cloud Storage folder.","Create a RAG corpus.","Import the folder.","Check the file count in the corpus."]]);

F("ai--rag-engine","chunking-and-embedding","Split documents into passages and create embeddings automatically.",
["Documents are long and must be searched by passage"],
"Long text documents.",
"Retrieval preparation.",
["Tune chunk size",["Import with 512-token chunks.","Ask 10 test questions.","Re-import with 1,024-token chunks.","Keep the setting that answers better."]]);

F("ai--rag-engine","pluggable-vector-stores","Use the managed store or bring Vector Search, AlloyDB, Pinecone and others.",
["You already have a vector database","You need specific scale or cost"],
"Embeddings.",
"Architecture choice.",
["Use Vector Search as the store",["Create a Vector Search index.","Create the RAG corpus pointing at it.","Import documents.","Query through RAG Engine as usual."]]);

F("ai--rag-engine","retrieval-for-grounding","Fetch the most relevant passages and give them to Gemini to ground its answer.",
["Answers must come from your documents, with less hallucination"],
"Questions plus document passages.",
"Grounded Q&A.",
["HR policy bot, step 2",["Ask Gemini a question with the RAG corpus as a retrieval tool.","Show the passages it used.","Display answers with citations.","Test questions the documents don't cover and confirm it says so."]]);

/* ---------- Document AI ---------- */
F("ai--document-ai","enterprise-ocr","Read printed and handwritten text from scans and photos.",
["You have scanned paper, faxes or image PDFs"],
"Scanned PDFs, TIFFs, photos of documents.",
"Text extraction, digitization.",
["Make scanned archives searchable",["Upload scanned PDFs to Cloud Storage.","Run them through the OCR processor in batch.","Save extracted text to BigQuery.","Search the text with SQL."]]);

F("ai--document-ai","form-and-layout-parsing","Extract key-value pairs, checkboxes, tables and document structure.",
["Forms with fields like Name, Date, Amount","Documents with tables you need as rows"],
"Forms, applications, reports with tables.",
"Structured data extraction.",
["Digitize intake forms",["Create a Form Parser processor.","Send a filled form.","Map extracted fields to database columns.","Load results into Cloud SQL."]]);

F("ai--document-ai","specialized-processors","Prebuilt extractors for invoices, receipts, IDs, bank statements and more.",
["Your documents are common business types"],
"Invoices, receipts, IDs, pay slips, W-2s.",
"Accounts payable, expense processing, KYC.",
["Automate invoice entry",["Create an Invoice Parser processor.","Send vendor invoices.","Read supplier, total, tax and line items.","Push them into your accounting system."]]);

F("ai--document-ai","custom-extractor","Train extraction for your own document types, often with few examples using generative AI.",
["Your documents are unique: manifests, lab reports, custom contracts"],
"Your own document types.",
"Custom field extraction.",
["Extract fields from lab reports",["Create a Custom Extractor.","Define fields: patient ID, test, result, unit.","Label a handful of samples.","Evaluate accuracy and deploy."]]);

F("ai--document-ai","human-review","Send low-confidence extractions to a person to check.",
["Errors are costly: payments, healthcare, legal"],
"Extraction results with confidence scores.",
"Quality control.",
["Review uncertain invoice totals",["Set a confidence threshold of 0.8 on totals.","Route lower-confidence documents to a review queue.","Have a reviewer correct values.","Use corrections to improve the processor."]]);
