// Plain-language overview for each role.
// WHY(roleId, { why, analogy, inputs[], outputs[], stages:[[name, what, why]], with:[roleIds] })

WHY("beginner",{
why:"Every app you use, from streaming to banking, runs on computers somewhere. The cloud lets companies rent those computers, storage and ready-made services instead of buying and running their own. Every cloud job builds on the same few basic ideas, so you start here.",
analogy:"The cloud is like renting a fully equipped kitchen by the hour instead of building your own restaurant.",
inputs:["Curiosity","A free cloud account"],
outputs:["Understanding of the basics","A first app on the internet","A role to aim for"],
stages:[
["Understand the idea","What the cloud is and how you pay for it.","So the rest makes sense and you never get a surprise bill."],
["Learn the building blocks","Computers, storage, networks, databases and who's allowed to use them.","Every role uses these same five pieces in different ways."],
["Try it hands-on","Deploy a tiny app, then delete it.","Doing it once makes everything you read afterward click."],
["Pick a direction","Read a few role pages and choose one.","The cloud is huge; a role tells you what to focus on."]],
with:["cloud-engineer","data-analyst","backend-developer"]});

WHY("data-engineer",{
why:"Companies collect data in dozens of places: apps, websites, sales tools, sensors. On its own it's messy, scattered and hard to trust. Data engineers bring it together and clean it, so analysts, dashboards and AI can use one reliable version.",
analogy:"Like a water utility: collect water from many sources, clean it, and pipe it reliably to every tap in the city.",
inputs:["App databases","Website and app events","Files from partners","SaaS tools like Salesforce"],
outputs:["Clean, trusted tables","Fresh data for dashboards","Training data for AI"],
stages:[
["Collect","Pull data in from databases, files and live event streams.","If data stays in separate systems, nobody can see the full picture."],
["Store","Land raw data in a lake or warehouse.","Keeping the raw copy means you can fix mistakes and reprocess later."],
["Clean and shape","Fix errors, remove duplicates, join sources, build tidy tables.","Bad data leads to wrong decisions; clean data builds trust."],
["Automate","Schedule pipelines to run on their own, with retries.","Data has to refresh every day or minute without someone pressing a button."],
["Check and govern","Test quality, track where data came from, control who sees it.","People only use data they trust, and some data must stay private."]],
with:["data-analyst","data-scientist","ml-engineer","database-engineer"]});

WHY("data-analyst",{
why:"Businesses make decisions every day: what to stock, where to spend, what's working. Data analysts turn numbers into clear answers, so those decisions are based on evidence instead of guesses.",
analogy:"Like a detective for the business: gather clues from data, find what happened and why, then explain it clearly.",
inputs:["Clean tables from data engineers","Business questions from managers"],
outputs:["Dashboards","Reports and insights","Recommendations"],
stages:[
["Understand the question","Talk to stakeholders to learn the real decision behind the request.","The right answer to the wrong question wastes everyone's time."],
["Query the data","Write SQL to pull and combine the numbers.","Answers come from data, not opinions."],
["Define the metrics","Agree on exactly what 'revenue' or 'active customer' means.","If two teams count differently, nobody trusts either number."],
["Visualize","Build charts and dashboards people can explore.","A good chart shows in seconds what a table hides."],
["Explain and recommend","Tell the story: what happened, why, and what to do next.","Insights only matter when they change a decision."]],
with:["data-engineer","data-scientist","finops-analyst"]});

WHY("data-scientist",{
why:"Some business questions can't be answered by counting: Which customers will leave? How much will we sell next month? Does the new design work better? Data scientists use statistics and machine learning to predict, explain and test.",
analogy:"Like a weather forecaster for the business: study past patterns to predict what's coming, and say how sure you are.",
inputs:["Clean historical data","A business problem"],
outputs:["Predictions and forecasts","Experiment results","Models handed to ML engineers"],
stages:[
["Frame the problem","Turn a business goal into a question data can answer.","A clear question decides what data and method you need."],
["Explore the data","Look at patterns, gaps and outliers.","Understanding the data prevents misleading results."],
["Build a model","Engineer features and train models, starting simple.","Models find patterns too complex for rules or spreadsheets."],
["Evaluate honestly","Test on data the model hasn't seen.","A model that only works on old data is useless in real life."],
["Explain and hand off","Share what drives predictions and pass the model on for production.","People act on results they understand."]],
with:["data-engineer","ml-engineer","data-analyst"]});

