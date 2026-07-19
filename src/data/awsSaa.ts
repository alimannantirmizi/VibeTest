import type { Course } from '../types';

/**
 * Flagship hand-built course: AWS Certified Solutions Architect – Associate (SAA-C03).
 * Four domains mirror the four real exam domains and their weights.
 * Story frame: the player is the newly appointed Cloud Architect of the floating
 * city of Nimbus, rebuilding it after the Great Outage.
 */
export const awsSaaCourse: Course = {
  id: 'aws-saa-c03',
  title: 'AWS Solutions Architect – Associate',
  emoji: '☁️',
  tagline: 'Rebuild the floating city of Nimbus, one architecture at a time.',
  world: {
    name: 'Nimbus, the Cloud City',
    heroRole: 'Chief Cloud Architect',
    narratorVoice: 'Aria, the city AI',
  },
  domains: [
    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 1 · SECURE ARCHITECTURES
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'd1',
      title: 'Design Secure Architectures',
      examWeight: 'Domain 1 · 30% of the exam',
      storyIntro:
        'Nimbus fell because its gates were left wide open. Before anything else is rebuilt, Aria asks you to secure the city: who may enter, what they may touch, and how its treasures are locked away.',
      bossName: 'The Skeleton Key',
      bossIntro:
        'A shape-shifting intruder who owns a copy of every careless credential ever leaked. It cannot pick a lock that follows least privilege — prove your gates are worthy.',
      chapters: [
        {
          id: 'd1c1',
          title: 'Gates of the Citadel (IAM)',
          storyHook:
            'The city gates recognize no one. Aria hands you the Ledger of Identities: "Decide who is who, and what each may do. Grant no more than needed — the last architect granted everything to everyone."',
          scenes: [
            {
              narrative:
                'At the main gate you meet three kinds of travelers: citizens with badges (users), visiting machines wearing borrowed cloaks (roles), and guilds that share one rulebook (groups).',
              concept: {
                tag: 'iam-basics',
                title: 'IAM users, groups, and roles',
                explanation:
                  'IAM users are long-term identities for people, groups bundle users so policies are attached once, and roles are assumable identities with temporary credentials — the right choice for EC2 instances, Lambda functions, and cross-account access. Access is granted by attaching JSON policies.',
                eli10:
                  'A user is your own name tag. A group is a team where everyone gets the same rules at once. A role is a costume anyone allowed can wear for a little while — and the costume comes with its own permissions.',
                keyPoints: [
                  'Users = permanent identity for a person; roles = temporary, assumable identity',
                  'Never store access keys on an EC2 instance — attach an IAM role instead',
                  'Groups attach policies to many users at once (groups cannot be nested)',
                  'Policies are JSON documents that Allow or Deny actions on resources',
                ],
              },
            },
            {
              narrative:
                'Aria projects the old city law: "EVERYONE MAY DO EVERYTHING." You burn it and write the new law of the gates: least privilege, and an explicit refusal beats any permission.',
              concept: {
                tag: 'least-privilege',
                title: 'Least privilege & policy evaluation',
                explanation:
                  'Grant only the permissions required to do a task. Policy evaluation: everything is implicitly denied by default; an explicit Allow grants access; an explicit Deny always overrides any Allow. MFA and strong password policies protect the root user, which should never be used for daily work.',
                eli10:
                  'Give each helper the smallest key that still opens the doors they truly need. If any rule says "NO", that NO wins over every YES. And the master key (root) stays locked in a safe.',
                keyPoints: [
                  'Default is implicit deny; explicit Deny always wins over Allow',
                  'Root account: enable MFA, lock it away, never use it daily',
                  'Prefer roles + temporary credentials over long-lived access keys',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd1c1q1',
              type: 'mcq',
              difficulty: 'core',
              prompt:
                'An EC2 application needs to read objects from an S3 bucket. What is the MOST secure way to grant access?',
              options: [
                'Store an IAM user\'s access keys in the application code',
                'Attach an IAM role with S3 read permissions to the EC2 instance',
                'Make the S3 bucket public but hard to guess',
                'Share the root account credentials with the application team',
              ],
              correctIndex: 1,
              conceptTag: 'iam-basics',
              explanation:
                'IAM roles provide temporary, automatically rotated credentials to the instance. Hard-coded keys can leak; public buckets and root credentials are never the answer.',
              eli10:
                'Instead of taping a house key to the robot, you give the robot a magic wristband that opens the door only while it\'s wearing it — and the wristband changes its code all by itself.',
            },
            {
              id: 'd1c1q2',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match each IAM identity to when you would use it.',
              pairs: [
                { left: 'IAM user', right: 'A human engineer who signs in daily' },
                { left: 'IAM group', right: 'Give 40 developers the same permissions at once' },
                { left: 'IAM role', right: 'A Lambda function that must write to DynamoDB' },
                { left: 'Root user', right: 'Locked away with MFA; almost never used' },
              ],
              conceptTag: 'iam-basics',
              explanation:
                'People get users, teams get groups, services get roles, and the root user is reserved for the rare tasks only it can do.',
              eli10:
                'Name tags for people, team jerseys for groups, costumes for machines, and the master key stays in the safe.',
            },
            {
              id: 'd1c1q3',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A user belongs to a group whose policy ALLOWS s3:* on all buckets. The user also has an inline policy that explicitly DENIES s3:DeleteObject on bucket "ledger". What happens when they try to delete an object in "ledger"?',
              options: [
                'The delete succeeds — the group Allow is broader and wins',
                'The delete succeeds — inline policies are weaker than group policies',
                'The delete fails — an explicit Deny always overrides any Allow',
                'It depends on which policy was attached most recently',
              ],
              correctIndex: 2,
              conceptTag: 'least-privilege',
              explanation:
                'Gotcha: policy "strength" has nothing to do with breadth, attachment type, or recency. An explicit Deny always wins over any Allow, anywhere.',
              eli10:
                'If Mom says "yes, have a cookie" but Dad says "NO cookies from the ledger jar", the NO wins. It doesn\'t matter who said it or when.',
            },
            {
              id: 'd1c1q4',
              type: 'multi',
              difficulty: 'advanced',
              prompt:
                'Which TWO practices follow the principle of least privilege for a fleet of EC2 instances that only need to publish messages to one SNS topic?',
              options: [
                'Attach a role allowing sns:Publish on that topic\'s ARN only',
                'Attach the AmazonSNSFullAccess managed policy for simplicity',
                'Scope the policy Resource to the specific topic ARN',
                'Create one shared IAM user and bake its keys into the AMI',
              ],
              correctIndices: [0, 2],
              conceptTag: 'least-privilege',
              explanation:
                'Least privilege means the narrowest action (sns:Publish) on the narrowest resource (one topic ARN), delivered via a role. Full-access policies and baked-in keys both violate it.',
              eli10:
                'The mail robot gets a stamp that only works on one mailbox — not the keys to the whole post office.',
            },
          ],
        },
        {
          id: 'd1c2',
          title: 'The Hidden Vaults (Data & Network Protection)',
          storyHook:
            'Beneath the city lie the vaults: scrolls of citizen data. Aria whispers: "Encrypt them at rest, seal them in transit, and let the walls themselves decide who may knock."',
          scenes: [
            {
              narrative:
                'You descend into the vaults and forge the twin seals: one for scrolls lying still on shelves, one for scrolls flying between towers.',
              concept: {
                tag: 'encryption',
                title: 'Encryption at rest & in transit (KMS)',
                explanation:
                  'AWS KMS manages encryption keys used to encrypt data at rest in S3, EBS, RDS and more (SSE-KMS gives auditable, controllable keys). Data in transit is protected with TLS/HTTPS. Secrets Manager stores and automatically rotates credentials; S3 Block Public Access prevents accidental exposure.',
                eli10:
                  'Books on the shelf get locked boxes (encryption at rest). Letters flying between towers travel in sealed envelopes (TLS). KMS is the royal keymaster who makes and guards all the box keys.',
                keyPoints: [
                  'SSE-KMS = S3 encryption with keys you control and audit via CloudTrail',
                  'TLS/HTTPS protects data in transit',
                  'Secrets Manager rotates database credentials automatically',
                  'S3 Block Public Access is the safety net against public buckets',
                ],
              },
            },
            {
              narrative:
                'Up on the ramparts, two kinds of guardians watch: door-guards who remember every visitor they let in (security groups), and wall-sentries who check everyone both coming AND going by strict numbered rules (network ACLs).',
              concept: {
                tag: 'sg-vs-nacl',
                title: 'Security groups vs network ACLs',
                explanation:
                  'Security groups are stateful instance-level firewalls: only Allow rules, and return traffic is automatically permitted. Network ACLs are stateless subnet-level firewalls: numbered Allow and Deny rules evaluated in order, and return traffic must be explicitly allowed. VPCs also use public/private subnets, with NAT gateways letting private subnets reach out without being reachable.',
                eli10:
                  'The door-guard (security group) remembers you walked in, so he lets you walk back out — and he can only say yes, never no. The wall-sentry (NACL) has a numbered checklist, can say NO, and forgets you instantly — you must be on the list both directions.',
                keyPoints: [
                  'Security group: stateful, Allow-only, instance level',
                  'NACL: stateless, Allow + Deny, subnet level, rules evaluated by number',
                  'Private subnet + NAT gateway = outbound internet, no inbound exposure',
                  'To block a specific IP address, use a NACL Deny rule (SGs cannot deny)',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd1c2q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A compliance team requires that all objects in an S3 bucket are encrypted with keys the company controls and every key use is auditable. Which option fits?',
              options: [
                'SSE-S3 (Amazon-managed keys)',
                'SSE-KMS with a customer managed key',
                'Client-side ROT13 encoding',
                'Bucket versioning',
              ],
              correctIndex: 1,
              conceptTag: 'encryption',
              explanation:
                'SSE-KMS with a customer managed key gives control over the key policy and logs every use in CloudTrail. SSE-S3 encrypts but offers no key control or per-use audit trail.',
              eli10:
                'You want your OWN lockbox key and a diary that writes down every single time anyone uses it. That\'s KMS with your own key.',
            },
            {
              id: 'd1c2q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Your web server\'s security group allows inbound HTTPS (443) from anywhere. There is NO outbound rule for responses to web visitors. What happens to responses back to browsers?',
              options: [
                'They are blocked until you add an outbound rule for every visitor IP',
                'They flow automatically — security groups are stateful',
                'They are blocked unless the NACL allows them',
                'HTTPS responses never require any rule anywhere',
              ],
              correctIndex: 1,
              conceptTag: 'sg-vs-nacl',
              explanation:
                'Gotcha: security groups are stateful, so return traffic for an allowed connection is automatically permitted regardless of outbound rules. (NACLs, being stateless, WOULD need the return path allowed — option 3 tempts you to mix them up.)',
              eli10:
                'The door-guard remembers who came in, so he always lets the reply walk back out. No extra rule needed.',
            },
            {
              id: 'd1c2q3',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match the security tool to the job it does best.',
              pairs: [
                { left: 'Network ACL', right: 'Block one malicious IP from an entire subnet' },
                { left: 'Security group', right: 'Allow only the ALB to reach the app instances' },
                { left: 'Secrets Manager', right: 'Auto-rotate a database password' },
                { left: 'NAT gateway', right: 'Let private instances download patches' },
              ],
              conceptTag: 'sg-vs-nacl',
              explanation:
                'Only NACLs can Deny (blocking an IP); SGs whitelist trusted sources like an ALB; Secrets Manager rotates credentials; NAT gives private subnets outbound-only internet.',
              eli10:
                'Wall-sentry says NO to bullies, door-guard only lets friends knock, the keymaster changes passwords for you, and the one-way tunnel lets you go shopping without letting shoppers in.',
            },
            {
              id: 'd1c2q4',
              type: 'ordering',
              difficulty: 'advanced',
              prompt:
                'A packet from the internet is heading to an EC2 instance in a public subnet. Put the layers it passes through in order.',
              items: [
                'Internet gateway',
                'Network ACL (subnet boundary)',
                'Security group (instance boundary)',
                'EC2 instance',
              ],
              conceptTag: 'sg-vs-nacl',
              explanation:
                'Traffic enters the VPC via the internet gateway, is filtered by the subnet\'s NACL, then by the instance\'s security group, then reaches the instance.',
              eli10:
                'City gate first, then the wall-sentry\'s checklist, then the door-guard, and finally you\'re inside the tower.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'd1b1',
          type: 'mcq',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'The Skeleton Key found access keys in a public GitHub repo. The keys belong to an IAM user with AdministratorAccess. What should you do FIRST?',
          options: [
            'Delete the GitHub repository',
            'Deactivate/rotate the exposed keys and review CloudTrail for misuse',
            'Email all employees a warning',
            'Enable MFA on the root account and consider it handled',
          ],
          correctIndex: 1,
          conceptTag: 'least-privilege',
          explanation:
            'Kill the credentials first — deactivate and rotate them, then audit CloudTrail for what they touched. Deleting the repo doesn\'t un-leak keys already scraped by bots.',
          eli10:
            'If your house key\'s photo is on the internet, you change the lock NOW — then check if anyone got in. Taking the photo down doesn\'t help; copies exist.',
        },
        {
          id: 'd1b2',
          type: 'multi',
          difficulty: 'advanced',
          prompt:
            'The Skeleton Key probes your three-tier app (ALB → EC2 app tier → RDS). Which TWO rules build the tightest fortress?',
          options: [
            'App tier SG: allow inbound only from the ALB\'s security group',
            'RDS SG: allow 3306 inbound only from the app tier\'s security group',
            'RDS SG: allow 3306 from 0.0.0.0/0 so the app never loses connectivity',
            'App tier SG: allow SSH from anywhere for emergency debugging',
          ],
          correctIndices: [0, 1],
          conceptTag: 'sg-vs-nacl',
          explanation:
            'Chaining security groups (SG references SG) means each tier accepts traffic only from the tier in front of it. Opening the database to the world or SSH to anywhere is exactly how citadels fall.',
          eli10:
            'Each door only opens for the person standing at the previous door. The treasure room door doesn\'t open for the whole world "just in case".',
        },
        {
          id: 'd1b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'A private-subnet EC2 fleet must fetch OS updates from the internet, but must never accept inbound connections. What do you add?',
          options: [
            'An internet gateway route in the private subnet',
            'A NAT gateway in a public subnet, with a route from the private subnet',
            'Elastic IPs on every instance',
            'A second security group allowing all inbound traffic',
          ],
          correctIndex: 1,
          conceptTag: 'sg-vs-nacl',
          explanation:
            'A NAT gateway gives private instances outbound-only internet access. A direct IGW route or Elastic IPs would make them reachable from outside.',
          eli10:
            'It\'s a one-way tunnel out of the castle: you can go buy supplies, but nobody can crawl back in through it.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 2 · RESILIENT ARCHITECTURES
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'd2',
      title: 'Design Resilient Architectures',
      examWeight: 'Domain 2 · 26% of the exam',
      storyIntro:
        'The Great Outage began when a single tower fell and took the whole city with it. Aria\'s new decree: "Nimbus shall never again depend on any single thing."',
      bossName: 'The Stormbringer',
      bossIntro:
        'The very storm that toppled Nimbus returns for a rematch. It will strike your towers one by one. Architectures with a single point of failure will not survive its lightning.',
      chapters: [
        {
          id: 'd2c1',
          title: 'The Storm-Proof Bridge (HA & Scaling)',
          storyHook:
            'You must rebuild the Grand Bridge so that losing any single pylon changes nothing. Aria: "Spread the pylons across districts, add more when crowds swell, and let no messenger wait on a slow clerk."',
          scenes: [
            {
              narrative:
                'You plant pylons in three separate sky-districts (Availability Zones). A watchful gatekeeper (the load balancer) sends each traveler to a healthy pylon and quietly skips the broken ones.',
              concept: {
                tag: 'ha-elb-asg',
                title: 'Multi-AZ, ELB & Auto Scaling',
                explanation:
                  'Availability Zones are isolated data centers within a Region; running across at least two AZs removes single points of failure. An Elastic Load Balancer health-checks targets and routes only to healthy ones. Auto Scaling groups add instances when load rises, replace failed ones, and shrink when quiet — resilience AND cost efficiency.',
                eli10:
                  'Build your Lego bridge on three tables, so one wobbly table can\'t drop it. A traffic guard points people at working lanes only, and when a big crowd comes, extra lanes unfold by themselves.',
                keyPoints: [
                  'Multi-AZ = survive a data center failure; multi-Region = survive a regional disaster',
                  'ELB routes only to targets passing health checks',
                  'ASG: scales out on demand, replaces unhealthy instances automatically',
                  'ALB = HTTP/layer 7 routing; NLB = TCP/layer 4, ultra-low latency, static IP',
                ],
              },
            },
            {
              narrative:
                'The old city fell partly because every clerk had to shout directly at the next clerk — one distracted clerk and the message died. You install message chutes between towers instead.',
              concept: {
                tag: 'decoupling',
                title: 'Decoupling with SQS & SNS',
                explanation:
                  'SQS queues buffer work between producers and consumers, so a slow or failed consumer never loses messages — they wait in the queue (with retries and dead-letter queues for poison messages). SNS is pub/sub fan-out: one event pushed to many subscribers. SNS→SQS fan-out delivers one event to multiple independent queues.',
                eli10:
                  'Instead of yelling your pizza order at a busy cook, you drop a ticket in a basket (SQS). The cook grabs tickets when ready — none get lost. SNS is a megaphone: one shout, and every subscribed basket gets a copy.',
                keyPoints: [
                  'SQS = pull-based queue, buffers spikes, at-least-once delivery',
                  'SNS = push-based pub/sub, fan-out to many subscribers',
                  'Dead-letter queue catches messages that repeatedly fail processing',
                  'Queue depth can drive auto scaling of the consumer fleet',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd2c1q1',
              type: 'mcq',
              difficulty: 'core',
              prompt:
                'A web app runs on one EC2 instance in one AZ. Which change gives it high availability?',
              options: [
                'A bigger instance type',
                'An ALB with an Auto Scaling group spanning multiple AZs',
                'A second EBS volume',
                'Moving it to a different single AZ with newer hardware',
              ],
              correctIndex: 1,
              conceptTag: 'ha-elb-asg',
              explanation:
                'High availability comes from redundancy across AZs behind a load balancer — not from bigger or newer single instances (those are still single points of failure).',
              eli10:
                'One super-strong table is still one table. Three tables with a traffic guard is what keeps the bridge up.',
            },
            {
              id: 'd2c1q2',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'An image-processing app crashes during upload spikes and loses jobs. What is the classic fix?',
              options: [
                'Put uploads in an SQS queue; workers in an ASG consume at their own pace',
                'Schedule uploads for nighttime only',
                'Use bigger instances and hope',
                'Have the frontend retry synchronously until the backend responds',
              ],
              correctIndex: 0,
              conceptTag: 'decoupling',
              explanation:
                'A queue decouples producers from consumers: spikes pile up safely in SQS while the worker fleet scales on queue depth. Nothing is lost when workers are busy or die.',
              eli10:
                'Tickets go in the basket. Cooks cook as fast as they can, more cooks show up when the basket is full, and no order is ever dropped on the floor.',
            },
            {
              id: 'd2c1q3',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the service to its resilience role.',
              pairs: [
                { left: 'ALB', right: 'Route HTTP traffic only to healthy targets' },
                { left: 'Auto Scaling group', right: 'Replace failed instances automatically' },
                { left: 'SQS', right: 'Buffer work so spikes never lose jobs' },
                { left: 'SNS', right: 'Push one event to many subscribers at once' },
              ],
              conceptTag: 'ha-elb-asg',
              explanation:
                'Load balancer = traffic health filter, ASG = self-healing fleet, SQS = shock absorber, SNS = megaphone.',
              eli10:
                'Traffic guard, self-repairing lanes, order basket, megaphone.',
            },
            {
              id: 'd2c1q4',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'An SQS consumer reads a message, then crashes before finishing the work. What happens to the message?',
              options: [
                'It is gone forever — SQS deletes on read',
                'It becomes visible again after the visibility timeout and is redelivered',
                'SQS automatically emails the administrator',
                'It moves instantly to another queue',
              ],
              correctIndex: 1,
              conceptTag: 'decoupling',
              explanation:
                'Gotcha: reading only HIDES a message (visibility timeout); it is deleted only when the consumer explicitly deletes it after finishing. A crashed consumer\'s message reappears for another worker — this is why SQS is at-least-once.',
              eli10:
                'Taking a ticket doesn\'t tear it up — it just gets a "being cooked" sticker. If the cook faints, the sticker peels off and another cook takes the ticket.',
            },
          ],
        },
        {
          id: 'd2c2',
          title: 'Islands of Memory (Data Resilience & DR)',
          storyHook:
            'The city\'s memory — its data — must survive anything. Aria: "A copy that stands ready in silence, copies that answer questions, and a plan for the day an entire sky-district burns."',
          scenes: [
            {
              narrative:
                'In the Hall of Records you build two mirrors: a silent twin that takes over if the master scribe collapses (Multi-AZ), and chatty apprentices who answer readers\' questions (read replicas).',
              concept: {
                tag: 'rds-resilience',
                title: 'RDS Multi-AZ vs read replicas',
                explanation:
                  'RDS Multi-AZ keeps a synchronous standby in another AZ purely for failover — it serves no traffic until disaster, when RDS fails over automatically. Read replicas are asynchronous copies that DO serve read traffic to scale reads (and can be promoted manually in a disaster). Multi-AZ = availability; read replicas = read scaling.',
                eli10:
                  'The silent twin sits next to the librarian copying everything instantly, ready to jump in if she faints — but never talks to visitors. The apprentices copy a bit slower and their whole job IS answering visitors\' questions.',
                keyPoints: [
                  'Multi-AZ: synchronous, automatic failover, standby takes NO traffic',
                  'Read replica: asynchronous, serves reads, manual promotion',
                  '"Improve availability" → Multi-AZ; "reads are slow" → read replicas',
                  'S3 is 11 nines durable and replicates across AZs automatically',
                ],
              },
            },
            {
              narrative:
                'Aria unrolls the Doomsday Scrolls: four plans for the day a whole region of the sky catches fire, from a dusty box of blueprints to a fully manned twin city.',
              concept: {
                tag: 'dr-strategies',
                title: 'Disaster recovery: RPO, RTO & the four strategies',
                explanation:
                  'RPO = how much data you can afford to lose; RTO = how long you can afford to be down. Strategies from cheapest/slowest to priciest/fastest: Backup & Restore, Pilot Light (core systems replicated but off), Warm Standby (scaled-down live copy), Multi-site Active/Active (full capacity in both regions).',
                eli10:
                  'RPO: how many diary pages you\'re OK losing. RTO: how long you\'re OK being homeless. Plans: a photo of your house (backup), a house frame with plumbing ready (pilot light), a small furnished cottage you enlarge (warm standby), or two full houses you live in at once (active/active).',
                keyPoints: [
                  'RPO = data loss tolerance; RTO = downtime tolerance',
                  'Backup & Restore < Pilot Light < Warm Standby < Active/Active (cost AND speed)',
                  'Pilot light: data replicated live, compute off until needed',
                  'Warm standby: everything running, just smaller',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd2c2q1',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'Your RDS database is Multi-AZ. The reporting team wants to run heavy read queries "against the standby since it\'s just sitting there". What do you tell them?',
              options: [
                'Great idea — point reports at the standby endpoint',
                'The standby cannot serve any traffic; create a read replica for reports',
                'Enable Multi-AZ twice for a second standby',
                'Reports must run on the primary at midnight',
              ],
              correctIndex: 1,
              conceptTag: 'rds-resilience',
              explanation:
                'Gotcha: the Multi-AZ standby is invisible and serves zero traffic — it exists only for failover. Read traffic offloading is exactly what read replicas are for.',
              eli10:
                'The silent twin\'s only job is to be ready. She never answers questions — hire an apprentice (read replica) for that.',
            },
            {
              id: 'd2c2q2',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Order the disaster-recovery strategies from LOWEST cost (and slowest recovery) to HIGHEST cost (and fastest recovery).',
              items: [
                'Backup & Restore',
                'Pilot Light',
                'Warm Standby',
                'Multi-site Active/Active',
              ],
              conceptTag: 'dr-strategies',
              explanation:
                'Cost and recovery speed rise together: backups are cheap but slow to restore; active/active is expensive but nearly instant.',
              eli10:
                'Photo of your house → house frame → small cottage → two full houses. Each step costs more and gets you home faster.',
            },
            {
              id: 'd2c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'A business demands RTO of ~5 minutes and near-zero RPO for a critical app, at the lowest cost meeting those numbers. Which DR strategy fits?',
              options: [
                'Backup & Restore from S3',
                'Pilot Light',
                'Warm Standby',
                'Multi-site Active/Active',
              ],
              correctIndex: 2,
              conceptTag: 'dr-strategies',
              explanation:
                'Minutes-level RTO with live-replicated data points to Warm Standby — a running, scaled-down copy that scales up on failover. Active/Active also meets it but costs more, violating "lowest cost that meets requirements".',
              eli10:
                'You need to move in within minutes, but don\'t want to pay for two full houses. The furnished cottage you can quickly enlarge is the sweet spot.',
            },
            {
              id: 'd2c2q4',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match the requirement to the right resilience tool.',
              pairs: [
                { left: 'Database survives an AZ outage with no manual action', right: 'RDS Multi-AZ' },
                { left: 'Read-heavy app needs faster queries', right: 'Read replicas' },
                { left: 'Objects must survive the loss of an entire AZ', right: 'S3 (11 nines durability)' },
                { left: 'Failed messages need a place for later inspection', right: 'Dead-letter queue' },
              ],
              conceptTag: 'rds-resilience',
              explanation:
                'Multi-AZ = automatic failover; replicas = read scaling; S3 replicates across AZs by design; DLQs quarantine poison messages.',
              eli10:
                'Silent twin, apprentices, a library that copies every book to three buildings, and a lost-and-found box for broken tickets.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'd2b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Stormbringer vaporizes an entire Availability Zone. Your app: ALB + ASG across 3 AZs (min 6 instances), RDS Multi-AZ with the primary in the destroyed AZ. What does the user experience?',
          options: [
            'Total outage until engineers restore the AZ',
            'Brief database blip during automatic failover; traffic continues on remaining AZs while ASG replaces lost instances',
            'Permanent data loss of recent transactions',
            'The ALB must be manually repointed to the standby',
          ],
          correctIndex: 1,
          conceptTag: 'rds-resilience',
          explanation:
            'This architecture is built for exactly this: ELB health checks drop dead targets, ASG launches replacements in surviving AZs, and RDS promotes its synchronous standby automatically (no data loss, short failover pause).',
          eli10:
            'One table explodes — the other two hold the bridge, new lanes unfold, and the silent twin librarian stands up mid-sentence and keeps writing. Visitors barely notice.',
        },
        {
          id: 'd2b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'Which TWO of these are actual single points of failure the Stormbringer can exploit?',
          options: [
            'A NAT gateway deployed in only one AZ, serving private subnets in all three',
            'An S3 bucket storing user uploads',
            'A single Multi-AZ RDS instance class that is undersized',
            'One EC2 instance hosting the only Redis cache with no replica',
          ],
          correctIndices: [0, 3],
          conceptTag: 'ha-elb-asg',
          explanation:
            'Gotcha: S3 is regionally replicated (not a SPOF), and undersized ≠ single point of failure (that\'s a performance issue). The one-AZ NAT gateway and the lone cache node are true SPOFs — one failure, whole-system impact.',
          eli10:
            'A single drawbridge everyone must cross and a single scribe holding the only copy of the cheat-sheet — those can sink you. The magic library (S3) already has copies everywhere, and a "too small" twin librarian is slow, not fragile.',
        },
        {
          id: 'd2b3',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'Orders must be processed exactly in the sequence customers placed them, and duplicates would double-charge cards. Which service does the Stormbringer fear here?',
          options: [
            'SQS standard queue',
            'SQS FIFO queue',
            'SNS topic',
            'EventBridge with random delays',
          ],
          correctIndex: 1,
          conceptTag: 'decoupling',
          explanation:
            'FIFO queues guarantee ordering and exactly-once processing. Standard queues are at-least-once with best-effort ordering — fine for most work, wrong for payment sequences.',
          eli10:
            'The FIFO basket keeps tickets in a neat single-file line and refuses copies of the same ticket. The regular basket is faster but sometimes shuffles and photocopies.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 3 · HIGH-PERFORMING ARCHITECTURES
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'd3',
      title: 'Design High-Performing Architectures',
      examWeight: 'Domain 3 · 24% of the exam',
      storyIntro:
        'Nimbus stands and cannot fall — but it crawls. Citizens wait, merchants grumble. Aria: "Now we make the city FAST. Put things closer to people, and choose the right vessel for every cargo."',
      bossName: 'The Latency Wyrm',
      bossIntro:
        'A serpent that feeds on every wasted millisecond. Starve it: cache what repeats, place data near its readers, and match each workload to the engine built for it.',
      chapters: [
        {
          id: 'd3c1',
          title: 'The Speed Runes (Caching & Storage Performance)',
          storyHook:
            'Merchants in distant sky-harbors wait ages for goods from the capital. Aria: "Why carry the same painting across the sky a thousand times? Copy it once to every harbor."',
          scenes: [
            {
              narrative:
                'You carve the first speed rune: outposts at every harbor holding copies of popular goods (CloudFront), and a lightning-fast pantry right next to the kitchen for answers the cooks give a hundred times a day (ElastiCache).',
              concept: {
                tag: 'caching',
                title: 'CloudFront & ElastiCache',
                explanation:
                  'CloudFront is a CDN caching content at 400+ edge locations near users — cutting latency for static and dynamic content and reducing origin load. ElastiCache (Redis/Memcached) is in-memory caching for database query results and session data, turning repeated millisecond-heavy DB reads into microsecond memory reads. DynamoDB has its own cache, DAX.',
                eli10:
                  'CloudFront puts a copy of the popular painting in every harbor, so nobody sails to the capital for it. ElastiCache is a snack shelf next to the cook — the answers to the most common questions sit right there instead of in the basement archive.',
                keyPoints: [
                  '"Global users, slow content" → CloudFront',
                  '"Same DB queries repeated, DB overloaded" → ElastiCache',
                  'Redis: replication, persistence, sorted sets (leaderboards); Memcached: simple, multi-threaded',
                  'DAX = purpose-built cache in front of DynamoDB',
                ],
              },
            },
            {
              narrative:
                'Next, the cargo vessels. The old city shipped everything in one kind of crate. You commission three: personal chests bolted to one ship, shared holds many ships mount at once, and the infinite magic warehouse.',
              concept: {
                tag: 'storage-perf',
                title: 'EBS vs EFS vs S3 & instance store',
                explanation:
                  'EBS is block storage attached to a single instance in one AZ (gp3 general purpose, io2 for high-IOPS databases). EFS is a shared POSIX file system mountable by many instances across AZs, scaling automatically. S3 is object storage accessed by API — infinitely scalable, not a file system. Instance store is ephemeral on-host NVMe: blazing fast, data gone when the instance stops.',
                eli10:
                  'EBS is your own school backpack — one owner. EFS is the class bookshelf everyone can use at once. S3 is a magic warehouse that takes anything through a mail slot. Instance store is writing on a whiteboard: super fast, wiped when class ends.',
                keyPoints: [
                  'EBS: one instance, one AZ; io2 for high-IOPS databases',
                  'EFS: shared across many instances and AZs, Linux/POSIX',
                  'S3: objects via API, effectively unlimited',
                  'Instance store: fastest, ephemeral — only for scratch/temp data',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd3c1q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Users in Australia complain a US-hosted site loads slowly, mostly images and video. Cheapest effective fix?',
              options: [
                'Launch a full copy of the stack in Sydney',
                'Serve the content through CloudFront',
                'Upgrade the US servers to bigger instances',
                'Ask users to use faster internet',
              ],
              correctIndex: 1,
              conceptTag: 'caching',
              explanation:
                'Static/media content is CloudFront\'s home turf: cached at edges near users, no second stack required. A regional copy works but costs far more.',
              eli10:
                'Put a copy of the painting in the Sydney harbor. Don\'t build a second capital city just to hang one painting.',
            },
            {
              id: 'd3c1q2',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the storage to the workload.',
              pairs: [
                { left: 'EBS io2', right: 'Self-managed PostgreSQL needing consistent high IOPS' },
                { left: 'EFS', right: '20 web servers sharing the same content directory' },
                { left: 'S3', right: 'Millions of user-uploaded photos served via API' },
                { left: 'Instance store', right: 'Scratch space for a video transcode job' },
              ],
              conceptTag: 'storage-perf',
              explanation:
                'Databases want dedicated high-IOPS block storage; shared directories want EFS; object workloads want S3; disposable scratch data can use ephemeral instance store.',
              eli10:
                'Backpack for the runner, bookshelf for the class, magic warehouse for the photo mountain, whiteboard for rough work.',
            },
            {
              id: 'd3c1q3',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'A team stores a critical database\'s files on instance store volumes "because NVMe is fastest". The instance is stopped and started. What greets them?',
              options: [
                'Their data, slightly slower',
                'Their data, fully intact — AWS snapshots instance store automatically',
                'An empty volume — instance store is ephemeral and was wiped',
                'A bill for data recovery services',
              ],
              correctIndex: 2,
              conceptTag: 'storage-perf',
              explanation:
                'Gotcha: instance store lives on the physical host; stop/start moves you to a new host and the data is gone. Its speed is real, but it\'s for temporary data only — durable databases belong on EBS (or managed services).',
              eli10:
                'The whiteboard is the fastest place to write — and the janitor wipes it every night. Never keep your only copy of anything on the whiteboard.',
            },
            {
              id: 'd3c1q4',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A read-heavy app hammers RDS with the same product-catalog queries thousands of times a minute. Best first move?',
              options: [
                'Shard the database across regions',
                'Add ElastiCache and serve repeated reads from memory',
                'Convert everything to S3',
                'Double the RDS instance size every month',
              ],
              correctIndex: 1,
              conceptTag: 'caching',
              explanation:
                'Identical repeated reads are the textbook cache-aside case: serve them from ElastiCache in microseconds and cut the database load dramatically. Scaling the DB forever is the expensive treadmill.',
              eli10:
                'If everyone keeps asking "what\'s for lunch?", write it on the snack shelf. Don\'t hire a bigger librarian to keep answering the same question.',
            },
          ],
        },
        {
          id: 'd3c2',
          title: 'Rivers of Data (Databases & Streams)',
          storyHook:
            'Data flows through Nimbus like rivers — orders, clicks, sensor pulses from ten thousand sky-lanterns. Aria: "Stop forcing every river through one canal. Give each current the channel carved for it."',
          scenes: [
            {
              narrative:
                'In the Hall of Channels you study the two great vessels: the strict ledger-keeper who checks every rule (relational), and the infinitely wide river that answers by key in a blink (DynamoDB).',
              concept: {
                tag: 'db-choice',
                title: 'RDS/Aurora vs DynamoDB',
                explanation:
                  'RDS/Aurora fit relational data: SQL, joins, transactions, complex queries. Aurora is AWS\'s cloud-native engine — up to 15 replicas, 6-way storage replication, MySQL/Postgres compatible. DynamoDB is serverless NoSQL: single-digit-millisecond key-value access at any scale, on-demand capacity, Global Tables — but no SQL joins. Purpose-built extras: Redshift (analytics warehouse), OpenSearch (full-text search).',
                eli10:
                  'The ledger-keeper (SQL) is great when facts connect — "which customers bought which toys?" DynamoDB is a magic locker wall: shout a locker number, get the contents instantly, even with a billion lockers. But lockers can\'t answer "which lockers contain red toys?" easily.',
                keyPoints: [
                  'Joins, transactions, complex queries → RDS/Aurora',
                  'Key-value at massive scale, serverless → DynamoDB',
                  'Millisecond lookups + huge or spiky scale = DynamoDB signal',
                  'Analytics over petabytes → Redshift, not your OLTP database',
                ],
              },
            },
            {
              narrative:
                'At the river delta, ten thousand sky-lanterns pulse telemetry every second. You raise the stream-gates that swallow the flood in real time and pass it on in order.',
              concept: {
                tag: 'streaming',
                title: 'Kinesis & real-time ingestion',
                explanation:
                  'Kinesis Data Streams ingests high-throughput real-time data (clickstreams, IoT, logs) with ordered, replayable shards consumed by multiple applications. Data Firehose is the no-code cousin: near-real-time delivery straight into S3/Redshift/OpenSearch. SQS is task queuing (each message consumed once); Kinesis is streaming (many readers, replay, time-ordered).',
                eli10:
                  'Kinesis is a moving conveyor river: everything floats by in order, several watchers can study the same water, and you can rewind the river. Firehose is a pipe that just pours the river into your warehouse. SQS is different — it\'s tickets in a basket, each grabbed by exactly one cook.',
                keyPoints: [
                  '"Real-time", "clickstream", "IoT telemetry" → Kinesis',
                  '"Just land the stream in S3/Redshift" → Firehose',
                  'Kinesis: multiple consumers + replay; SQS: one consumer per message',
                  'Ordering within a shard/partition key',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd3c2q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'A gaming app needs player-session lookups by ID with single-digit-millisecond latency at millions of requests per second. Which database?',
              options: ['RDS MySQL', 'DynamoDB', 'Redshift', 'Aurora Serverless with joins'],
              correctIndex: 1,
              conceptTag: 'db-choice',
              explanation:
                '"Key lookup + millisecond latency + massive scale" is DynamoDB\'s exact signature. Relational engines can\'t promise that at that scale; Redshift is for analytics.',
              eli10:
                'A billion lockers, each opened instantly by its number — that\'s the magic locker wall.',
            },
            {
              id: 'd3c2q2',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'A team picks DynamoDB for their e-commerce reporting system because "it scales infinitely". Reports need complex joins across orders, customers, and inventory with ad-hoc SQL. What\'s the flaw?',
              options: [
                'DynamoDB is too expensive at any scale',
                'DynamoDB has no native joins or ad-hoc SQL — relational analytics is the wrong workload for it',
                'DynamoDB cannot store order data',
                'There is no flaw; scale always wins',
              ],
              correctIndex: 1,
              conceptTag: 'db-choice',
              explanation:
                'Gotcha: "scales infinitely" seduces teams into the wrong tool. DynamoDB scales key-value access, not relational queries — joins and ad-hoc analytics belong in RDS/Aurora or Redshift.',
              eli10:
                'The locker wall is amazing at "open locker 47" and terrible at "which lockers have red toys AND belong to kids in grade 5?" Pick the ledger-keeper for connect-the-dots questions.',
            },
            {
              id: 'd3c2q3',
              type: 'matching',
              difficulty: 'advanced',
              prompt: 'Match each data flow to the right channel.',
              pairs: [
                { left: 'Kinesis Data Streams', right: 'Real-time clickstream read by 3 different apps' },
                { left: 'Data Firehose', right: 'Continuously land IoT data into S3, no code' },
                { left: 'SQS', right: 'Background jobs each processed by exactly one worker' },
                { left: 'Redshift', right: 'SQL analytics across years of sales data' },
              ],
              conceptTag: 'streaming',
              explanation:
                'Streams for multi-reader real-time, Firehose for zero-code delivery, SQS for one-shot task processing, Redshift for warehouse analytics.',
              eli10:
                'Conveyor river with many watchers, a pour-spout into the warehouse, the ticket basket, and the giant math library.',
            },
            {
              id: 'd3c2q4',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Build the classic real-time analytics pipeline, in order, from device to dashboard.',
              items: [
                'IoT devices emit events',
                'Kinesis Data Streams ingests them',
                'Firehose delivers them to S3',
                'Athena/QuickSight query and visualize',
              ],
              conceptTag: 'streaming',
              explanation:
                'Devices → stream ingestion → managed delivery to storage → query/visualization is the canonical serverless analytics flow.',
              eli10:
                'Lanterns blink → river carries the blinks → pipe pours them into the warehouse → the wizard draws pictures from the pile.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'd3b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Latency Wyrm attacks a global app: static assets slow worldwide, product queries hammering RDS, and session state pinned to individual servers breaking scale-in. Which combo starves the Wyrm completely?',
          options: [
            'Bigger EC2 instances everywhere',
            'CloudFront for assets + ElastiCache for repeated queries + sessions moved to ElastiCache/DynamoDB',
            'Multi-AZ RDS and nothing else',
            'Move everything to one huge server closer to most users',
          ],
          correctIndex: 1,
          conceptTag: 'caching',
          explanation:
            'Each symptom has a matching cure: edge caching for global assets, in-memory cache for hot queries, and externalized session state so any instance can serve any user (enabling clean auto scaling).',
          eli10:
            'Paintings in every harbor, a snack shelf for repeated questions, and everyone\'s coat checked at a shared cloakroom instead of one waiter\'s arms.',
        },
        {
          id: 'd3b2',
          type: 'mcq',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'To speed up DynamoDB reads that are already ~5 ms, a team adds ElastiCache Redis and writes custom cache-sync code. The Wyrm smiles. What did they miss?',
          options: [
            'Redis cannot cache DynamoDB data',
            'DAX exists — a purpose-built, API-compatible DynamoDB cache requiring no custom sync code',
            'DynamoDB cannot go faster than 5 ms under any circumstances',
            'They should have used Memcached instead of Redis',
          ],
          correctIndex: 1,
          conceptTag: 'caching',
          explanation:
            'Gotcha: hand-rolling cache invalidation for DynamoDB re-invents DAX badly. DAX is drop-in (same API), microsecond reads, no sync code to maintain.',
          eli10:
            'They built a wobbly snack shelf from scratch when the locker wall already sells a snap-on speed shelf made exactly for it.',
        },
        {
          id: 'd3b3',
          type: 'multi',
          difficulty: 'advanced',
          prompt:
            'Which TWO statements about the Wyrm\'s favorite misconfigurations are TRUE?',
          options: [
            'EFS can be mounted by many instances across AZs simultaneously',
            'An EBS volume can be attached to instances in different AZs at once',
            'S3 is a POSIX file system you mount like a disk',
            'Kinesis allows multiple consumers to replay the same stream',
          ],
          correctIndices: [0, 3],
          conceptTag: 'storage-perf',
          explanation:
            'EFS is the multi-instance, multi-AZ shared file system, and Kinesis streams are replayable by many consumers. EBS is locked to one AZ (and normally one instance); S3 is object storage behind an API, not a mountable POSIX disk.',
          eli10:
            'The class bookshelf really is shared, and the conveyor river really can rewind. But a backpack can\'t be worn by two kids in different cities, and the magic warehouse has a mail slot, not a drawer you can rummage in.',
        },
      ],
    },

    // ─────────────────────────────────────────────────────────────────────
    // DOMAIN 4 · COST-OPTIMIZED ARCHITECTURES
    // ─────────────────────────────────────────────────────────────────────
    {
      id: 'd4',
      title: 'Design Cost-Optimized Architectures',
      examWeight: 'Domain 4 · 20% of the exam',
      storyIntro:
        'Nimbus is secure, resilient, and fast — and hemorrhaging gold. The treasury sends a final quest: keep every quality you\'ve built, but pay only for what the city truly uses.',
      bossName: 'The Gilded Glutton',
      bossIntro:
        'A dragon grown fat on idle instances, forgotten volumes, and data hoarded at premium prices. It cannot digest an architecture where every coin is spent on purpose.',
      chapters: [
        {
          id: 'd4c1',
          title: 'The Golden Ledger (Compute Pricing)',
          storyHook:
            'The treasury ledger shows towers burning gold while empty. Aria: "There are four ways to pay for a tower. The wise city uses all four — each where it belongs."',
          scenes: [
            {
              narrative:
                'The treasurer spreads four contracts on the table: pay-as-you-go, a loyalty pledge, the auction of interruptible towers, and letting go of towers entirely.',
              concept: {
                tag: 'compute-pricing',
                title: 'On-Demand, Savings Plans/RIs, Spot & serverless',
                explanation:
                  'On-Demand: full price, zero commitment — for unpredictable or short-term workloads. Savings Plans / Reserved Instances: up to ~72% off for a 1-3 year commitment — for steady baseline load. Spot: up to 90% off spare capacity that AWS can reclaim with a 2-minute warning — only for interruption-tolerant work. Lambda/Fargate: pay per use, zero idle cost — for spiky or occasional workloads.',
                eli10:
                  'Full-price bus ticket anytime (On-Demand), a yearly pass that\'s way cheaper if you ride daily (Savings Plan), super-cheap standby seats where you might get bumped off mid-ride (Spot), and a taxi you only pay for during the actual ride (Lambda).',
                keyPoints: [
                  'Steady 24/7 baseline → Savings Plans / Reserved',
                  'Batch, CI, fault-tolerant workers → Spot (2-min reclaim warning)',
                  'Spiky/rare traffic → Lambda/Fargate (no idle cost)',
                  'Unpredictable but uninterruptible → On-Demand',
                ],
              },
            },
            {
              narrative:
                'You audit the towers: giants doing mouse-work, lights burning in empty halls. The treasurer teaches the second art: right-sizing, and watching the ledger itself.',
              concept: {
                tag: 'rightsizing',
                title: 'Right-sizing & cost visibility',
                explanation:
                  'Right-sizing matches instance types to actual utilization (Compute Optimizer recommends). Stop non-production resources off-hours; delete unattached EBS volumes and idle load balancers. Cost Explorer analyzes spend, AWS Budgets alerts before overruns, and cost allocation tags attribute spend to teams.',
                eli10:
                  'Don\'t hire a giant to carry one letter, turn off the lights when school\'s closed, and check the piggy bank often — with an alarm that rings BEFORE the money runs out, not after.',
                keyPoints: [
                  'Compute Optimizer/CloudWatch reveal over-provisioning',
                  'Stop dev/test at night and weekends (~65% saved)',
                  'Budgets = proactive alerts; Cost Explorer = analysis; tags = who spent it',
                  'Delete orphaned EBS volumes, old snapshots, idle ELBs',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd4c1q1',
              type: 'matching',
              difficulty: 'medium',
              prompt: 'Match the workload to its cheapest sensible pricing model.',
              pairs: [
                { left: 'Steady API serving traffic 24/7 for years', right: 'Savings Plan / Reserved' },
                { left: 'Nightly batch render that can restart anytime', right: 'Spot' },
                { left: 'Webhook handler firing a few times an hour', right: 'Lambda' },
                { left: 'One-week unpredictable marketing campaign', right: 'On-Demand' },
              ],
              conceptTag: 'compute-pricing',
              explanation:
                'Commit for the steady base, auction for interruptible work, pay-per-use for spiky triggers, full flexibility for short unpredictable bursts.',
              eli10:
                'Yearly pass for the daily commute, standby seats for flexible trips, taxi for rare errands, normal ticket for the odd week of chaos.',
            },
            {
              id: 'd4c1q2',
              type: 'mcq',
              difficulty: 'medium',
              gotcha: true,
              prompt:
                'A team wants Spot instances for their production payment-processing API to save 90%. Why is this a trap?',
              options: [
                'Spot instances are slower than On-Demand',
                'Spot capacity can be reclaimed with 2 minutes\' notice — wrong for uninterruptible, customer-facing work',
                'Spot instances cannot run inside a VPC',
                'It isn\'t a trap; Spot is ideal for payment APIs',
              ],
              correctIndex: 1,
              conceptTag: 'compute-pricing',
              explanation:
                'Gotcha: the 90% discount exists BECAUSE AWS can take the capacity back at any moment. Interruption-tolerant workloads only — a payment API mid-transaction is the opposite.',
              eli10:
                'Standby seats are cheap because you might get bumped mid-flight. Fine for a beach trip, terrible while performing surgery.',
            },
            {
              id: 'd4c1q3',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Dev and test environments run 24/7 but are used only on weekday work hours. Simplest big saving?',
              options: [
                'Buy 3-year Reserved Instances for them',
                'Schedule them to stop nights and weekends',
                'Move them to another region',
                'Convert them all to the largest instance size for efficiency',
              ],
              correctIndex: 1,
              conceptTag: 'rightsizing',
              explanation:
                'Roughly 65% of the week is nights and weekends — stopping unused environments saves it immediately. Reserving a wasteful pattern just locks in the waste.',
              eli10:
                'Turn off the classroom lights when nobody\'s there. Don\'t sign a 3-year contract to keep them on cheaper.',
            },
            {
              id: 'd4c1q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'Finance wants an alert BEFORE monthly spend exceeds $10k, plus a breakdown of which team spends what. Which pair delivers?',
              options: [
                'CloudWatch Logs + SNS',
                'AWS Budgets alerts + cost allocation tags in Cost Explorer',
                'Trusted Advisor alone',
                'A spreadsheet updated quarterly',
              ],
              correctIndex: 1,
              conceptTag: 'rightsizing',
              explanation:
                'Budgets fires proactive threshold alerts (including forecasted overruns); cost allocation tags let Cost Explorer slice spend by team/project.',
              eli10:
                'An alarm that rings when the piggy bank is ALMOST empty, plus name stickers on every coin so you know who spent it.',
            },
          ],
        },
        {
          id: 'd4c2',
          title: 'The Frugal Waters (Storage & Transfer Costs)',
          storyHook:
            'The warehouse bill stuns the treasury: ancient scrolls nobody reads, stored on the most expensive shelves in the city. Aria: "Let the shelves themselves move old scrolls to the deep archives."',
          scenes: [
            {
              narrative:
                'You walk the warehouse tiers: the bright front shelves, the discount shelf that guesses for you, the cold cellar, and the deep-freeze vault where scrolls sleep for years.',
              concept: {
                tag: 's3-classes',
                title: 'S3 storage classes & lifecycle policies',
                explanation:
                  'S3 Standard for hot data; Intelligent-Tiering auto-moves objects between tiers based on access (ideal for unknown patterns); Standard-IA for infrequent access (retrieval fee); Glacier Instant/Flexible for archives (minutes-hours); Glacier Deep Archive cheapest (~12h retrieval). Lifecycle policies transition and expire objects automatically.',
                eli10:
                  'Front shelf for favorite toys, a robot shelf that moves toys up or down by how often you play (Intelligent-Tiering), the attic for rarely-used stuff (IA), and a deep freezer for things you\'ll want maybe once in years — cheapest, but thawing takes hours.',
                keyPoints: [
                  'Unknown/changing access pattern → Intelligent-Tiering',
                  'Compliance archives, retrieval can wait hours → Glacier Deep Archive',
                  'IA classes charge per-GB retrieval — wrong for hot data',
                  'Lifecycle rules automate transitions and expiry (e.g., 30d → IA, 90d → Glacier)',
                ],
              },
            },
            {
              narrative:
                'Finally the treasurer traces the golden toll-roads: gold flows when cargo LEAVES the kingdom or crosses district lines — but arriving cargo is free.',
              concept: {
                tag: 'transfer-costs',
                title: 'Data transfer economics',
                explanation:
                  'Data INTO AWS is free; data OUT to the internet is billed per GB. Cross-AZ and cross-Region transfer costs money too. CloudFront reduces egress cost and S3 origin load. VPC gateway endpoints for S3/DynamoDB remove NAT gateway processing charges for that traffic — a classic exam cost fix.',
                eli10:
                  'Bringing toys INTO the castle: free. Mailing them out or between towers: costs coins. The harbor outposts (CloudFront) mail popular toys cheaper, and there\'s a free secret tunnel from your castle straight to the warehouse (gateway endpoint) so you stop paying the toll bridge (NAT).',
                keyPoints: [
                  'Ingress free; egress and cross-AZ/Region billed',
                  'S3/DynamoDB traffic via NAT gateway = avoidable cost → gateway endpoint (free)',
                  'CloudFront cuts egress cost for popular content',
                  'Keep chatty services in the same AZ where resilience allows',
                ],
              },
            },
          ],
          questions: [
            {
              id: 'd4c2q1',
              type: 'mcq',
              difficulty: 'medium',
              prompt:
                'Seven years of compliance logs must be kept, are read perhaps once a decade, and retrieval can take a day. Cheapest home?',
              options: ['S3 Standard', 'S3 Standard-IA', 'S3 Glacier Deep Archive', 'EBS snapshots'],
              correctIndex: 2,
              conceptTag: 's3-classes',
              explanation:
                'Deep Archive is built for exactly this: cheapest per GB, ~12-hour retrieval, perfect for keep-just-in-case compliance data.',
              eli10:
                'Papers you must keep but almost never read go in the deep freezer — costs pennies, takes a while to thaw, and that\'s fine.',
            },
            {
              id: 'd4c2q2',
              type: 'ordering',
              difficulty: 'medium',
              prompt:
                'Design the lifecycle of an uploaded document, from creation to deletion, in the standard cost-optimizing order.',
              items: [
                'Day 0: S3 Standard (hot, frequently accessed)',
                'Day 30: transition to Standard-IA',
                'Day 180: transition to Glacier Deep Archive',
                'Year 7: expire (delete) the object',
              ],
              conceptTag: 's3-classes',
              explanation:
                'Lifecycle rules move data down the cost ladder as access cools, then delete it when retention ends — no human ever touches a shelf.',
              eli10:
                'New toy on the front shelf → attic after a month → deep freezer after six → given away after seven years. The shelves do the moving themselves.',
            },
            {
              id: 'd4c2q3',
              type: 'mcq',
              difficulty: 'advanced',
              gotcha: true,
              prompt:
                'To save money, a team moves a bucket serving thousands of user downloads per day from S3 Standard to Standard-IA. The next bill is HIGHER. Why?',
              options: [
                'Standard-IA has higher per-GB storage prices',
                'IA charges per-GB retrieval fees — hot data in a "cold" class costs more, not less',
                'The move itself costs thousands of dollars forever',
                'Bills always rise the month after any change',
              ],
              correctIndex: 1,
              conceptTag: 's3-classes',
              explanation:
                'Gotcha: "IA is cheaper" is only true for data you rarely touch. Its retrieval fees mean frequently-accessed data costs MORE than in Standard. Match the class to the access pattern, not to the price sheet.',
              eli10:
                'The attic is cheap rent but charges you a coin every time you fetch a toy. If you fetch toys all day, the attic costs more than the shelf.',
            },
            {
              id: 'd4c2q4',
              type: 'mcq',
              difficulty: 'advanced',
              prompt:
                'Private-subnet EC2 instances push terabytes to S3 through a NAT gateway, and NAT processing charges dominate the bill. The fix?',
              options: [
                'A bigger NAT gateway',
                'A VPC gateway endpoint for S3 — free path, no NAT processing charges',
                'Compress the data and keep paying NAT',
                'Move the instances to public subnets with public IPs',
              ],
              correctIndex: 1,
              conceptTag: 'transfer-costs',
              explanation:
                'Gateway endpoints for S3/DynamoDB route traffic privately at no charge, bypassing the NAT gateway entirely — a signature exam cost-optimization.',
              eli10:
                'Stop paying the toll bridge to visit the warehouse — there\'s a free tunnel that goes straight there.',
            },
          ],
        },
      ],
      bossQuestions: [
        {
          id: 'd4b1',
          type: 'mcq',
          difficulty: 'advanced',
          prompt:
            'The Gilded Glutton guards a bill: 20 m5.4xlarge On-Demand instances at 8% CPU 24/7, running a steady internal API. The single deepest cut, keeping the workload as-is architecturally?',
          options: [
            'Spot instances for the whole fleet',
            'Right-size to much smaller instances, then cover the steady baseline with a Savings Plan',
            'Add auto scaling to the oversized fleet',
            'Move the instances to another region',
          ],
          correctIndex: 1,
          conceptTag: 'rightsizing',
          explanation:
            '8% CPU means the fleet is ~10x oversized: right-size first, then commit to the (now small) steady baseline. Spot is wrong for a steady internal API; scaling oversized instances still wastes per-instance.',
          eli10:
            'Swap the 20 giants for a few normal workers, THEN buy them the cheap yearly passes. Never buy yearly passes for giants doing mouse-work.',
        },
        {
          id: 'd4b2',
          type: 'multi',
          difficulty: 'advanced',
          gotcha: true,
          prompt:
            'The Glutton whispers cost "wisdom". Which TWO of its claims are LIES?',
          options: [
            '"Data transfer INTO AWS from the internet is billed per GB"',
            '"Glacier Deep Archive can serve your website\'s images directly to visitors"',
            '"Intelligent-Tiering suits data with unpredictable access patterns"',
            '"Stopping an EC2 instance stops its compute charges"',
          ],
          correctIndices: [0, 1],
          conceptTag: 'transfer-costs',
          explanation:
            'Lies: ingress is free (egress is what costs), and Deep Archive needs hours-long restores — it cannot serve live traffic. The other two are true (though stopped instances still pay for EBS storage).',
          eli10:
            'Bringing toys home is free — the dragon lied. And the deep freezer can\'t hand snacks to guests at the door; thawing takes hours. The robot shelf claim and the light-switch claim were actually true.',
        },
        {
          id: 'd4b3',
          type: 'matching',
          difficulty: 'advanced',
          prompt: 'Final audit: match each waste the Glutton hoards to its slayer.',
          pairs: [
            { left: 'Unattached EBS volumes from deleted instances', right: 'Audit and delete (Trusted Advisor flags them)' },
            { left: 'S3 traffic paying NAT processing fees', right: 'VPC gateway endpoint' },
            { left: 'Steady predictable compute at On-Demand rates', right: 'Savings Plan commitment' },
            { left: 'Old logs on S3 Standard forever', right: 'Lifecycle policy to Glacier + expiry' },
          ],
          conceptTag: 'rightsizing',
          explanation:
            'Orphaned storage gets deleted, avoidable tolls get free tunnels, steady load gets commitments, and aging data rides the lifecycle ladder down.',
          eli10:
            'Throw out empty boxes, use the free tunnel, buy the yearly pass for the daily ride, and let the shelves move old stuff to the freezer on their own.',
        },
      ],
    },
  ],
};
