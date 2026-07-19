import type { Course } from '../types';

/**
 * Google Cloud Digital Leader — Google Cloud's foundational certification.
 * Three domains cover digital transformation, data & AI, and
 * modernization / security / operations.
 * Story frame: the player is Chief Navigator of the Verdant Grid,
 * an archipelago nation rewiring itself with living light.
 */
export const gcpDigitalLeaderCourse: Course = {
  id: 'gcp-cdl',
  title: 'Google Cloud Digital Leader',
  emoji: '🌐',
  tagline: 'Rewire the Verdant Grid: lead an island nation into the cloud.',
  world: {
    name: 'The Verdant Grid',
    heroRole: 'Chief Navigator',
    narratorVoice: 'Terra, voice of the Grid',
  },
  domains: [
    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 1 · DIGITAL TRANSFORMATION WITH GOOGLE CLOUD
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'gcp-d1',
      title: 'Digital Transformation with Google Cloud',
      examWeight: 'Domain 1 · Transformation & core services',
      storyIntro:
        'The old islands run on coal-fired ledger-houses: slow, costly, and blind to their own customers. Terra hums to life: "Transformation is not moving the same machines to new islands — it is learning to sail differently."',
      bossName: 'The Anchor of Legacy',
      bossIntro:
        'A colossal rusted anchor chained to every old ledger-house, whispering "we\'ve always done it this way." It cannot be cut with force — only with a genuine case for change.',
      chapters: [
        {
          id: 'gcp-d1c1',
          title: 'Winds of Transformation',
          storyHook:
            'The island council asks: "Why should we leave the coal-houses at all?" Terra: "Because the sea has changed. Show them what the cloud actually buys — and what it doesn\'t."',
          scenes: [
            {
              narrative:
                'Terra projects two futures: islands that merely relocate their coal-houses, and islands that rebuild around living light — experimenting daily, paying per spark, reaching customers across every sea.',
              concept: {
                tag: 'transformation',
                title: 'Why digital transformation & cloud value',
                explanation:
                  'Digital transformation means using cloud technology to change HOW an organization operates — not just where servers live. Cloud value: shift CapEx to pay-as-you-go OpEx, scale on demand, reach global infrastructure instantly, and — critically — increase the speed of innovation: teams can experiment cheaply, fail fast, and ship faster because infrastructure takes minutes, not months. Total cost of ownership (TCO) includes not just hardware but staff, power, real estate, and opportunity cost.',
                eli10:
                  'It\'s not "move the old piano onto a boat" — it\'s learning that boats let you tour the whole world. You pay per concert instead of owning a concert hall, and you can try a new song every night because the stage sets itself up in minutes.',
                keyPoints: [
                  'Transformation = changing how you operate, not just hosting',
                  'CapEx → OpEx; scale on demand; global reach',
                  'Biggest prize: faster innovation and experimentation',
                  'TCO counts staff, power, and buildings — not just servers',
                ],
              },
            },
            {
              narrative:
                'Some islands cannot move everything at once: laws bind certain vaults to home soil, and older engines must keep turning. Terra sketches bridges between worlds — and a promise about who guards what.',
              concept: {
                tag: 'cloud-models-gcp',
                title: 'Hybrid, multicloud & shared responsibility',
                explanation:
                  'Public cloud runs on Google\'s shared infrastructure; private cloud is dedicated to one organization; hybrid connects on-premises with cloud; multicloud uses more than one public provider. Google\'s Anthos (GKE Enterprise) manages containerized apps consistently across on-prem and multiple clouds. Under shared responsibility, Google secures the infrastructure (hardware, network, physical security); the customer is always responsible for their data, access management, and configuration — the split shifts with the service model (IaaS/PaaS/SaaS).',
                eli10:
                  'Some treasure must stay in the home vault by law, and that\'s fine — build a bridge so home and cloud work together (hybrid), or even shop at two cloud markets at once (multicloud). Anthos is the harbor master who runs your ships the same way in every port. And no matter the port: YOUR treasure chest key stays YOUR job.',
                keyPoints: [
                  'Hybrid = on-prem + cloud connected; multicloud = multiple providers',
                  'Anthos/GKE Enterprise = consistent container management everywhere',
                  'Google secures the infrastructure; you secure data, access, config',
                  'Responsibility split shifts with IaaS → PaaS → SaaS',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d1c1q1',
              type: 'mcq',
              difficulty: 'core',
              prompt:
                'A retailer moves its servers to Google Cloud but changes nothing about how it builds or ships software. According to digital-transformation thinking, what has it achieved?',
              options: [
                'Full digital transformation',
                'A hosting change — real transformation means changing how the organization operates and innovates',
                'Multicloud strategy',
                'Nothing at all; the move is worthless',
              ],
              correctIndex: 1,
              conceptTag: 'transformation',
              explanation:
                'Lift-and-shift can be a sensible first step (cost, reliability), but transformation\'s real value is operating differently — faster experiments, data-driven decisions, new capabilities.',
              eli10:
                'They put the old piano on a boat but still only play at home. The boat can tour the world — that\'s the actual point.',
            },
            {
              id: 'gcp-d1c1q2',
              type: 'multi',
              difficulty: 'medium',
              prompt:
                'Which TWO are genuine cloud-value arguments for the island council?',
              options: [
                'Teams can spin up infrastructure in minutes, so experiments and launches happen faster',
                'Pay-as-you-go replaces large upfront hardware purchases',
                'The cloud removes all responsibility for your own data',
                'Cloud guarantees zero cost forever',
              ],
              correctIndices: [0, 1],
              conceptTag: 'transformation',
              explanation:
                'Speed of innovation and the OpEx model are the core value pillars. Data responsibility never transfers, and cost depends entirely on usage and management.',
              eli10:
                'The stage sets itself up in minutes and you pay per concert — both true. But your treasure chest stays your job, and nothing is free.',
            },
            {
              id: 'gcp-d1c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A bank keeps regulated data on-premises but runs its mobile-app backend on Google Cloud AND its analytics on another provider. A consultant calls this "pure multicloud". What\'s the precise description?',
              options: [
                'Pure multicloud — on-premises counts as a cloud',
                'Hybrid (on-prem + cloud) AND multicloud (two public providers) at the same time — the terms describe different dimensions',
                'Private cloud only',
                'This architecture is not allowed',
              ],
              correctIndex: 1,
              conceptTag: 'cloud-models-gcp',
              explanation:
                'Gotcha: hybrid describes the on-prem↔cloud connection; multicloud describes using multiple public providers. They\'re orthogonal — this bank is both.',
              eli10:
                'Home vault plus TWO cloud markets: the home-vault bridge makes it hybrid, the two markets make it multicloud. Both words, both true.',
            },
            {
              id: 'gcp-d1c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A company wants to run containerized apps identically across on-premises datacenters, Google Cloud, and another provider — one management plane. Which Google offering targets exactly that?',
              options: [
                'Cloud Storage',
                'Anthos (GKE Enterprise)',
                'BigQuery',
                'Google Sheets',
              ],
              correctIndex: 1,
              conceptTag: 'cloud-models-gcp',
              explanation:
                'Anthos/GKE Enterprise is Google\'s hybrid- and multicloud platform for running and governing Kubernetes workloads consistently everywhere.',
              eli10:
                'The harbor master who runs your ships by the same rules in every port — home port and foreign ones alike.',
            },
          ],
        },
        {
          id: 'gcp-d1c2',
          title: 'Choosing Your Vessel (Compute Options)',
          storyHook:
            'The shipwright presents five hulls: raw longships you crew yourself, container fleets with an admiral, self-sailing skiffs, and message-in-a-bottle spells. Terra: "The right hull depends on how much sailing you want to do yourself."',
          scenes: [
            {
              narrative:
                'First the heavy hulls: Compute Engine longships you fully crew, and GKE — a disciplined admiral commanding fleets of container-crates across the waves.',
              concept: {
                tag: 'gcp-compute',
                title: 'Compute Engine & GKE',
                explanation:
                  'Compute Engine provides virtual machines (IaaS): full control over OS and software, and the most management burden — the natural first stop for lift-and-shift migrations. Google Kubernetes Engine (GKE) is managed Kubernetes for orchestrating containerized applications: scaling, healing, and rolling out fleets of containers, with Google managing the control plane. Choose VMs for legacy/full-control needs; choose GKE when you\'re invested in containers and microservices at scale.',
                eli10:
                  'Compute Engine: your own longship — sail anywhere, but you swab the decks and patch the hull. GKE: an admiral who commands hundreds of identical crate-ships for you — you just say where the fleet should go.',
                keyPoints: [
                  'Compute Engine = VMs, full control, you manage the OS',
                  'Natural landing zone for lift-and-shift',
                  'GKE = managed Kubernetes for container fleets',
                  'Google runs the GKE control plane; you define the workloads',
                ],
              },
            },
            {
              narrative:
                'Then the light hulls: skiffs that sail themselves and vanish when idle (Cloud Run), bottle-spells that fire on events (Cloud Functions), and the old reliable ferry line (App Engine).',
              concept: {
                tag: 'gcp-serverless',
                title: 'Cloud Run, Cloud Functions & App Engine',
                explanation:
                  'Cloud Run runs any container serverlessly: no cluster to manage, automatic scaling — including to zero — and pay only while requests are served. Cloud Functions is event-driven functions-as-a-service: small pieces of code triggered by events (file uploads, messages, HTTP). App Engine is Google\'s original PaaS for deploying application code directly. The serverless spectrum trades control for zero infrastructure management: great for spiky traffic and small teams.',
                eli10:
                  'Cloud Run: a magic skiff that appears when a passenger arrives, multiplies when a crowd shows up, and vanishes (free!) when the dock is empty. Cloud Functions: a spell scroll that fires once each time a bottle washes ashore. App Engine: the trusty ferry line — hand them your cargo and they handle the sailing.',
                keyPoints: [
                  'Cloud Run = serverless containers, scales to zero',
                  'Cloud Functions = event-driven code snippets',
                  'App Engine = PaaS: deploy code, platform runs it',
                  'Serverless: no infra management, pay-per-use, ideal for spiky loads',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d1c2q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each workload to the best-fit Google Cloud compute option.',
              pairs: [
                { left: 'Lift-and-shift a legacy app needing OS control', right: 'Compute Engine' },
                { left: 'Orchestrate 300 microservice containers', right: 'GKE' },
                { left: 'Containerized API with spiky traffic, zero idle cost', right: 'Cloud Run' },
                { left: 'Thumbnail generator triggered by each file upload', right: 'Cloud Functions' },
              ],
              conceptTag: 'gcp-compute',
              explanation:
                'Control → VMs; container fleets → GKE; serverless containers → Cloud Run; event-triggered snippets → Functions.',
              eli10:
                'Your own longship, the admiral\'s fleet, the vanishing skiff, and the spell that fires per bottle.',
            },
            {
              id: 'gcp-d1c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A team picks Compute Engine VMs for a tiny API that gets ~10 requests a day, "to keep things simple". The bill and the patching backlog say otherwise. What was the better fit?',
              options: [
                'More, larger VMs',
                'Cloud Run — it scales to zero between requests, costs nearly nothing at this volume, and there\'s no OS to patch',
                'A dedicated Kubernetes cluster',
                'An on-premises server',
              ],
              correctIndex: 1,
              conceptTag: 'gcp-serverless',
              explanation:
                'Gotcha: "a VM feels simple" but brings 24/7 billing and OS maintenance. Ten requests a day is the canonical scale-to-zero serverless case.',
              eli10:
                'They kept a crewed longship docked all year for ten passengers. The magic skiff appears per passenger and costs nothing while the dock is empty.',
            },
            {
              id: 'gcp-d1c2q3',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Order these compute options from MOST infrastructure management for you to LEAST.',
              items: [
                'Compute Engine (VMs — you patch the OS)',
                'GKE (you define workloads; Google runs the control plane)',
                'App Engine / Cloud Run (deploy code or container; platform runs it)',
                'Cloud Functions (just event-triggered code snippets)',
              ],
              conceptTag: 'gcp-compute',
              explanation:
                'The spectrum runs from full IaaS control down to pure functions — each step trades control for less management.',
              eli10:
                'Crew your own ship → command a fleet through an admiral → ride the ferry → just cast the spell.',
            },
            {
              id: 'gcp-d1c2q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A startup of three engineers expects viral traffic spikes and wants to spend zero time on servers or clusters. Their containerized web app fits best on…',
              options: [
                'Compute Engine with manual scaling scripts',
                'Cloud Run — serverless containers that auto-scale from zero to thousands',
                'A self-managed Kubernetes install on VMs',
                'Bare-metal servers',
              ],
              correctIndex: 1,
              conceptTag: 'gcp-serverless',
              explanation:
                'Container + spiky traffic + tiny team = Cloud Run\'s exact design center. Kubernetes adds power the team doesn\'t need and toil it can\'t afford.',
              eli10:
                'Three sailors shouldn\'t crew a warship. The magic skiff multiplies itself when the crowd arrives.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'gcp-d1b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Anchor of Legacy groans: "Moving to the cloud is too risky — do everything at once or nothing!" Which strategy actually cuts the chain?',
          options: [
            'Big-bang: rewrite and move everything simultaneously',
            'Incremental: lift-and-shift suitable workloads to Compute Engine first, then modernize toward containers and serverless where the value justifies it',
            'Refuse the cloud forever',
            'Move only the office printers',
          ],
          correctIndex: 1,
          conceptTag: 'transformation',
          explanation:
            'Migration is a journey: rehost first where sensible, then re-platform and re-architect selectively. Big-bang rewrites are where transformations go to die.',
          eli10:
            'You don\'t rebuild every boat mid-storm. Sail the seaworthy ones over first, upgrade hulls one by one in the calm harbor.',
        },
        {
          id: 'gcp-d1b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Anchor mutters cloud "truths" as it rusts. Which TWO are TRUE?',
          options: [
            'Cloud Run can scale a service to zero instances when idle',
            'In the cloud, Google becomes responsible for your data and who you grant access to',
            'TCO comparisons should include staff time, power, and real estate — not just hardware',
            'GKE means Google writes your application containers for you',
          ],
          correctIndices: [0, 2],
          conceptTag: 'cloud-models-gcp',
          explanation:
            'Gotcha: data and access responsibility never transfer to the provider, and GKE orchestrates — it doesn\'t author your containers. Scale-to-zero and honest TCO are real.',
          eli10:
            'The vanishing skiff really vanishes, and the true cost of the coal-house includes the stokers\' wages and the building. But your treasure key stays yours, and the admiral commands ships — he doesn\'t build your cargo.',
        },
        {
          id: 'gcp-d1b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'Final pull: a manufacturer must keep factory-floor systems on-site (latency + regulation) but wants cloud analytics, with one consistent way to run containers across both. What severs the Anchor\'s chain?',
          options: [
            'Force everything to the public cloud despite the regulations',
            'A hybrid architecture using Anthos/GKE Enterprise to run and manage containers consistently on-prem and in Google Cloud',
            'Two entirely separate IT teams that never talk',
            'Abandon analytics',
          ],
          correctIndex: 1,
          conceptTag: 'cloud-models-gcp',
          explanation:
            'The requirements — on-site workloads, cloud analytics, consistent container operations — describe Anthos\'s hybrid use case precisely.',
          eli10:
            'Keep the machines on your island as the law requires, do the number-magic in the cloud, and let one harbor master run every ship the same way in both ports.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 2 · DATA & AI
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'gcp-d2',
      title: 'Exploring Data & AI',
      examWeight: 'Domain 2 · Data value & smart analytics',
      storyIntro:
        'Beneath the Grid flow rivers of unread signals: sales, sensors, songs. Terra: "Data is the new current — but only for those who can store it wisely, question it at scale, and teach machines to read its patterns."',
      bossName: 'The Data Kraken',
      bossIntro:
        'A tangle of tentacles, each gripping data in the WRONG store: ledgers in shoeboxes, videos in filing cabinets. Every mismatched tentacle strangles an insight. Untangle it store by store.',
      chapters: [
        {
          id: 'gcp-d2c1',
          title: 'The River of Insight (Data Storage & Analytics)',
          storyHook:
            'The harbormaster drowns in mismatched crates. Terra: "Every kind of cargo has its proper hold. Learn the holds — then learn the great observatory that questions ALL the cargo at once."',
          scenes: [
            {
              narrative:
                'Terra opens the holds: a chest for any object under the sun (Cloud Storage), tidy ledger-books for transactions (Cloud SQL, and world-spanning Spanner), and lightning-shelves for oceans of key-stamped records (Bigtable, Firestore).',
              concept: {
                tag: 'gcp-storage',
                title: 'Choosing the right data store',
                explanation:
                  'Cloud Storage holds unstructured objects (images, video, backups) with classes by access frequency: Standard, Nearline (~monthly), Coldline (~quarterly), Archive (~yearly) — colder is cheaper to store but costlier to access. Cloud SQL is managed relational databases (MySQL/PostgreSQL/SQL Server) for transactional apps; Cloud Spanner adds global scale with strong consistency for planet-scale relational needs. Firestore is a serverless NoSQL document DB (great for mobile/web apps); Bigtable is wide-column NoSQL for huge analytical/operational workloads like time series and IoT.',
                eli10:
                  'A hold for any crate (Cloud Storage — with cheaper, slower back rooms for stuff you rarely touch), neat ledger-books for money-sums that must balance (Cloud SQL — or Spanner when the ledger must live on every continent at once), a doodle-notebook for app scribbles (Firestore), and a colossal sensor-log wall for a million readings a second (Bigtable).',
                keyPoints: [
                  'Cloud Storage = objects; Standard/Nearline/Coldline/Archive classes',
                  'Cloud SQL = managed relational; Spanner = global relational',
                  'Firestore = serverless NoSQL documents (mobile/web)',
                  'Bigtable = wide-column NoSQL for massive time-series/IoT',
                ],
              },
            },
            {
              narrative:
                'Above the holds towers the great observatory: pour in oceans of records and ask questions in the old tongue (SQL); answers return in seconds, with no engines for you to stoke.',
              concept: {
                tag: 'bigquery',
                title: 'BigQuery & the data pipeline',
                explanation:
                  'BigQuery is Google\'s serverless data warehouse: analyze petabytes with standard SQL, no infrastructure to manage, pay for storage plus queries (or flat-rate). It\'s built for analytics (OLAP) — historical trends, dashboards, joins across huge tables — not for transactional app backends (OLTP). Around it: Pub/Sub ingests streaming events reliably; Dataflow processes/transforms streams and batches; Looker visualizes. A data warehouse stores structured, analysis-ready data; a data lake (often Cloud Storage) stores vast raw data in native formats.',
                eli10:
                  'BigQuery is a magic observatory: dump in a mountain of records, ask a question in plain SQL, get the answer in seconds — and you never shovel coal, you just pay per question. Pub/Sub is the conveyor belt of arriving events, Dataflow the sorting machine, Looker the picture-painter. The lake is where raw crates pile up; the warehouse is where cleaned goods sit ready for questions.',
                keyPoints: [
                  'BigQuery = serverless SQL analytics over petabytes',
                  'OLAP (analytics), not OLTP (transactions)',
                  'Pub/Sub ingests events; Dataflow transforms; Looker visualizes',
                  'Data lake = raw (Cloud Storage); warehouse = structured, query-ready',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d2c1q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each dataset to its rightful hold.',
              pairs: [
                { left: 'Product photos and video files', right: 'Cloud Storage' },
                { left: 'Orders and payments for a shop app', right: 'Cloud SQL' },
                { left: 'IoT sensor readings, millions per minute', right: 'Bigtable' },
                { left: 'Years of sales history for SQL analysis', right: 'BigQuery' },
              ],
              conceptTag: 'gcp-storage',
              explanation:
                'Objects to Cloud Storage, transactions to relational Cloud SQL, massive time-series to Bigtable, analytical history to BigQuery.',
              eli10:
                'Crates to the hold, sums to the ledger, sensor floods to the log wall, and old records to the observatory for questioning.',
            },
            {
              id: 'gcp-d2c1q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A team points their mobile app\'s checkout — hundreds of tiny reads/writes per second — directly at BigQuery "since it\'s the fastest database". What\'s wrong?',
              options: [
                'Nothing; BigQuery is a universal database',
                'BigQuery is an analytics warehouse (OLAP), not a transactional backend — checkouts belong in Cloud SQL or Firestore',
                'BigQuery only stores images',
                'Mobile apps cannot use Google Cloud',
              ],
              correctIndex: 1,
              conceptTag: 'bigquery',
              explanation:
                'Gotcha: BigQuery devours huge analytical scans but isn\'t built for high-frequency small transactions. OLTP workloads want Cloud SQL (relational) or Firestore (documents).',
              eli10:
                'The observatory answers "what sold best over ten years?" brilliantly — but you don\'t run a cash register through a telescope.',
            },
            {
              id: 'gcp-d2c1q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Compliance backups must be kept ~10 years and will almost never be read. The cheapest sensible Cloud Storage class?',
              options: ['Standard', 'Nearline', 'Archive', 'A bigger Standard bucket'],
              correctIndex: 2,
              conceptTag: 'gcp-storage',
              explanation:
                'Archive is priced for ~yearly-or-less access: cheapest storage, higher access cost — the pattern of long-term compliance data exactly.',
              eli10:
                'The deep back room: pennies to keep things there, a small fee if you ever fetch one — perfect for boxes you\'ll likely never open.',
            },
            {
              id: 'gcp-d2c1q4',
              type: 'ordering',
              difficulty: 'advanced',
              prompt:
                'Build the classic streaming analytics pipeline in order, from event to dashboard.',
              items: [
                'Devices publish events to Pub/Sub',
                'Dataflow transforms and enriches the stream',
                'Results land in BigQuery',
                'Looker dashboards visualize the insights',
              ],
              conceptTag: 'bigquery',
              explanation:
                'Ingest → process → warehouse → visualize is Google Cloud\'s canonical streaming analytics reference architecture.',
              eli10:
                'Conveyor belt in, sorting machine, observatory shelves, picture-painter on top.',
            },
          ],
        },
        {
          id: 'gcp-d2c2',
          title: 'The Thinking Engines (AI & ML)',
          storyHook:
            'Merchants beg for machines that see, hear, and predict. Terra: "There are three roads to a thinking engine — buy one ready-made, train one on your own cargo, or forge one from raw iron. Choose by your data and your smiths."',
          scenes: [
            {
              narrative:
                'Terra reveals the three roads: shelves of ready-made engines that already see and translate (pre-trained APIs), a guided forge where your own cargo teaches a custom engine (AutoML on Vertex AI), and the deep forge for master smiths building from raw iron (custom training).',
              concept: {
                tag: 'ml-options',
                title: 'Pre-trained APIs vs AutoML vs custom models',
                explanation:
                  'Google offers a spectrum: pre-trained APIs (Vision, Speech-to-Text, Translation, Natural Language) solve common tasks instantly with no training data or ML expertise. AutoML on Vertex AI trains custom models on YOUR labeled data through a guided process — no deep ML expertise required. Custom training on Vertex AI gives ML engineers full control with frameworks like TensorFlow. Choose by uniqueness of the problem, availability of labeled data, and in-house expertise. Vertex AI is the unified platform spanning this whole lifecycle, including generative AI models like Gemini.',
                eli10:
                  'Three roads: buy glasses that already read every language (ready-made APIs), teach a puppy YOUR family\'s tricks with YOUR treats (AutoML — you bring examples, the training is guided), or raise a dragon from an egg (custom models — mighty, but you\'d better be a dragon-trainer).',
                keyPoints: [
                  'Pre-trained APIs: instant, no training data, common tasks',
                  'AutoML/Vertex AI: custom model from your labeled data, guided',
                  'Custom training: full control, needs ML expertise',
                  'Vertex AI = unified ML platform (including generative AI)',
                ],
              },
            },
            {
              narrative:
                'A final warning glows across the Grid: engines learn whatever their cargo teaches — including its rot. And an engine no one can question is an engine no one should trust.',
              concept: {
                tag: 'ml-value',
                title: 'When ML adds value & responsible AI',
                explanation:
                  'ML shines on problems with patterns in large amounts of data: prediction (demand, churn), classification (fraud, defects), and perception (image/speech). It needs quality data — "garbage in, garbage out": biased or poor training data produces biased or poor models. It\'s the wrong tool for problems with little data or simple deterministic rules. Responsible AI principles: fairness (test for bias), explainability (understand why the model decided), privacy (protect training data), and human oversight for consequential decisions.',
                eli10:
                  'The puppy only learns from the treats you show it — feed it moldy examples and it learns moldy tricks. Don\'t use a puppy where a simple rule works ("if older than 18" needs no AI!). And for big decisions about people, a human must be able to ask "WHY did you decide that?" — and overrule it.',
                keyPoints: [
                  'ML fits: patterns + lots of quality data (predict/classify/perceive)',
                  'Garbage in, garbage out — data quality and bias decide everything',
                  'Simple deterministic rules don\'t need ML',
                  'Responsible AI: fairness, explainability, privacy, human oversight',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d2c2q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each need to the right road.',
              pairs: [
                { left: 'Transcribe customer calls to text, starting today', right: 'Pre-trained Speech-to-Text API' },
                { left: 'Classify YOUR products from 50K labeled photos, no ML team', right: 'AutoML on Vertex AI' },
                { left: 'Novel research model, expert ML engineers on staff', right: 'Custom training on Vertex AI' },
                { left: 'One platform to manage the whole ML lifecycle', right: 'Vertex AI' },
              ],
              conceptTag: 'ml-options',
              explanation:
                'Common task → ready API; custom categories with labeled data → AutoML; novel problems with experts → custom; the umbrella platform is Vertex AI.',
              eli10:
                'Buy the glasses, train the puppy with your treats, raise the dragon — all inside one big academy.',
            },
            {
              id: 'gcp-d2c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A team wants ML to decide "customers over 18 may register" — a rule already written in their policy. Verdict?',
              options: [
                'Great use of AI',
                'No ML needed: a simple deterministic rule is cheaper, perfectly accurate, and fully explainable — ML is for patterns, not stated rules',
                'Only a custom deep-learning model can compare numbers',
                'AutoML is required by regulation',
              ],
              correctIndex: 1,
              conceptTag: 'ml-value',
              explanation:
                'Gotcha: ML approximates rules FROM data; when you already know the rule, just code it. Adding ML adds cost, error, and opacity for negative value.',
              eli10:
                'You don\'t train a puppy to check if a number is bigger than 18. You just… check.',
            },
            {
              id: 'gcp-d2c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A loan-approval model trained on decades of biased lending decisions starts rejecting the same groups those decades wronged. Which principle was violated at the root?',
              options: [
                'Elasticity',
                'Fairness — biased training data reproduces (and automates) historical bias; data must be tested and corrected for it',
                'Serverless computing',
                'Data residency',
              ],
              correctIndex: 1,
              conceptTag: 'ml-value',
              explanation:
                'Models learn the world their data describes. Historic bias in, automated bias out — fairness testing, better data, and human oversight are the countermeasures.',
              eli10:
                'The puppy learned tricks from an unfair teacher, so it repeats unfair tricks — faster and at scale. Check what you\'re teaching before you teach it.',
            },
            {
              id: 'gcp-d2c2q4',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Which TWO scenarios are strong candidates for machine learning?',
              options: [
                'Forecasting next month\'s demand from five years of seasonal sales data',
                'Detecting fraudulent transactions among millions by subtle patterns',
                'Converting inches to centimeters',
                'Alphabetizing a customer list',
              ],
              correctIndices: [0, 1],
              conceptTag: 'ml-value',
              explanation:
                'Forecasting and fraud detection are pattern problems in large data — ML\'s sweet spot. Unit conversion and sorting are deterministic one-liners.',
              eli10:
                'Guessing the future from years of clues and spotting sneaky patterns — puppy jobs. Multiplying by 2.54 — calculator job.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'gcp-d2b1',
          type: 'matching',
          difficulty: 'advanced',
          prompt: 'Untangle four of the Kraken\'s tentacles — each grips data in the wrong store. Assign each to its rightful home.',
          pairs: [
            { left: 'Surveillance video archives stuffed in a relational DB', right: 'Cloud Storage (Archive class)' },
            { left: 'Checkout transactions running through the warehouse', right: 'Cloud SQL' },
            { left: 'Ten years of sales analyzed row-by-row in the app DB', right: 'BigQuery' },
            { left: 'Global game leaderboard needing worldwide strong consistency', right: 'Cloud Spanner' },
          ],
          conceptTag: 'gcp-storage',
          explanation:
            'Media objects → object storage; transactions → relational OLTP; analytics → the warehouse; globally consistent relational scale → Spanner.',
          eli10:
            'Videos out of the ledger-book, cash register out of the observatory, history INTO the observatory, and the world-spanning scoreboard onto the ledger that lives on every continent.',
        },
        {
          id: 'gcp-d2b2',
          type: 'mcq',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'The Kraken hisses: "Your ML model is 99% accurate on the data it trained on — ship it to production, no review needed!" Why is this a trap?',
          options: [
            'High training accuracy is always sufficient',
            'Performance on training data says little about new data (overfitting), and consequential decisions still need bias testing and human oversight before shipping',
            '99% is too low; only 100% models may ship',
            'Models may not legally leave the lab',
          ],
          correctIndex: 1,
          conceptTag: 'ml-value',
          explanation:
            'Gotcha: a model can memorize its training set and fail on reality — and accuracy alone says nothing about fairness or failure modes. Evaluate on held-out data, test for bias, keep humans in the loop.',
          eli10:
            'The puppy aced the exact flashcards it studied. That doesn\'t mean it can read NEW cards — and you still check it isn\'t biting anyone before it greets guests.',
        },
        {
          id: 'gcp-d2b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'Final tentacle: a retailer wants live dashboards of in-store sensor streams plus SQL analysis over years of history, with zero infrastructure to manage. Which pipeline slays the Kraken?',
          options: [
            'FTP uploads to a VM running spreadsheets',
            'Pub/Sub → Dataflow → BigQuery, with Looker dashboards on top',
            'Everything in Firestore',
            'Print the sensors\' output and file it',
          ],
          correctIndex: 1,
          conceptTag: 'bigquery',
          explanation:
            'Streaming ingest, managed transformation, serverless warehouse, visualization — the canonical fully-managed analytics stack with nothing to operate.',
          eli10:
            'Conveyor belt, sorting machine, observatory, picture-painter — and nobody has to shovel coal anywhere.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 3 · MODERNIZATION, SECURITY & OPERATIONS
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'gcp-d3',
      title: 'Modernization, Security & Operations',
      examWeight: 'Domain 3 · Infrastructure, trust & running it all',
      storyIntro:
        'The Grid hums with new power — but old hulls still creak, storms still come, and pirates circle. The final voyage: modernize the fleet, harden the harbors, and learn to run it all without burning out the crew.',
      bossName: 'The Chaos Storm',
      bossIntro:
        'A rolling tempest of outages, breaches, and surprise bills — it feeds on unpatched hulls, shared master keys, and teams with no error budget. Sail through it with modernization, defense in depth, and SRE discipline.',
      chapters: [
        {
          id: 'gcp-d3c1',
          title: 'Rebuilding the Fleet (App Modernization)',
          storyHook:
            'The shipwright asks of each old hull: "Patch it? Refit it? Rebuild it?" Terra: "There is no single answer — only the right answer per ship. And the new hulls speak to each other through standard harbors called APIs."',
          scenes: [
            {
              narrative:
                'Terra lays out the migration paths: haul the ship as-is to new waters, swap its engine for a managed one, or redesign the hull entirely for the new sea.',
              concept: {
                tag: 'modernization-paths',
                title: 'Rehost, replatform, refactor',
                explanation:
                  'Migration strategies form a spectrum: rehost ("lift and shift") moves apps unchanged to cloud VMs — fastest, least cloud benefit; replatform ("lift and optimize") makes targeted swaps like moving the database to Cloud SQL or the app into containers; refactor/re-architect redesigns for cloud-native patterns (microservices, serverless) — most effort, most benefit. Modernization typically means moving from monoliths toward containers and microservices, gaining independent deployment, scaling, and resilience per component.',
                eli10:
                  'Three fixes for an old ship: tow it as-is to the new harbor (fast, but it\'s still an old ship), keep the hull but install a modern engine (nice upgrade, modest work), or redesign it into a fleet of small speedboats that sail independently (big job — but now one broken boat doesn\'t strand the whole fleet).',
                keyPoints: [
                  'Rehost = as-is to VMs: fast, least benefit',
                  'Replatform = targeted upgrades (managed DB, containers)',
                  'Refactor = cloud-native redesign: most effort, most benefit',
                  'Monolith → microservices: independent deploys, scaling, resilience',
                ],
              },
            },
            {
              narrative:
                'Between the rebuilt ships stretch standard harbors — every service greets others through the same documented gates. A toll-keeper (Apigee) counts, guards, and even charges for passage.',
              concept: {
                tag: 'apis',
                title: 'APIs & Apigee',
                explanation:
                  'APIs (application programming interfaces) are the standard contracts by which services and partners interact with your systems — the backbone of modernization and of turning capabilities into products. API management (Google\'s Apigee) adds the production necessities: authentication, rate limiting, monitoring, versioning, and even monetization. Well-managed APIs let legacy systems expose modern interfaces without full rewrites.',
                eli10:
                  'An API is a service window with a menu: anyone can order without wandering into your kitchen. Apigee is the doorman at that window — checking membership cards, stopping anyone ordering 10,000 burgers a second, counting every order, and even running the till.',
                keyPoints: [
                  'APIs = standard contracts for services and partners',
                  'They expose capabilities without exposing internals',
                  'Apigee = API management: auth, rate limits, analytics, monetization',
                  'APIs can modernize access to legacy systems without rewrites',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d3c1q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each migration decision to its strategy.',
              pairs: [
                { left: 'Move the ERP VM to Compute Engine unchanged', right: 'Rehost (lift and shift)' },
                { left: 'Same app, but swap self-managed MySQL for Cloud SQL', right: 'Replatform (lift and optimize)' },
                { left: 'Split the monolith into serverless microservices', right: 'Refactor / re-architect' },
                { left: 'Expose the mainframe via a managed REST API', right: 'API-led modernization (Apigee)' },
              ],
              conceptTag: 'modernization-paths',
              explanation:
                'As-is move, targeted component upgrade, full redesign, and API-fronting a legacy core — four rungs of the modernization ladder.',
              eli10:
                'Tow the ship, swap the engine, rebuild as speedboats, or put a service window on the old castle.',
            },
            {
              id: 'gcp-d3c1q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A CTO declares: "We must refactor ALL 200 legacy apps to microservices before touching the cloud — anything less isn\'t real modernization." The flaw?',
              options: [
                'None — full refactoring first is the only path',
                'Strategy should be per-app by value and risk: many apps deliver plenty via rehost/replatform, and blanket rewrites stall transformations for years',
                'Microservices are outlawed in Europe',
                'Legacy apps cannot run in any cloud',
              ],
              correctIndex: 1,
              conceptTag: 'modernization-paths',
              explanation:
                'Gotcha: "refactor everything first" is the classic transformation-killer. Assess each workload; spend refactoring effort where cloud-native benefits actually pay.',
              eli10:
                'Rebuilding all 200 boats into speedboats before anyone sails means nobody sails for five years. Tow the seaworthy ones today; rebuild the ones that truly need it.',
            },
            {
              id: 'gcp-d3c1q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A bank wants partners to build on its payment capabilities — with authentication, per-partner rate limits, and usage analytics. What fits?',
              options: [
                'Emailing CSV files nightly',
                'Managed APIs through Apigee',
                'Giving partners direct database passwords',
                'A shared network drive',
              ],
              correctIndex: 1,
              conceptTag: 'apis',
              explanation:
                'Productizing capabilities for partners with auth, quotas, and analytics is precisely what API management platforms exist for.',
              eli10:
                'A proper service window with a doorman — not handing strangers the kitchen keys or mailing them leftovers.',
            },
            {
              id: 'gcp-d3c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'After splitting a monolith into microservices, one service\'s crash during a flash sale no longer takes the whole shop down, and the checkout team ships daily without waiting for others. Which modernization benefits are these?',
              options: [
                'Cheaper hardware and prettier logos',
                'Fault isolation and independent deployment/scaling per component',
                'Fewer total lines of code',
                'Elimination of all bugs',
              ],
              correctIndex: 1,
              conceptTag: 'modernization-paths',
              explanation:
                'Resilience through isolation and per-service autonomy (deploy, scale) are the headline microservice benefits — bought with added operational complexity.',
              eli10:
                'One speedboat sinking doesn\'t strand the fleet, and each crew sails on its own schedule.',
            },
          ],
        },
        {
          id: 'gcp-d3c2',
          title: 'Guardians of the Grid (Security & Operations)',
          storyHook:
            'Pirates probe the harbors nightly; meanwhile the ops crew drowns in pager-bells. Terra: "Layer the defenses, give each sailor only the keys they need — and run operations like engineers, with error budgets instead of heroics."',
          scenes: [
            {
              narrative:
                'Terra raises the shield-walls layer by layer: identity gates, least-privilege keys, sealed cargo — locked both in the hold and on the waves — and Google\'s own storm-wall absorbing pirate floods.',
              concept: {
                tag: 'gcp-security',
                title: 'IAM, encryption & defense in depth',
                explanation:
                  'Cloud IAM controls who (identity) can do what (role) on which resource — grant least privilege via roles, never blanket ownership. Google Cloud encrypts data at rest by default and in transit; customer-managed encryption keys (CMEK) are available when you must control keys. Defense in depth layers controls: identity, network (VPC, firewalls), application, and data. Google Cloud Armor defends against DDoS and web attacks; Secret Manager stores credentials properly; the shared-responsibility split still applies — misconfigured buckets are on you.',
                eli10:
                  'Many walls, not one: a gatekeeper checks who you are (IAM), each sailor\'s keyring opens only their own doors (least privilege), every crate is locked whether it\'s sitting in the hold or riding a ship (encryption at rest & in transit — Google locks them automatically!), and a giant seawall absorbs pirate wave-attacks (Cloud Armor). Secret notes go in the captain\'s safe (Secret Manager), never taped to the mast.',
                keyPoints: [
                  'IAM: who × role × resource; least privilege always',
                  'Encryption at rest AND in transit by default; CMEK if you need key control',
                  'Defense in depth: identity, network, app, data layers',
                  'Cloud Armor vs DDoS; Secret Manager for credentials',
                ],
              },
            },
            {
              narrative:
                'In the lighthouse, the ops crew learns the engineers\' way: promises measured in numbers, a budget for imperfection, and instruments that see every ship\'s heartbeat.',
              concept: {
                tag: 'sre-ops',
                title: 'SRE: SLI, SLO, SLA & observability',
                explanation:
                  'Site Reliability Engineering (SRE) applies engineering to operations. An SLI is a measured indicator (e.g. fraction of successful requests); an SLO is your internal target for it (99.9% monthly); an SLA is the external contract with consequences (credits) if breached. The error budget (100% minus SLO) licenses risk: while budget remains you ship features; when it\'s spent you slow down and stabilize — aiming for 100% is neither realistic nor economical. Google Cloud Observability (Cloud Monitoring, Logging, Trace) provides the metrics, logs, and alerts to know where you stand.',
                eli10:
                  'The lighthouse keeper\'s wisdom: measure how often ships arrive safely (SLI), promise yourself "999 of every 1000" (SLO), sign a contract with penalties at "995" (SLA). The missing 1-in-1000 is your allowance for trying daring new routes (error budget) — spend it on adventure, but when it\'s gone, sail carefully until it refills. The telescope room (Monitoring/Logging) tells you the count.',
                keyPoints: [
                  'SLI = measurement; SLO = internal target; SLA = external contract',
                  'Error budget = 100% − SLO; spend it on velocity, respect it when gone',
                  '100% reliability is the wrong target — it forbids all change',
                  'Cloud Monitoring/Logging/Trace = the observability toolkit',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'gcp-d3c2q1',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A developer requests the project-wide Owner role "so nothing blocks me later." Under least privilege, the right response?',
              options: [
                'Grant it — convenience first',
                'Grant narrow roles for the actual tasks (e.g. Cloud SQL Client, Storage Object Viewer) and expand only when a concrete need appears',
                'Grant Owner but pinky-promise not to misuse it',
                'Remove all their access as punishment for asking',
              ],
              correctIndex: 1,
              conceptTag: 'gcp-security',
              explanation:
                'Gotcha: broad standing privileges are the breach-amplifier — a stolen Owner credential owns everything. Least privilege caps the blast radius at what the job required.',
              eli10:
                'The new sailor gets keys to their own cabin and workstation — not the master keyring "in case." A pickpocket stealing one key shouldn\'t own the whole harbor.',
            },
            {
              id: 'gcp-d3c2q2',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match the reliability term to its definition.',
              pairs: [
                { left: 'SLI', right: 'The measured indicator (e.g. % successful requests)' },
                { left: 'SLO', right: 'Your internal target for that indicator (99.9%)' },
                { left: 'SLA', right: 'The customer contract with penalties if broken' },
                { left: 'Error budget', right: 'The allowed unreliability you can spend on change' },
              ],
              conceptTag: 'sre-ops',
              explanation:
                'Measurement, internal goal, external promise, and the spend-able gap between perfection and the goal.',
              eli10:
                'The count, your promise to yourself, the signed contract, and your allowance for daring routes.',
            },
            {
              id: 'gcp-d3c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'Leadership demands "100% uptime, no exceptions" as the official SLO. The SRE counter-argument?',
              options: [
                'Accept it; perfection is a mindset',
                '100% forbids all change and is unachievable — a realistic SLO with an error budget balances reliability against the feature velocity the business also needs',
                'Promise 100% but measure nothing',
                'Reliability is marketing\'s problem',
              ],
              correctIndex: 1,
              conceptTag: 'sre-ops',
              explanation:
                'Gotcha: at 100%, every deployment is a violation waiting to happen, so nothing ships — and dependencies (networks, users\' ISPs) break the promise anyway. Error budgets make the reliability/velocity trade explicit.',
              eli10:
                'Promising "no ship will EVER be a minute late" means no ship ever tries a new route — and storms exist regardless. Promise 999-in-1000 and spend the difference on discovery.',
            },
            {
              id: 'gcp-d3c2q4',
              type: 'multi',
              difficulty: 'medium',
              prompt: 'Which TWO are true about encryption on Google Cloud?',
              options: [
                'Data at rest is encrypted by default — no setup required',
                'Data in transit is protected between you and Google services',
                'Encryption must be manually enabled per disk or it\'s off',
                'Encryption makes IAM permissions unnecessary',
              ],
              correctIndices: [0, 1],
              conceptTag: 'gcp-security',
              explanation:
                'Default encryption at rest and in transit is a core platform property. It complements — never replaces — access control: an authorized-but-overprivileged user reads encrypted data just fine.',
              eli10:
                'Crates lock themselves automatically in the hold AND on the waves. But locks don\'t replace the gatekeeper — someone with the right key still walks in.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'gcp-d3b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Chaos Storm strikes: a leaked over-privileged service key, a DDoS flood, and passwords hardcoded in app source. Which layered defense answers all three?',
          options: [
            'One stronger master password for everyone',
            'Least-privilege IAM roles + Cloud Armor for DDoS + Secret Manager for credentials',
            'Turning off logging so attackers learn less',
            'A bigger single firewall and nothing else',
          ],
          correctIndex: 1,
          conceptTag: 'gcp-security',
          explanation:
            'Defense in depth maps each wound to a layer: scoped identities bound the key leak, Cloud Armor absorbs the flood, and Secret Manager gets credentials out of source code.',
          eli10:
            'Small keyrings, the great seawall, and secrets in the captain\'s safe instead of taped to the mast.',
        },
        {
          id: 'gcp-d3b2',
          type: 'ordering',
          difficulty: 'advanced',
          prompt:
            'Chart the modernization voyage for a monolithic legacy app, from first sail to full cloud-native — in the pragmatic order.',
          items: [
            'Rehost: lift and shift onto Compute Engine',
            'Replatform: move the database to Cloud SQL',
            'Containerize services and run them on GKE or Cloud Run',
            'Refactor hot spots into independent microservices with managed APIs',
          ],
          conceptTag: 'modernization-paths',
          explanation:
            'The incremental ladder: get to cloud fast, swap in managed services, containerize, then invest refactoring effort where it pays most.',
          eli10:
            'Tow the ship over, install the modern engine, pack the cargo into standard crates, then rebuild the busiest decks as speedboats.',
        },
        {
          id: 'gcp-d3b3',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'As the Storm clears, it howls four operational "truths". Which TWO are TRUE?',
          options: [
            'An SLA is the external contract; an SLO is your stricter internal target',
            'A spent error budget means pausing risky launches and focusing on stability',
            'Google configures your IAM permissions for you under shared responsibility',
            'SRE\'s goal is 100% reliability at any cost',
          ],
          correctIndices: [0, 1],
          conceptTag: 'sre-ops',
          explanation:
            'Gotcha: IAM configuration is squarely the customer\'s duty, and SRE explicitly rejects 100% as a goal. The SLA/SLO distinction and error-budget discipline are the real doctrine.',
          eli10:
            'The signed contract is looser than your private promise, and when the allowance is spent you sail carefully — both true. But nobody else assigns your keyrings, and no honest lighthouse keeper promises zero late ships forever.',
        },
      ],
    },
  ],
};