WHY("ml-engineer",{
why:"A model that works in a notebook doesn't help anyone until it runs reliably in a real product, every day, for millions of requests. ML engineers build the factory that trains, ships and watches models in production.",
analogy:"If a data scientist invents a recipe, the ML engineer builds the kitchen that cooks it perfectly a million times a day.",
inputs:["Trained models or code from data scientists","Fresh data"],
outputs:["Live prediction APIs","Automated retraining","Monitoring and alerts"],
stages:[
["Package","Put the model and its code in a container.","It must run the same way everywhere."],
["Automate training","Pipelines retrain the model on new data.","The world changes; models go stale without retraining."],
["Deploy","Serve the model as an API, releasing new versions safely.","Users need fast, reliable predictions, and bad versions must roll back quickly."],
["Monitor","Watch accuracy, drift, speed and cost.","Models fail silently. Without monitoring you won't know until customers complain."],
["Optimize","Right-size GPUs and cut latency.","AI compute is expensive; efficiency keeps products affordable."]],
with:["data-scientist","ai-engineer","devops-sre","platform-engineer"]});

WHY("ai-engineer",{
why:"Large language models like Gemini, GPT and Claude can write, summarize and reason, but on their own they don't know your company's data or how to take actions safely. AI engineers turn them into reliable products: assistants, document search and agents that get real work done.",
analogy:"Like hiring a brilliant new employee: give them the company handbook (your data), the right tools, clear instructions and supervision.",
inputs:["Foundation models","Company documents and data","Business tasks to automate"],
outputs:["AI assistants and chatbots","Agents that use tools","Measured quality and safety"],
stages:[
["Choose a model","Compare models on real examples for quality, speed and cost.","The best model for one job is often overkill or too weak for another."],
["Give it knowledge","Connect your documents with retrieval (RAG).","So answers come from your facts, not the model's guesses."],
["Give it tools","Let it call APIs and take actions, as an agent.","Answering is useful; getting things done is more useful."],
["Evaluate","Test on real questions after every change.","AI can be confidently wrong; tests catch it before users do."],
["Guard and run","Add safety checks, permissions, monitoring and cost limits.","AI that leaks data or misbehaves destroys trust fast."]],
with:["ml-engineer","backend-developer","security-engineer","data-engineer"]});

WHY("database-engineer",{
why:"Almost every app depends on a database. If it's slow, the app is slow; if it loses data, the business loses money and trust. Database engineers keep data fast, safe, consistent and always available.",
analogy:"Like the librarian and vault keeper in one: organize everything so it's found instantly, and make sure nothing is ever lost.",
inputs:["App requirements","Data volumes and traffic","Existing databases to migrate"],
outputs:["Fast, well-designed databases","Backups and failover","Smooth migrations"],
stages:[
["Design","Choose the right database and design tables and keys.","Good design avoids slow queries and painful rewrites later."],
["Tune","Find slow queries and add indexes.","Seconds of delay add up to unhappy users and higher costs."],
["Protect","Set up backups, point-in-time recovery and high availability.","Hardware fails and people make mistakes; data must survive both."],
["Secure","Control access, encrypt and audit.","Databases hold the most sensitive information a company has."],
["Migrate and scale","Move databases to the cloud and grow them without downtime.","Businesses grow, and the database must keep up."]],
with:["backend-developer","data-engineer","cloud-engineer"]});

WHY("cloud-architect",{
why:"A cloud provider offers hundreds of services. Picking the wrong ones, or connecting them badly, leads to outages, security holes and huge bills. Cloud architects design the whole system so it's reliable, secure and affordable before anyone builds it.",
analogy:"Like a building architect: draw the plans, choose materials and make sure it won't fall down, before the builders start.",
inputs:["Business goals","Requirements: users, data, security, budget"],
outputs:["Architecture designs and diagrams","Service choices with trade-offs","Standards teams follow"],
stages:[
["Understand needs","Learn the goals, constraints and what must never fail.","Designs that ignore real constraints fail in production."],
["Design","Choose services and how they connect.","The right building blocks save years of rework."],
["Plan for failure","Add redundancy, backups and disaster recovery.","Everything fails eventually; good design makes it survivable."],
["Secure and govern","Bake in identity, encryption and guardrails.","Adding security later is far harder and riskier."],
["Estimate and guide","Price the design and help teams build it.","A design nobody can afford or understand never ships."]],
with:["cloud-engineer","network-engineer","security-engineer","solutions-architect"]});

