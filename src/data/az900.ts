import type { Course } from '../types';

/**
 * Microsoft Azure Fundamentals (AZ-900).
 * Three domains mirror the real exam's skill areas and weights.
 * Story frame: the player is the newly crowned Cloud Steward of the
 * Sapphire Realm, a kingdom migrating from creaking on-premises keeps
 * to castles in the sky.
 */
export const az900Course: Course = {
  id: 'az-900',
  title: 'Azure Fundamentals (AZ-900)',
  emoji: '💠',
  tagline: 'Lift the Sapphire Realm into the sky, one castle at a time.',
  world: {
    name: 'The Sapphire Realm',
    heroRole: 'Cloud Steward',
    narratorVoice: 'Zephyr, herald of the azure sky',
  },
  domains: [
    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 1 · CLOUD CONCEPTS
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'az-d1',
      title: 'Describe Cloud Concepts',
      examWeight: 'Domain 1 · 25–30% of the exam',
      storyIntro:
        'The Realm\'s stone keeps are cracking: servers rust in basements, and every festival crashes the ticket scrolls. Zephyr descends: "Before you build castles in the sky, understand WHY the sky — and who guards what up there."',
      bossName: 'The Basement Wyrm',
      bossIntro:
        'An ancient serpent coiled around the old server basements, whispering "buy more hardware, sign more capital, wait more months." Defeat it with the economics of the sky.',
      chapters: [
        {
          id: 'az-d1c1',
          title: 'Why the Sky? (Cloud Benefits & Economics)',
          storyHook:
            'The treasurer slams the ledger: "We bought servers for the harvest festival that sit idle eleven months a year!" Zephyr: "In the sky, you pay for the wind you catch — not the sails you own."',
          scenes: [
            {
              narrative:
                'Zephyr shows you two ledgers. The old one: huge payments up front for keeps that may never fill (CapEx). The sky ledger: small entries, one per hour of actual use (OpEx), growing and shrinking with the crowds.',
              concept: {
                tag: 'cloud-economics',
                title: 'CapEx vs OpEx & the consumption model',
                explanation:
                  'On-premises IT is capital expenditure (CapEx): big upfront purchases of hardware you must size for peak demand. Cloud is operational expenditure (OpEx): a consumption-based model where you pay only for what you use, when you use it — no upfront cost, no wasted idle capacity, and you can stop paying when you stop using. This shifts spend from prediction to measurement.',
                eli10:
                  'CapEx is buying a whole bus because your family MIGHT take a big trip someday — it mostly sits in the driveway. OpEx is paying for bus tickets only on days you actually travel. If nobody travels, you pay nothing.',
                keyPoints: [
                  'CapEx = big upfront hardware purchases, sized for peak',
                  'OpEx / consumption model = pay-as-you-go for actual usage',
                  'No wasted idle capacity; stop paying when you stop using',
                  'Cloud shifts cost from forecasting to metering',
                ],
              },
            },
            {
              narrative:
                'At the festival, sky-castles multiply as crowds swell and quietly dissolve at dusk. Zephyr names the winds: some castles stand through storms, some stretch, some simply never fall.',
              concept: {
                tag: 'cloud-benefits',
                title: 'High availability, scalability & elasticity',
                explanation:
                  'High availability = the system stays up despite failures (redundancy, measured by SLA uptime like 99.9%). Scalability = capacity can grow to meet demand — vertically (bigger machine) or horizontally (more machines). Elasticity = that scaling happens AUTOMATICALLY, out and back in, tracking demand so you neither crash at peak nor pay for idle at night. Reliability adds recovery from failure; predictability and manageability round out the benefit list.',
                eli10:
                  'Availability: the shop is basically always open. Scalability: you CAN add more checkout lanes. Elasticity: lanes open by themselves when a line forms and close by themselves when it\'s quiet — you never pay for empty lanes.',
                keyPoints: [
                  'High availability = uptime despite failures (SLA %)',
                  'Vertical scaling = bigger machine; horizontal = more machines',
                  'Elasticity = automatic scale out AND back in with demand',
                  'Reliability = recover from failures; DR across regions',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d1c1q1',
              type: 'mcq',
              difficulty: 'core',
              prompt:
                'A startup wants to avoid buying servers upfront and pay only for compute it actually uses each month. Which model is it seeking?',
              options: [
                'Capital expenditure (CapEx)',
                'The consumption-based model (OpEx)',
                'A five-year hardware lease',
                'Peak-capacity provisioning',
              ],
              correctIndex: 1,
              conceptTag: 'cloud-economics',
              explanation:
                'Pay-for-what-you-use is the consumption-based OpEx model — the defining economic shift of cloud computing.',
              eli10:
                'Bus tickets on travel days only — no bus in the driveway.',
            },
            {
              id: 'az-d1c1q2',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each benefit to its scenario.',
              pairs: [
                { left: 'High availability', right: 'Site stays up even when a server fails' },
                { left: 'Elasticity', right: 'Instances auto-add at peak, auto-remove at night' },
                { left: 'Vertical scaling', right: 'Move the database to a bigger machine' },
                { left: 'Horizontal scaling', right: 'Add five more web servers behind a balancer' },
              ],
              conceptTag: 'cloud-benefits',
              explanation:
                'Availability is about surviving failure; elasticity is automatic demand-tracking; vertical grows one machine, horizontal adds machines.',
              eli10:
                'Always-open shop, self-opening checkout lanes, one bigger cart, or more carts.',
            },
            {
              id: 'az-d1c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A colleague says: "We moved to the cloud, so our costs will automatically be lower than on-premises." What\'s the honest correction?',
              options: [
                'True — cloud is always cheaper',
                'Cloud shifts spend to pay-per-use; unmanaged always-on resources can absolutely cost MORE — savings come from right-sizing and elasticity, not from the move itself',
                'Cloud is always more expensive; only prestige justifies it',
                'Costs are identical by regulation',
              ],
              correctIndex: 1,
              conceptTag: 'cloud-economics',
              explanation:
                'Gotcha: the meter cuts both ways. Idle VMs running 24/7 at cloud rates can exceed owned hardware. The savings mechanism is paying for actual use — which requires actually managing usage.',
              eli10:
                'Bus tickets beat owning a bus — unless you leave a ticket meter running all night in your driveway. The meter saves money only if you turn things off.',
            },
            {
              id: 'az-d1c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A ticketing site crashes every on-sale day at 10:00 and wastes money overnight. Which cloud property most directly solves BOTH problems?',
              options: [
                'High availability',
                'Elasticity — automatic scale-out at the rush, automatic scale-in after',
                'Vertical scaling scheduled manually',
                'Buying more on-prem servers',
              ],
              correctIndex: 1,
              conceptTag: 'cloud-benefits',
              explanation:
                'The crash is under-capacity at peak; the waste is over-capacity off-peak. Elasticity addresses both automatically — availability alone wouldn\'t stop the overnight waste.',
              eli10:
                'Self-opening, self-closing checkout lanes fix the stampede AND the empty-lane bill.',
            },
          ],
        },
        {
          id: 'az-d1c2',
          title: 'The Three Kingdoms (Service & Deployment Models)',
          storyHook:
            'Three sky-kingdoms offer citizenship: one rents you empty land, one rents furnished workshops, one hands you finished palaces. Zephyr: "Each kingdom splits the chores differently. Know your share before you sign."',
          scenes: [
            {
              narrative:
                'In the first kingdom (IaaS) you get raw sky-land and build everything yourself. In the second (PaaS) the workshop is furnished — you just bring your craft. In the third (SaaS) you simply walk into a finished palace and use it.',
              concept: {
                tag: 'service-models',
                title: 'IaaS vs PaaS vs SaaS & shared responsibility',
                explanation:
                  'IaaS (e.g. Azure Virtual Machines): the cloud provides infrastructure; you manage OS, patches, runtime, and apps — most control, most responsibility. PaaS (e.g. Azure App Service, Azure SQL Database): the platform manages OS and runtime; you bring code and data. SaaS (e.g. Microsoft 365): you just use the finished software. The shared responsibility model: the provider always secures the physical datacenter, network, and hosts; you ALWAYS retain responsibility for your data, accounts, and access management — the split in between moves with the model.',
                eli10:
                  'IaaS: rent an empty plot — you build the house, fix the pipes. PaaS: rent a furnished kitchen — you just cook. SaaS: order at a restaurant — you just eat. But in every case, YOU still guard your own wallet and decide who gets a house key.',
                keyPoints: [
                  'IaaS = VMs: you patch the OS; most control',
                  'PaaS = App Service/managed DBs: platform patches, you bring code',
                  'SaaS = finished software (Microsoft 365)',
                  'Your data, identities, and access are ALWAYS your responsibility',
                ],
              },
            },
            {
              narrative:
                'Zephyr unrolls the map of skies: the public sky shared by all kingdoms, private skies conjured for a single crown, and bridges that let a realm live in both at once.',
              concept: {
                tag: 'deployment-models',
                title: 'Public, private & hybrid cloud',
                explanation:
                  'Public cloud: services delivered over the internet on provider-owned shared infrastructure — no capital purchase, near-unlimited scale. Private cloud: infrastructure dedicated to one organization (self-hosted or hosted) — maximum control, but you buy and maintain it. Hybrid cloud connects the two, letting data and apps span both — common for compliance (keep sensitive data private) or gradual migration. Multi-cloud means using multiple public providers.',
                eli10:
                  'Public sky: a huge shared theme park — cheap tickets, endless rides. Private sky: your own backyard park — total control, but you fix the roller coaster. Hybrid: a gate between your backyard and the theme park so you can use both.',
                keyPoints: [
                  'Public = shared provider infrastructure, pay-as-you-go',
                  'Private = dedicated to one org; control + cost + maintenance',
                  'Hybrid = both, connected (compliance, gradual migration)',
                  'Multi-cloud = multiple public providers',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d1c2q1',
              type: 'matching',
              difficulty: 'core',
              prompt: 'Match the Azure offering to its service model.',
              pairs: [
                { left: 'Azure Virtual Machines', right: 'IaaS' },
                { left: 'Azure App Service', right: 'PaaS' },
                { left: 'Microsoft 365', right: 'SaaS' },
                { left: 'Azure SQL Database (managed)', right: 'PaaS' },
              ],
              conceptTag: 'service-models',
              explanation:
                'VMs hand you infrastructure; App Service and managed SQL are platforms that run your code and data; Microsoft 365 is finished software.',
              eli10:
                'Empty plot, furnished kitchen, restaurant meal — and the managed database is another furnished kitchen.',
            },
            {
              id: 'az-d1c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Your company adopts SaaS email. A manager says: "Great — security is entirely Microsoft\'s problem now." What\'s still YOURS under shared responsibility?',
              options: [
                'Nothing — SaaS means zero customer responsibility',
                'Your data, user accounts and passwords, and who you grant access — those never transfer, even in SaaS',
                'The physical datacenter guards',
                'Patching the email server OS',
              ],
              correctIndex: 1,
              conceptTag: 'service-models',
              explanation:
                'Gotcha: responsibility shrinks with SaaS but never reaches zero. Information, devices, and identities always remain the customer\'s. A phished password is your incident, not Microsoft\'s.',
              eli10:
                'The restaurant cooks and cleans — but your wallet, your house keys, and who you lend them to are still on you.',
            },
            {
              id: 'az-d1c2q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A hospital must keep patient records on dedicated in-house infrastructure for compliance, but wants public-cloud scale for its public website. Which model?',
              options: ['Public only', 'Private only', 'Hybrid cloud', 'Community garden cloud'],
              correctIndex: 2,
              conceptTag: 'deployment-models',
              explanation:
                'Sensitive workloads stay private, elastic workloads go public, connected together — the textbook hybrid scenario.',
              eli10:
                'Keep the medicine cabinet in your own locked backyard; run the visitor carnival in the big theme park; build a gate between them.',
            },
            {
              id: 'az-d1c2q4',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Order the service models from MOST customer management responsibility to LEAST.',
              items: [
                'On-premises (you manage everything)',
                'IaaS (you manage OS and up)',
                'PaaS (you manage apps and data)',
                'SaaS (you manage data and access only)',
              ],
              conceptTag: 'service-models',
              explanation:
                'Each step up the stack hands more chores to the provider, ending with SaaS where only data, identities, and access remain yours.',
              eli10:
                'Build the house → rent the plot → rent the kitchen → order at the restaurant. Fewer chores each step.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'az-d1b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Basement Wyrm hisses: "Keep buying servers for peak load!" Your counter-argument for the seasonal ticket business uses which combination?',
          options: [
            'CapEx purchasing with manual capacity planning',
            'Consumption-based OpEx pricing plus elasticity — capacity tracks demand and cost tracks capacity',
            'A bigger basement',
            'One giant server (vertical scaling) bought upfront',
          ],
          correctIndex: 1,
          conceptTag: 'cloud-economics',
          explanation:
            'The economic answer to spiky demand is pay-per-use plus automatic scaling: no idle fleet, no peak crash, no upfront capital.',
          eli10:
            'Why own a bus fleet for two festival weeks a year? Rent seats that appear for the festival and vanish after.',
        },
        {
          id: 'az-d1b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Wyrm spreads cloud myths. Which TWO statements are TRUE?',
          options: [
            'In every service model, the customer keeps responsibility for their data and identities',
            'Elasticity means manually adding servers before a big event',
            'A private cloud can be MORE expensive than public cloud because you own and maintain the hardware',
            'PaaS requires you to patch the operating system yourself',
          ],
          correctIndices: [0, 2],
          conceptTag: 'service-models',
          explanation:
            'Gotcha: elasticity is by definition automatic, and OS patching in PaaS belongs to the platform (that\'s IaaS\'s chore). The always-yours responsibilities and private cloud\'s cost profile are real.',
          eli10:
            'You always guard your own wallet, and a backyard theme park truly costs more to run than buying tickets. But self-opening lanes are automatic by definition, and the furnished kitchen\'s landlord fixes the oven — not you.',
        },
        {
          id: 'az-d1b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'A retailer runs steady inventory systems on dedicated private infrastructure, bursts its web shop to public cloud each holiday season, and uses SaaS for payroll. The Wyrm demands you name this strategy.',
          options: [
            'Pure public cloud',
            'A hybrid cloud approach combining private, public, and SaaS services',
            'Pure private cloud',
            'An illegal configuration',
          ],
          correctIndex: 1,
          conceptTag: 'deployment-models',
          explanation:
            'Private for steady sensitive systems, public for elastic bursts, SaaS for commodity functions — a classic pragmatic hybrid estate.',
          eli10:
            'Backyard park for the family heirlooms, theme park for the holiday crowds, restaurant for lunch. Perfectly normal — and it has a name: hybrid.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 2 · AZURE ARCHITECTURE & SERVICES
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'az-d2',
      title: 'Azure Architecture & Services',
      examWeight: 'Domain 2 · 35–40% of the exam',
      storyIntro:
        'The sky is chosen. Now you must learn its geography — regions and zones — and the royal services: engines of compute, vaults of storage, roads of networking, and the gatekeepers of identity.',
      bossName: 'The Hydra of Services',
      bossIntro:
        'A many-headed beast — each head a different Azure service shouting its own name. Architects who cannot tell the heads apart are swallowed whole. Name each head truly, and the Hydra bows.',
      chapters: [
        {
          id: 'az-d2c1',
          title: 'Geography of the Sky (Regions & Resources)',
          storyHook:
            'Zephyr unrolls a sky-map dotted with glowing datacenter clusters. "Location decides latency, law, and survival. And every castle you conjure must be filed in the royal registry — or chaos."',
          scenes: [
            {
              narrative:
                'Each glow on the map is a region — a cluster of datacenters. Inside many regions stand three separated strongholds with independent power and water: fall of one leaves the others standing.',
              concept: {
                tag: 'regions-zones',
                title: 'Regions & availability zones',
                explanation:
                  'An Azure region is a geographic area containing one or more datacenters. Availability zones are physically separate locations WITHIN a region — each with independent power, cooling, and networking — protecting against datacenter-level failure. Region pairs (paired regions in the same geography) protect against region-wide disasters and enable geo-redundancy. Choose regions for user proximity (latency), data-residency law, and service availability.',
                eli10:
                  'A region is a city of computer-castles. Availability zones are three fortresses in that city, far enough apart that one fire can\'t touch the others. And every city has a sister city far away, holding copies in case the whole city floods.',
                keyPoints: [
                  'Region = geographic cluster of datacenters',
                  'Availability zones = independent facilities within a region',
                  'Zones survive datacenter failure; paired regions survive disasters',
                  'Pick regions for latency, compliance, and service availability',
                ],
              },
            },
            {
              narrative:
                'In the registry hall, every conjured castle, vault, and road is a "resource," filed into labeled folders, funded by a royal purse, and governed from above.',
              concept: {
                tag: 'resource-hierarchy',
                title: 'Resources, groups, subscriptions & management groups',
                explanation:
                  'Everything you create in Azure is a resource (VM, storage account, database). Resources live in resource groups — logical containers for things that share a lifecycle: deleting the group deletes everything in it, and a resource belongs to exactly one group. Subscriptions are billing and access boundaries containing resource groups. Management groups sit above subscriptions to apply governance (policy, access) across many subscriptions at once. Hierarchy: management group → subscription → resource group → resource.',
                eli10:
                  'Every toy (resource) goes in a labeled toy box (resource group) — dump the box and all its toys go with it. Toy boxes belong to an allowance account (subscription), and the family rules for ALL allowance accounts come from the parents (management group).',
                keyPoints: [
                  'Resource group = lifecycle container; delete group = delete contents',
                  'A resource lives in exactly one resource group',
                  'Subscription = billing + access boundary',
                  'Management groups govern many subscriptions at once',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d2c1q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'You must keep a VM-based app running even if an entire datacenter in the region loses power. What do you use?',
              options: [
                'Two VMs in the same datacenter',
                'VMs spread across availability zones in the region',
                'A bigger single VM',
                'Daily backups alone',
              ],
              correctIndex: 1,
              conceptTag: 'regions-zones',
              explanation:
                'Availability zones are exactly the datacenter-failure boundary: separate power, cooling, and networking within one region.',
              eli10:
                'Put guards in two separate fortresses across the city — one fire can\'t reach both.',
            },
            {
              id: 'az-d2c1q2',
              type: 'ordering',
              difficulty: 'medium',
              prompt: 'Order Azure\'s management hierarchy from TOP to BOTTOM.',
              items: [
                'Management group',
                'Subscription',
                'Resource group',
                'Resource (e.g. a VM)',
              ],
              conceptTag: 'resource-hierarchy',
              explanation:
                'Governance flows down: management groups contain subscriptions, which contain resource groups, which contain resources.',
              eli10:
                'Parents → allowance account → toy box → toy.',
            },
            {
              id: 'az-d2c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A developer deletes the resource group "test-rg" to "clean up a little". What happens to the production database someone accidentally filed in it?',
              options: [
                'Nothing — deletion only removes the empty folder',
                'It is deleted along with EVERYTHING in the group — resource groups delete their contents',
                'Azure moves it to a recycle bin subscription automatically',
                'Databases are immune to group deletion',
              ],
              correctIndex: 1,
              conceptTag: 'resource-hierarchy',
              explanation:
                'Gotcha: a resource group isn\'t a label, it\'s a lifecycle. Deleting it deletes all contained resources — which is why grouping by shared lifecycle (and using resource locks on precious things) matters.',
              eli10:
                'Dumping the toy box dumps every toy inside it — including the priceless one somebody tossed in the wrong box.',
            },
            {
              id: 'az-d2c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'Your company must enforce "resources may only be created in EU regions" across 40 subscriptions. Where do you apply that policy once?',
              options: [
                'On each of the 40 subscriptions by hand',
                'At a management group containing all 40 subscriptions',
                'On every individual resource group',
                'In each VM\'s settings',
              ],
              correctIndex: 1,
              conceptTag: 'resource-hierarchy',
              explanation:
                'Management groups exist precisely for governance at scale: apply policy once at the top and it inherits down to every subscription beneath.',
              eli10:
                'One family rule from the parents covers all forty allowance accounts — no need to tape the rule to each piggy bank.',
            },
          ],
        },
        {
          id: 'az-d2c2',
          title: 'The Royal Services (Compute, Storage, Network, Identity)',
          storyHook:
            'The Hydra\'s heads loom: engines, vaults, roads, and gates. Zephyr: "Learn each head\'s true name and calling, and the beast becomes your servant."',
          scenes: [
            {
              narrative:
                'The engine heads: a raw golem you fully command (VMs), a stage that runs your web plays for you (App Service), spellbooks that fire only when called (Functions), and fleets of crated engines marching in formation (AKS).',
              concept: {
                tag: 'azure-compute',
                title: 'Compute: VMs, App Service, Functions, containers',
                explanation:
                  'Azure Virtual Machines = IaaS servers you fully control (and patch). Azure App Service = PaaS hosting for web apps and APIs — you deploy code, Azure runs it. Azure Functions = serverless: event-driven code that runs on demand, scales to zero, billed per execution — ideal for spiky or occasional work. Containers package apps portably; Azure Kubernetes Service (AKS) orchestrates container fleets, and Azure Container Instances runs single containers without orchestration.',
                eli10:
                  'VM: your own robot — powerful, but you oil it and update it. App Service: a theater that stages your play; you just write the script. Functions: a magic doorbell spell that exists only while someone presses the bell — and costs nothing between rings. AKS: a drill sergeant marching hundreds of crated robots in formation.',
                keyPoints: [
                  'VM = full control, you patch (IaaS)',
                  'App Service = PaaS web hosting; deploy code, platform runs it',
                  'Functions = serverless, event-driven, scale-to-zero, per-execution billing',
                  'AKS = Kubernetes orchestration for container fleets',
                ],
              },
            },
            {
              narrative:
                'Then the vault and road heads — shelves that hold any object at hot, cool, or archive depths; and finally the gate head, who checks every traveler\'s face before any door in the realm opens.',
              concept: {
                tag: 'storage-network-identity',
                title: 'Storage tiers, networking & Entra ID',
                explanation:
                  'Azure Blob Storage holds unstructured objects with access tiers: Hot (frequent access), Cool (infrequent, cheaper storage but higher access cost), and Archive (rarely accessed, cheapest, hours to rehydrate). Azure Files provides managed SMB file shares. Networking: a Virtual Network (VNet) is your private network in Azure; VPN Gateway connects on-premises over encrypted internet; ExpressRoute is a private dedicated connection that doesn\'t traverse the public internet. Microsoft Entra ID (formerly Azure AD) is the cloud identity service — sign-ins, MFA, conditional access — and RBAC assigns roles that control who can do what on which resources.',
                eli10:
                  'Shelves: front shelf for daily toys (Hot), attic for holiday stuff (Cool), deep freezer for keepsakes you\'ll want once a decade (Archive — cheap but slow to thaw). Roads: your own private garden paths (VNet), a secret tunnel over the public road (VPN), or your very own private highway (ExpressRoute). And the gatekeeper (Entra ID) checks every face — plus a second secret handshake (MFA) — before any door opens.',
                keyPoints: [
                  'Blob tiers: Hot / Cool / Archive — cheaper storage, costlier & slower access',
                  'VNet = private network; VPN = encrypted over internet; ExpressRoute = private line',
                  'Entra ID = identity: sign-in, MFA, conditional access',
                  'RBAC = role assignments control who does what, where',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d2c2q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the workload to the right compute service.',
              pairs: [
                { left: 'Legacy app needing full OS control', right: 'Azure Virtual Machines' },
                { left: 'Web API — deploy code, no server management', right: 'Azure App Service' },
                { left: 'Resize images whenever one is uploaded', right: 'Azure Functions' },
                { left: 'Orchestrate 200 microservice containers', right: 'Azure Kubernetes Service' },
              ],
              conceptTag: 'azure-compute',
              explanation:
                'Control needs VMs; standard web hosting fits App Service; event-driven spikes fit Functions; container fleets need AKS.',
              eli10:
                'Your own robot, the theater, the doorbell spell, the drill sergeant.',
            },
            {
              id: 'az-d2c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'To save money, a team moves frequently-downloaded product images to the Archive tier "because it\'s cheapest". What actually happens?',
              options: [
                'Costs drop with no side effects',
                'Disaster: archived blobs take hours to rehydrate before they can be read, and per-access costs are high — Archive is for rarely-touched data',
                'Archive tier serves images faster',
                'Nothing changes at all',
              ],
              correctIndex: 1,
              conceptTag: 'storage-network-identity',
              explanation:
                'Gotcha: tier price reflects access pattern. Archive\'s cheap storage comes with hours-long retrieval and high access fees — hot data belongs in Hot.',
              eli10:
                'You put the shop\'s daily bestsellers in the deep freezer. Now every customer waits hours for thawing. The freezer is for things you almost never touch.',
            },
            {
              id: 'az-d2c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A bank requires a connection from its datacenter to Azure that never traverses the public internet. Which service?',
              options: [
                'VPN Gateway over the internet',
                'ExpressRoute — a private dedicated connection',
                'Public IP addresses with strong passwords',
                'Azure Front Door',
              ],
              correctIndex: 1,
              conceptTag: 'storage-network-identity',
              explanation:
                'VPN encrypts traffic but still rides the public internet; ExpressRoute is a private circuit that bypasses it entirely — the compliance-grade choice.',
              eli10:
                'A secret tunnel still runs under the public road. The bank wants its own private highway that touches no public road at all.',
            },
            {
              id: 'az-d2c2q4',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Leaked passwords keep hurting your org. Which TWO Entra ID capabilities most directly blunt that attack?',
              options: [
                'Multi-factor authentication — a stolen password alone no longer opens doors',
                'Conditional Access — block or challenge risky sign-ins (strange location/device)',
                'Storing passwords in a shared spreadsheet',
                'Giving every user the Owner role for convenience',
              ],
              correctIndices: [0, 1],
              conceptTag: 'storage-network-identity',
              explanation:
                'MFA makes a password insufficient; Conditional Access evaluates sign-in risk and demands more proof or blocks. Shared spreadsheets and blanket Owner roles are the opposite of identity security.',
              eli10:
                'The gatekeeper now wants your face AND the secret handshake, and gets extra suspicious when someone knocks at 3am from a strange land.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'az-d2b1',
          type: 'matching',
          difficulty: 'advanced',
          prompt: 'The Hydra rears four heads. Name each service truly.',
          pairs: [
            { left: 'Run code only when a queue message arrives, pay per run', right: 'Azure Functions' },
            { left: 'Ten-year compliance records, retrieval can wait hours', right: 'Blob Storage Archive tier' },
            { left: 'Enforce MFA and risky-sign-in rules', right: 'Microsoft Entra ID' },
            { left: 'Private network segment for your VMs', right: 'Virtual Network (VNet)' },
          ],
          conceptTag: 'azure-compute',
          explanation:
            'Event-driven pay-per-run = Functions; cold compliance data = Archive; identity controls = Entra ID; private address space = VNet.',
          eli10:
            'Doorbell spell, deep freezer, gatekeeper, garden paths — four heads, four true names.',
        },
        {
          id: 'az-d2b2',
          type: 'mcq',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'The Hydra tempts you: "Your app must survive an entire REGION going dark — just spread VMs across availability zones and you\'re safe." What\'s the flaw?',
          options: [
            'No flaw — zones protect against anything',
            'Availability zones live INSIDE one region; surviving a regional disaster requires deploying to a second region (e.g. the paired region)',
            'Zones are only for storage, never VMs',
            'Regions cannot fail',
          ],
          correctIndex: 1,
          conceptTag: 'regions-zones',
          explanation:
            'Gotcha: zones and regions protect different failure domains. Zones cover a datacenter failure; only multi-region deployment covers a region-wide outage.',
          eli10:
            'Three fortresses save you if one burns — but if the whole CITY floods, you needed a sister city too.',
        },
        {
          id: 'az-d2b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'Final head: a startup wants a web API with zero OS patching, automatic scaling, and background jobs that run only when triggered — minimizing management. Which pairing slays the Hydra?',
          options: [
            'Two large VMs they patch monthly',
            'Azure App Service for the API + Azure Functions for the triggered jobs',
            'AKS with a dedicated platform team of five',
            'Archive-tier storage as a web server',
          ],
          correctIndex: 1,
          conceptTag: 'azure-compute',
          explanation:
            'PaaS App Service removes OS management for the always-on API; serverless Functions fit event-triggered background work. VMs reintroduce patching; AKS adds heavy operational overhead a startup doesn\'t need.',
          eli10:
            'Rent the theater for the daily show and the doorbell spell for odd jobs — don\'t buy robots you must oil, or hire a drill sergeant for two performers.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 3 · MANAGEMENT & GOVERNANCE
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'az-d3',
      title: 'Management & Governance',
      examWeight: 'Domain 3 · 30–35% of the exam',
      storyIntro:
        'Castles rise across the sky — and so do the bills, and the chaos of a hundred stewards conjuring freely. The final art: watching the gold, writing the law, and keeping order without smothering the realm.',
      bossName: 'The Ungoverned Sprawl',
      bossIntro:
        'Not a monster but a creeping tide: ten thousand unnamed resources, mystery bills, and interns with Owner rights. It cannot be slain with a sword — only with policy, budgets, and well-drawn roles.',
      chapters: [
        {
          id: 'az-d3c1',
          title: 'The Treasury (Cost Management)',
          storyHook:
            'The treasurer faints over a sky-bill nobody can explain. Zephyr: "Gold in the sky flows by meter. Learn to estimate before you build, watch as you spend, and set alarms before the vault runs dry."',
          scenes: [
            {
              narrative:
                'Zephyr shows you the seer-stones: one predicts a castle\'s cost before you conjure it, one compares sky-life to basement-life, and one watches every coin as it flows.',
              concept: {
                tag: 'cost-tools',
                title: 'Pricing Calculator, TCO Calculator & Cost Management',
                explanation:
                  'The Azure Pricing Calculator estimates the monthly cost of a planned architecture before you deploy. The TCO (Total Cost of Ownership) Calculator compares your current on-premises costs against Azure to build the migration business case. Microsoft Cost Management (in the portal) analyzes actual spend, and Budgets fire alerts when spending approaches thresholds you set. Tags (key-value labels) attribute costs to teams and projects.',
                eli10:
                  'Three magic stones: one guesses the price of a Lego set before you buy (Pricing Calculator), one compares keeping your old car vs the new one (TCO), and one watches your piggy bank live and yells "SLOW DOWN!" before it\'s empty (Cost Management + Budgets). Name stickers on every toy show whose allowance paid for it.',
                keyPoints: [
                  'Pricing Calculator = estimate BEFORE deploying',
                  'TCO Calculator = on-prem vs Azure comparison for migration cases',
                  'Cost Management analyzes actual spend; Budgets alert on thresholds',
                  'Tags attribute cost to teams/projects/environments',
                ],
              },
            },
            {
              narrative:
                'Beyond watching, the treasurer teaches thrift: pledge for what runs forever and it costs far less; snuff out candles in empty rooms; and factors like castle size, region, and outbound roads all move the bill.',
              concept: {
                tag: 'cost-optimization',
                title: 'What drives cost & how to reduce it',
                explanation:
                  'Azure costs depend on resource type and size, region, uptime, and data egress (outbound data transfer costs money; inbound is free). To reduce spend: Azure Reservations and Savings Plans give big discounts (up to ~72%) for 1–3-year commitments on steady workloads; Azure Hybrid Benefit reuses existing Windows Server/SQL licenses; auto-shutdown for dev/test VMs; right-size over-provisioned resources; delete orphaned disks and unused public IPs. Azure Advisor gives free personalized recommendations across cost, security, reliability, performance, and operational excellence.',
                eli10:
                  'The bill grows with how big, how long, where, and how much you mail OUT (mailing out costs; receiving is free). Save gold with a yearly pass for rides you ride daily, hand-me-down licenses, switching lights off in empty rooms, right-sized shoes instead of clown shoes, and a free advisor who points at every leak.',
                keyPoints: [
                  'Cost drivers: size, region, uptime, egress (outbound) traffic',
                  'Reservations/Savings Plans: deep discounts for steady 1–3yr workloads',
                  'Hybrid Benefit reuses on-prem Windows/SQL licenses',
                  'Azure Advisor: free recommendations (cost, security, reliability…)',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d3c1q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the money question to the right tool.',
              pairs: [
                { left: '"What will this new architecture cost per month?"', right: 'Pricing Calculator' },
                { left: '"What do we save vs our datacenter if we migrate?"', right: 'TCO Calculator' },
                { left: '"Why was last month\'s bill so high?"', right: 'Cost Management analysis' },
                { left: '"Warn me at 80% of our monthly limit"', right: 'Budgets with alerts' },
              ],
              conceptTag: 'cost-tools',
              explanation:
                'Estimate future costs, build the migration case, analyze actual spend, and alert on thresholds — four questions, four tools.',
              eli10:
                'Price-guessing stone, car-comparison stone, piggy-bank watcher, and the "SLOW DOWN!" alarm.',
            },
            {
              id: 'az-d3c1q2',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A production workload will run 24/7 for the next three years on the same VM size. The biggest straightforward saving?',
              options: [
                'Pay-as-you-go forever for flexibility',
                'A Reservation / Savings Plan commitment for the steady baseline (up to ~72% off)',
                'Turning production off at night',
                'Moving to the most expensive region',
              ],
              correctIndex: 1,
              conceptTag: 'cost-optimization',
              explanation:
                'Steady, predictable, long-lived workloads are exactly what commitment discounts are for. Flexibility has a price you don\'t need to pay here.',
              eli10:
                'You ride this bus every single day for three years — buy the yearly pass, not daily tickets.',
            },
            {
              id: 'az-d3c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'To be "safe", a team reserves three years of large VMs for a dev environment that runs only on weekday afternoons. What went wrong?',
              options: [
                'Nothing — reservations always save money',
                'They locked in payment for ~90% idle time; intermittent workloads want auto-shutdown and pay-as-you-go, not commitments',
                'Dev environments are free in Azure',
                'Reservations are illegal for dev',
              ],
              correctIndex: 1,
              conceptTag: 'cost-optimization',
              explanation:
                'Gotcha: commitments only save on steady usage. Committing to idle time locks the waste in. The dev-environment play is schedules and shutdowns.',
              eli10:
                'A three-year daily bus pass for someone who rides twice a week wastes gold — just switch the lights off when the room\'s empty.',
            },
            {
              id: 'az-d3c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'Finance demands each team\'s exact Azure spend in one report. Which practice makes that possible?',
              options: [
                'Reading every invoice line aloud monthly',
                'Applying cost-attribution tags (e.g. team, project) to resources and grouping Cost Management reports by tag',
                'One subscription for the whole company with no structure',
                'Asking teams to estimate from memory',
              ],
              correctIndex: 1,
              conceptTag: 'cost-tools',
              explanation:
                'Tags are the attribution mechanism: label resources by team/project, then slice spend by tag in Cost Management. (Enforcing tags is a job for Azure Policy — next chapter.)',
              eli10:
                'Name stickers on every toy — then the piggy-bank watcher can tally exactly whose allowance bought what.',
            },
          ],
        },
        {
          id: 'az-d3c2',
          title: 'The Law of the Land (Governance & Tools)',
          storyHook:
            'A steward deleted the crown jewels\' vault "by accident"; an intern conjured castles in forbidden lands. Zephyr: "Order needs law (policy), station (roles), seals (locks) — and honest instruments to see the realm."',
          scenes: [
            {
              narrative:
                'You draft the realm\'s laws: WHAT may be built and how (policy), WHO may act at each station (roles), and royal seals that stop even the mighty from toppling precious towers.',
              concept: {
                tag: 'governance',
                title: 'Azure Policy, RBAC & resource locks',
                explanation:
                  'Azure Policy defines and enforces rules about resources — allowed regions, required tags, permitted VM sizes — auditing or outright denying non-compliant deployments; it answers "WHAT can be created and how". RBAC (role-based access control) grants identities roles (Owner, Contributor, Reader, or fine-grained built-ins) at a scope (management group, subscription, resource group, resource); it answers "WHO can do what, where" — grant least privilege. Resource locks (ReadOnly or CannotDelete) protect critical resources from accidental change or deletion, and even an Owner must remove the lock first.',
                eli10:
                  'Three kinds of order: house rules about what\'s allowed to exist ("no pets bigger than a pony" — Policy), job badges saying who may do what ("only chefs enter the kitchen" — RBAC), and a super-glue seal on grandma\'s vase that even Dad must peel off deliberately before anyone can move it (locks).',
                keyPoints: [
                  'Policy = rules about resources (regions, tags, sizes); audit or deny',
                  'RBAC = who can do what at which scope; least privilege',
                  'Locks: CannotDelete / ReadOnly — even Owners must remove them first',
                  'Policy ≠ RBAC: what-vs-who is a classic exam trap',
                ],
              },
            },
            {
              narrative:
                'Finally the instruments: windows to command the realm by hand or script, a bridge that governs even castles outside the sky, and three watchful eyes — the advisor, the pulse-taker, and the herald of Azure\'s own health.',
              concept: {
                tag: 'mgmt-tools',
                title: 'Portal, CLI, ARM/IaC, Arc & monitoring',
                explanation:
                  'You manage Azure via the Portal (web UI), Azure CLI and PowerShell (scripting), and Cloud Shell (browser-based shell). ARM templates and Bicep are infrastructure-as-code: declarative files that deploy resources repeatably. Azure Arc extends Azure management and governance to servers running on-premises or in other clouds. For visibility: Azure Advisor recommends improvements; Azure Monitor collects metrics and logs (with alerts and Application Insights); Azure Service Health notifies you about Azure platform incidents, planned maintenance, and advisories affecting YOUR resources.',
                eli10:
                  'Ways to steer the realm: a fancy control room (Portal), spell-scrolls you can rerun perfectly (CLI/ARM templates), and a magic bridge that lets you govern even castles built outside the sky (Arc). Plus three watchers: a friendly advisor with tips, a doctor tracking your castles\' heartbeats (Monitor), and a herald who runs in shouting when the SKY ITSELF has a problem (Service Health).',
                keyPoints: [
                  'Portal = UI; CLI/PowerShell = scripting; Cloud Shell in browser',
                  'ARM/Bicep = declarative, repeatable infrastructure-as-code',
                  'Azure Arc = manage on-prem/other-cloud servers from Azure',
                  'Monitor = YOUR resources\' health; Service Health = AZURE\'s health',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'az-d3c2q1',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'You need to ensure nobody can create resources outside EU regions — even users with Owner rights on their subscriptions. RBAC or Policy?',
              options: [
                'RBAC — remove everyone\'s Owner role',
                'Azure Policy — it governs WHAT can be created regardless of how privileged the creator is',
                'A strongly worded email',
                'Resource locks on each future resource',
              ],
              correctIndex: 1,
              conceptTag: 'governance',
              explanation:
                'Gotcha: RBAC controls WHO can act; Policy controls WHAT is allowed to exist. Region restrictions bind even Owners — that\'s Policy\'s job.',
              eli10:
                'A job badge says who may enter the kitchen; the house rule "no pets bigger than a pony" applies to EVERYONE — even Dad.',
            },
            {
              id: 'az-d3c2q2',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the governance need to the mechanism.',
              pairs: [
                { left: 'Auditors may view everything, change nothing', right: 'RBAC Reader role' },
                { left: 'Every resource must carry a costCenter tag', right: 'Azure Policy' },
                { left: 'Production database must survive accidental deletion', right: 'CannotDelete resource lock' },
                { left: 'Govern on-prem servers from Azure', right: 'Azure Arc' },
              ],
              conceptTag: 'governance',
              explanation:
                'Read-only access is a role; required tags are policy; deletion protection is a lock; extending governance beyond Azure is Arc.',
              eli10:
                'Visitor badge, house rule, super-glue seal, and the magic bridge to the outside castles.',
            },
            {
              id: 'az-d3c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'Your team clicks the same 30-resource environment together in the Portal for every new customer, with frequent mistakes. The fix?',
              options: [
                'Click faster and more carefully',
                'Define the environment as an ARM/Bicep template and deploy it repeatably as infrastructure-as-code',
                'Screenshot the portal for documentation',
                'Give more people Owner so they can help click',
              ],
              correctIndex: 1,
              conceptTag: 'mgmt-tools',
              explanation:
                'Declarative templates turn a error-prone manual ritual into a versioned, reviewable, perfectly repeatable deployment.',
              eli10:
                'Stop rebuilding the Lego castle from memory — write down the instruction booklet once and follow it every time.',
            },
            {
              id: 'az-d3c2q4',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Your VMs look healthy in Azure Monitor, but customers report outages. You later learn an Azure region incident was underway. Which tool would have told you?',
              options: [
                'Azure Monitor — it shows platform incidents',
                'Azure Service Health — it reports Azure platform incidents, maintenance, and advisories affecting your resources',
                'The Pricing Calculator',
                'Resource locks',
              ],
              correctIndex: 1,
              conceptTag: 'mgmt-tools',
              explanation:
                'Gotcha: Monitor watches YOUR resources\' metrics and logs; Service Health watches AZURE itself. Platform incidents live in Service Health.',
              eli10:
                'The doctor says your heartbeat is fine — but it\'s the HOSPITAL that\'s on fire. Different watcher for that: the herald.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'az-d3b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Sprawl\'s heart: interns hold Owner everywhere, resources appear in random regions untagged, and production has been deleted twice. Which trio restores order?',
          options: [
            'More subscriptions, no other changes',
            'RBAC with least-privilege roles + Azure Policy enforcing regions and required tags + CannotDelete locks on critical resources',
            'A weekly all-hands reminder to be careful',
            'One shared admin account so actions are "traceable"',
          ],
          correctIndex: 1,
          conceptTag: 'governance',
          explanation:
            'The three governance pillars each close one wound: roles bound who can act, policy bounds what can exist, locks protect what must survive.',
          eli10:
            'Proper job badges, house rules that bind everyone, and super-glue on the crown jewels.',
        },
        {
          id: 'az-d3b2',
          type: 'ordering',
          difficulty: 'advanced',
          prompt:
            'Order the cost-governance journey for a new workload, from BEFORE deployment to ongoing operations.',
          items: [
            'Estimate with the Pricing Calculator',
            'Deploy with cost-attribution tags applied',
            'Set Budgets with alert thresholds',
            'Review Azure Advisor recommendations and right-size continuously',
          ],
          conceptTag: 'cost-tools',
          explanation:
            'Estimate → attribute → alert → optimize: cost discipline starts before deployment and never really ends.',
          eli10:
            'Guess the price, put name stickers on, set the piggy-bank alarm, then keep listening to the advisor pointing at leaks.',
        },
        {
          id: 'az-d3b3',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt: 'The Sprawl whispers governance "wisdom" as it recedes. Which TWO claims are TRUE?',
          options: [
            'A CannotDelete lock stops even an Owner until the lock is removed',
            'Azure Advisor is a paid premium service',
            'Azure Arc lets Azure governance reach servers running on-premises',
            'RBAC is the right tool to require tags on all resources',
          ],
          correctIndices: [0, 2],
          conceptTag: 'governance',
          explanation:
            'Gotcha: Advisor is free, and requiring tags is Policy\'s job (WHAT), not RBAC\'s (WHO). Locks binding even Owners and Arc\'s reach beyond Azure are real.',
          eli10:
            'The super-glue seal really does stop Dad, and the magic bridge really reaches the outside castles. But the advisor works for free, and name-sticker rules are house rules — not job badges.',
        },
      ],
    },
  ],
};