WHY("cloud-engineer",{
why:"Designs only matter once someone builds and runs them. Cloud engineers create and maintain the servers, networks, storage and access that everything else runs on, and keep them healthy day after day.",
analogy:"Like the construction crew and building manager: build what the architect designed, then keep the lights, water and locks working.",
inputs:["Architecture designs","Requests from app teams"],
outputs:["Running infrastructure","Automated, repeatable setups","Healthy, patched systems"],
stages:[
["Build with code","Create infrastructure from code (Terraform) instead of clicking.","Code can be reviewed, repeated and rebuilt after a disaster."],
["Control access","Give people and apps exactly the permissions they need.","Too much access is how most breaches happen."],
["Operate","Patch, back up and right-size systems.","Unpatched, unbacked-up systems are accidents waiting to happen."],
["Monitor","Watch health and get alerted to problems.","Find issues before customers do."],
["Fix","Troubleshoot when something breaks.","Every minute of downtime costs money and trust."]],
with:["cloud-architect","network-engineer","devops-sre","security-engineer"]});

WHY("network-engineer",{
why:"Every request between users, apps, databases and offices travels over a network. If the network is slow, insecure or misconfigured, nothing works, no matter how good the apps are. Network engineers design and protect those roads.",
analogy:"Like a city's road and traffic engineer: build the roads, connect the neighborhoods, place traffic lights and keep out intruders.",
inputs:["Office and data center networks","App connectivity needs","Security rules"],
outputs:["Private cloud networks","Connections to offices and other clouds","Fast, protected traffic"],
stages:[
["Plan addresses","Plan IP ranges so networks never collide.","Overlapping addresses make networks impossible to connect later."],
["Build networks","Create private networks, subnets and routes.","Keeps internal systems private and organized."],
["Connect","Link offices, data centers and other clouds.","Most companies run a mix of cloud and on-premises."],
["Route traffic","Set up load balancers, CDNs and DNS.","Users should reach the fastest healthy server."],
["Protect","Run firewalls, WAFs and DDoS defense.","The network is the first line of defense against attacks."]],
with:["cloud-engineer","security-engineer","cloud-architect"]});

WHY("devops-sre",{
why:"Companies want to release new features fast without breaking things. DevOps engineers and SREs automate how software is built, tested and released, and make sure it stays up and recovers quickly when something goes wrong.",
analogy:"Like an airport's operations team: get planes (releases) out on time, safely, and handle any emergency calmly.",
inputs:["Code from developers","Reliability goals"],
outputs:["Automated release pipelines","Reliable running services","Fast incident recovery"],
stages:[
["Automate releases","Every code change is built, tested and deployed automatically.","Manual releases are slow and error-prone."],
["Release safely","Roll out to a small share of users first, roll back fast.","A bad release should hurt a few users for minutes, not everyone for hours."],
["Run containers","Operate apps on Kubernetes or serverless platforms.","Apps need to scale up and down with demand."],
["Observe","Collect metrics, logs and traces; set reliability targets.","You can't fix what you can't see."],
["Respond and learn","Handle incidents and write blameless postmortems.","Every outage should make the system stronger."]],
with:["backend-developer","platform-engineer","cloud-engineer","ml-engineer"]});

WHY("platform-engineer",{
why:"In a big company, dozens of teams all need infrastructure, pipelines and environments. If each builds its own, it's slow, inconsistent and insecure. Platform engineers build one internal platform every team can use with a few clicks.",
analogy:"Like building a shopping mall's shared utilities: every shop gets power, water and security without building their own.",
inputs:["Needs of many development teams","Company standards"],
outputs:["Self-service templates","Shared Kubernetes and pipelines","Built-in guardrails"],
stages:[
["Listen","Find what slows developers down.","A platform nobody needs won't get used."],
["Build golden paths","Create ready-made templates for common apps.","Teams ship in hours instead of weeks."],
["Share infrastructure","Run shared clusters and pipelines.","One well-run platform beats fifty half-run ones."],
["Add guardrails","Enforce security and cost rules automatically.","Safety by default, without slowing anyone down."],
["Measure","Track adoption and time to first deploy.","Prove the platform actually helps."]],
with:["devops-sre","cloud-engineer","security-engineer","backend-developer"]});

WHY("backend-developer",{
why:"When you tap 'Buy' in an app, something has to check your account, charge your card, update inventory and send a receipt. Backend developers build that hidden logic and connect it to databases and other services.",
analogy:"Like the kitchen of a restaurant: customers see the menu (the app), but the backend cooks every order correctly.",
inputs:["Product requirements","Frontend and mobile apps that need data"],
outputs:["APIs","Business logic","Data stored safely"],
stages:[
["Design the API","Decide what the app can ask for and how.","A clear API lets frontend and backend work in parallel."],
["Write the logic","Code the rules: pricing, permissions, workflows.","This is the business itself, expressed in code."],
["Store data","Read and write databases efficiently.","Data must be correct even with thousands of users at once."],
["Handle work in the background","Use queues and events for slow tasks.","Users shouldn't wait for emails or reports to finish."],
["Secure and ship","Add login, protect secrets, deploy and monitor.","Bugs and leaks in the backend affect every user."]],
with:["frontend-mobile-developer","database-engineer","devops-sre","ai-engineer"]});

WHY("frontend-mobile-developer",{
why:"The website or app is the only part of a company most customers ever see. Frontend and mobile developers build screens that are fast, easy to use and work on every device, and connect them to the cloud behind the scenes.",
analogy:"Like a shop's storefront and staff: the welcoming, easy-to-use face of everything behind it.",
inputs:["Designs","APIs from backend developers"],
outputs:["Websites and mobile apps","Fast, accessible experiences"],
stages:[
["Build the screens","Turn designs into working pages and app screens.","This is what users actually touch."],
["Connect to data","Call APIs and show live data.","A pretty screen with no data does nothing."],
["Handle users","Add sign-in, profiles and uploads.","Personal features need secure accounts."],
["Make it fast","Use CDNs, caching and optimized images.","Every extra second loses users."],
["Test and release","Test across browsers and devices, then ship.","Something that works on your phone may break on theirs."]],
with:["backend-developer","devops-sre"]});

WHY("security-engineer",{
why:"Cloud accounts hold a company's most valuable data and systems, and attackers constantly look for mistakes. Security engineers make sure only the right people get in, data is protected, attacks are detected early, and the company can prove it follows the rules.",
analogy:"Like a building's security team: badges and locks, cameras and alarms, and a plan for when something goes wrong.",
inputs:["Cloud environments","Company and legal rules","Threat intelligence"],
outputs:["Secure access","Protected data","Detection and response","Audit evidence"],
stages:[
["Control identity","Least-privilege access, MFA, no long-lived keys.","Stolen credentials are the most common way in."],
["Protect data","Encrypt it, manage keys and secrets, find sensitive data.","A leak can cost millions and customers' trust."],
["Harden","Lock down networks and fix misconfigurations.","Most cloud breaches come from simple misconfigurations."],
["Detect","Collect logs and alert on suspicious activity.","The faster you see an attack, the smaller the damage."],
["Respond and prove","Contain incidents and show compliance to auditors.","Customers and regulators require proof, not promises."]],
with:["cloud-architect","cloud-engineer","network-engineer","devops-sre"]});

WHY("finops-analyst",{
why:"Cloud bills can grow quickly and quietly, because anyone can start resources with a click. FinOps analysts make spending visible, assign it to teams, and find savings, so the company gets the most value for its money.",
analogy:"Like a household budget manager for the company's cloud: track every expense, spot waste, and plan big purchases wisely.",
inputs:["Cloud billing data","Team and product information"],
outputs:["Cost dashboards by team","Savings","Forecasts and budgets"],
stages:[
["Make costs visible","Collect billing data and tag every resource with an owner.","You can't manage costs nobody owns."],
["Allocate","Split costs by team, product and customer.","Teams change behavior when they see their own bill."],
["Optimize","Remove waste, right-size resources, use commitments.","Most companies waste a large share of their cloud spend."],
["Forecast and budget","Predict spend and alert on spikes.","Surprises in the bill hurt more than the amount itself."],
["Build habits","Teach teams to consider cost in designs.","Lasting savings come from culture, not one-time cleanups."]],
with:["cloud-architect","data-analyst","cloud-engineer"]});

WHY("solutions-architect",{
why:"Customers know their business problem but not which of hundreds of cloud services solve it. Solutions architects listen, design a solution, show it working, and help the customer decide with confidence.",
analogy:"Like a trusted guide at a huge hardware store: understand what you're building and pick exactly the right tools.",
inputs:["Customer goals and problems","Their current systems"],
outputs:["Proposed solutions","Cost estimates","Working demos and proofs of concept"],
stages:[
["Discover","Ask questions to understand goals and constraints.","The best solution starts with the real problem."],
["Design","Map the problem to services, comparing options.","Customers need choices with honest trade-offs."],
["Estimate","Price the solution and its value.","Decisions are made on cost and return."],
["Prove it","Build a quick demo or proof of concept.","Seeing it work beats any slide deck."],
["Guide the decision","Answer concerns and plan next steps.","Confidence turns a good idea into a real project."]],
with:["cloud-architect","finops-analyst","ai-engineer"]});
