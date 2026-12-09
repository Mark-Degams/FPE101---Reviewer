import { Lesson } from '../types/study';

export const MODULE_4_LESSONS: Lesson[] = [
  {
    id: 'm4-l1',
    moduleId: 4,
    moduleTitle: 'Module 4: Resolving Conflict',
    lessonNumber: 1,
    title: 'Responses to Conflict (Thomas-Kilmann & Castro-Galace)',
    sourcePages: 'Pages 150–155',
    readMinutes: 10,
    objectives: [
      'Identify the five patterns/styles of responding to conflict.',
      'Map each style across Assertiveness vs. Cooperativeness (Thomas-Kilmann) and Concern for Goals vs. Concern for Relationships (Castro & Galace).',
      'Select the optimal response strategy across real-life personal, workplace, and community scenarios.',
    ],
    summaryLead:
      'Conflict responses represent movements "away from," "toward," or "against" others across five strategic modes—Avoidance, Accommodation, Compromise, Competition, and Collaboration—with no single style fitting every situation.',
    diagramId: 'thomas-kilmann',
    diagramCaption:
      'Thomas-Kilmann Conflict Mode grid plotting Assertiveness (concern for goals) against Cooperativeness (concern for relationships).',
    extraDiagrams: [
      {
        diagramId: 'castro-galace-axes',
        caption:
          'Figure 2 (Castro & Galace, 2010 — p. 151): Conflict styles plotted by Importance of issues / concern for goals vs. Importance of and concern for relationships.',
      },
    ],
    sections: [
      {
        heading: 'Two Complementary Models: Thomas-Kilmann (1974) & Castro-Galace (2010)',
        paragraphs: [
          'Castro and Galace (2010) explain that conflict styles mirror interpersonal movements: "movements away" (Avoidance), "movements toward" (Accommodation/Collaboration), or "movements against" (Competition). Thomas and Kilmann (1974) plot these along Assertiveness (satisfying your own concerns) and Cooperativeness (satisfying the other’s concerns), while Castro and Galace’s Figure 2 maps Importance of Goals/Issues against Importance of and Concern for Relationships.',
          'Each individual’s unique response is shaped by perception, traits, feelings, interpretations, interests, and goals—and visibly shapes how the other party reacts in turn.',
        ],
        table: {
          title: 'Five Conflict Styles & Complete "When to Use" Decision Guide',
          headers: ['Style & Outcome Motto', 'Position & Mindset', 'When to Use (Full Module Criteria)'],
          rows: [
            [
              'Avoidance ("Do nothing." · Both lose / Deadlock)',
              'Unassertive · Uncooperative. Moves away, denies/hides conflict, hopes time solves it. Low concern for issues & relationships; prolonging makes resolution harder.',
              '• Issue is unimportant or more pressing issues exist.\n• No chance of satisfying concerns (low power or unchangeable condition).\n• Potential confrontation costs outweigh benefits (e.g., angry road-rage motorist).\n• Need to let people cool down and regain composure.\n• Gathering more information outweighs immediate action.\n• Others can resolve it more effectively, or issue is merely symptomatic.',
            ],
            [
              'Accommodation ("I lose, you win.")',
              'Unassertive · Very Cooperative. Neglects own concerns to satisfy other; selflessly generous or yields to keep peace. Ignores issues, prioritizes relationship.',
              '• You realize you are wrong—to allow a better solution, learn, and show reasonableness.\n• Issue is far more important to the other person than to you (goodwill gesture).\n• Building social credits for later important issues.\n• Outmatched and losing where competition only worsens damage.\n• Preserving harmony and avoiding disruption is paramount.\n• Helping employees/learners develop by letting them experiment and learn from mistakes.',
            ],
            [
              'Compromise ("You lose, I lose" / "Both win and lose something")',
              'Moderately Assertive · Moderately Cooperative. Seeks expedient middle ground, splitting the difference or trading concessions via democratic give-and-take.',
              '• Goals are moderately important but not worth disruption of more assertive modes.\n• Two opponents with equal power are strongly committed to mutually exclusive goals (e.g., labor–management bargaining).\n• Achieving a temporary settlement of a complex issue.\n• Arriving at an expedient solution under time pressure as backup when collaboration or competition fails.',
            ],
            [
              'Competition / Confrontation / Domination ("I win, you lose.")',
              'Very Assertive · Uncooperative. Movement against another; power-oriented litigation/arbitration/coercion believing "I am right, they are wrong." Issues high, relationships least considered.',
              '• Quick, decisive action is vital (e.g., emergencies).\n• Implementing important but unpopular courses of action (cost cutting, discipline, enforcing unpopular rules).\n• Issues vital to organizational welfare when you know you are right.\n• Protecting yourself from people who exploit noncompetitive behavior.',
            ],
            [
              'Collaboration / Cooperation ("I win, you win.")',
              'Very Assertive · Very Cooperative. Interest-based negotiation & mediation moving toward each other to satisfy both parties fully; tests assumptions and integrates views.',
              '• Finding an integrative solution when both parties’ concerns are too important to compromise.\n• Objective is to learn, test assumptions, and understand others’ views.\n• Merging insights from different perspectives on a problem.\n• Gaining commitment by incorporating others’ concerns into consensus.\n• Working through hard feelings interfering with a relationship.',
            ],
          ],
        },
      },
    ],
    concreteExamples: [
      'Road-Rage Motorists: Avoidance is smartest—confrontation risks triggering violent escalation over a trivial moment.',
      'Neighbors & Encroaching Trees: Avoidance fails completely here; neighbors must Compromise or Collaborate through dialogue so both live harmoniously.',
    ],
    examTraps: [
      'Notice the subtle wording in the module: Compromise heading says "You lose, I lose," while Figure 2 says "Both parties win and lose something"—both highlight partial sacrifice on each side!',
      'Avoidance is NOT always cowardly—in emergencies of safety or high anger, stepping back to let people cool down is conflict-sensitive wisdom.',
      'Competition is NOT always immoral—emergencies and vital rule/safety enforcement explicitly call for decisive Competition.',
    ],
    examFocus: [
      'Know all 5 modes with both Thomas-Kilmann axes (Assertiveness/Cooperativeness) and Castro-Galace Figure 2 labels (litigation/arbitration under Confrontation; interest-based mediation/negotiation under Cooperation; deadlock under Avoidance).',
      'Memorize at least 3 "When to Use" triggers for every single style.',
    ],
    keyTakeaways: [
      'Conflict responses reflect movements away, toward, or against others across five styles.',
      'No single mode is universally best; effective peacebuilders adapt to power balance, time pressure, and relationship stakes.',
      'Collaboration yields integrative Win–Win solutions when both goals and relationships cannot be sacrificed.',
    ],
    references: [
      'Thomas-Kilmann Conflict Model (1974) cited in LSU (2014). Effective Conflict Resolution Strategies.',
      'Navarro-Castro, L. & Galace, J. (2010); Schilling, K. (2012); CPCS Cambodia Training Notes (2018).',
    ],
  },
  {
    id: 'm4-l2',
    moduleId: 4,
    moduleTitle: 'Module 4: Resolving Conflict',
    lessonNumber: 2,
    title: 'Effective Communication & Dialogue',
    sourcePages: 'Pages 156–159',
    readMinutes: 8,
    objectives: [
      'Review the nature and nine essential elements of communication.',
      'Apply Schilling’s six guidelines for effective conflict communication.',
      'Explain dialogue, four reasons dialogue fails, and the dispositions/qualities of a good dialogue party.',
    ],
    summaryLead:
      'Communication (from Latin communicare, "sharing") transforms conflict when speakers use clear, concrete "I" messages, state wishes rather than coercive demands, and enter genuine dialogue marked by openness, silence, position, tension, and patience.',
    diagramId: 'communication-dialogue',
    diagramCaption:
      'Communication: A Conversation cycle (p. 156) showing mutual Sender & Receiver actions: Listen, Understand, Feedback, Ask, and Respond across Message (Medium).',
    extraDiagrams: [
      {
        diagramId: 'three-steps-dialogue',
        caption:
          'Three (3) Steps to Dialogue infographic alongside the 3 Features and 7-Step Process of Dialogue in Peacebuilding (p. 158).',
      },
    ],
    sections: [
      {
        heading: 'Nature & Nine Elements of Communication',
        paragraphs: [
          'Derived from the Latin communicare ("sharing"), communication is the sharing of knowledge, needs, feelings, values, thoughts, perceptions, ideas, opinions, and interests. McCormack (2014) defines it as sharing and conveying messages across channels, contexts, media, and cultures using spoken words, written words, and nonverbal actions—to accomplish tasks, express emotions, build relationships, motivate, or make informed decisions.',
          'Every communicative exchange involves nine elements: (1) Speaker, (2) Message, (3) Encoding, (4) Channel/Medium, (5) Decoding, (6) Receiver, (7) Feedback, (8) Context, and (9) Barrier. As illustrated in the conversation cycle (p. 156), both parties simultaneously act as Sender and Receiver—continuously practicing five core behaviors: Listen, Understand, Feedback, Ask, and Respond.',
        ],
      },
      {
        heading: 'Schilling’s Six Ways to Make Communication Effective (2012)',
        paragraphs: [
          'Katharina Schilling outlines six disciplined habits that prevent defensive escalation in conflict:',
        ],
        bullets: [
          '1. Be explicit and clear — Eliminates guesswork and speculation; conveys honesty and openness.',
          '2. Be concrete — Straightforward, uncomplicated speech aligned with inner beliefs and real emotions.',
          '3. Convey "I" messages — Speaking in the first-person singular takes personal responsibility for feelings, wishes, needs, and opinions authentically while avoiding blaming generalizations.',
          '4. Respect others — Genuine underlying respect expressed through tone of voice, gestures, and body posture drastically cuts misunderstanding.',
          '5. Set context and state purpose — Choose the right time and place; in heated conflict, postpone talks until feelings cool down.',
          '6. State wishes rather than demands — Wishes leave the other person free to meet the request voluntarily; demands are coercive and imply punishment.',
        ],
      },
      {
        heading: 'Dialogue: Failure Points, Dispositions & Qualities',
        paragraphs: [
          'Dialogue is a genuine conversation seeking to increase communication and build trust between people with different experiences and views. Unlike adversarial debate, dialogue pursues a whole-systems view of an issue, moves beyond polarization to discover shared meaning and aligned action, and fosters shared leadership.',
        ],
        table: {
          title: 'Dialogue Mechanics: Failures, Dispositions & Qualities',
          headers: ['Why Dialogue Sometimes Fails (4)', 'Dispositions of a Party in Dialogue (6)', 'Qualities of a Good Party (4)'],
          rows: [
            ['1. Lack of the right disposition', 'Openness', 'Silence — to listen well'],
            ['2. Not the right time', 'Respect', 'Position — knowing where you stand'],
            ['3. Not the right partner', 'Wonder & Understanding', 'Tension — to seek the truth'],
            ['4. Lack of preparation', 'Humility & Love', 'Patience — to prepare for the long wait'],
          ],
        },
      },
      {
        heading: 'Three Features of a Dialogue & Debate vs. Dialogue Comparison (p. 158)',
        paragraphs: [
          'Module 4 highlights three defining features of authentic dialogue before contrasting dialogue directly against competitive debate:',
        ],
        bullets: [
          'Feature 1: Equality and absence of coercive influences.',
          'Feature 2: Listen with empathy.',
          'Feature 3: Bringing assumptions into the open.',
        ],
        table: {
          title: 'Some Differences between Debate and Dialogue (p. 158)',
          headers: ['Debate', 'Dialogue'],
          rows: [
            ['There is a right answer and you have it.', 'Many people have pieces of the answer and together they can craft a solution.'],
            ['Combative: the other side is wrong', 'Collaborative: work together towards a common understanding'],
            ['About winning', 'About exploring common ground'],
            ['Listening to find flaws and counterarguments', 'Listening to understand'],
            ['Defending assumptions as truths', 'Revealing assumptions for reevaluation'],
            ['Critiquing the other side’s position', 'Re-examine all position'],
            ['Defending one’s own view against all others', 'Admitting that other’s thinking can improve one’s own'],
            ['Searching for flaws and weakness', 'Searching for strengths and values in other’s position'],
            ['Seeking a vote or ratification of one’s position', 'Discovering options, not seeking closures'],
          ],
        },
      },
      {
        heading: 'Three (3) Steps to Dialogue & Seven-Step Peacebuilding Process (p. 158)',
        paragraphs: [
          'The visual infographic and checklist on page 158 map how peacebuilders move from self-clarity into joint action:',
        ],
        bullets: [
          'Step 1 — Know Where You Stand: Clarify Vision, Goals/Purpose, Values, and Analyze the situation.',
          'Step 2 — Meet the Other: Engage in Dialogue, Data gathering, Explore interests, Breaking of stereotypes, and Joint action.',
          'Step 3 — See What We Can Do Together: Generate and explore options, Problem-solving, and Joint action.',
          'The Process of Dialogue in Peacebuilding (7 Steps): (1) Provide a safe place · (2) Agree to the objective of the dialogue · (3) Build the capacity to communicate · (4) Focus on the relationship even as the issue is discussed · (5) Be committed and true to your disposition · (6) Be prepared to change because of the dialogue · (7) No hidden agenda.',
        ],
      },
    ],
    concreteExamples: [
      'Transforming Accusation into an "I" Message + Wish: Instead of "You never help with project reports, you’re lazy!" (Demand/You-blame), say "I feel overwhelmed carrying the final edit alone, and I wish we could split sections evenly by Thursday."',
      'Debate vs. Dialogue in Class: A debater listens solely to spot flaws and score a vote; a dialogue partner listens to understand, reveals assumptions for reevaluation, and searches for strengths in the other view.',
    ],
    examTraps: [
      'A good party in dialogue must possess BOTH Silence (to listen well) AND Position (knowing where you stand)—dialogue is not spineless agreement.',
      '"Tension" in dialogue qualities is positive ("to seek the truth"), not destructive hostility.',
      'In Debate vs. Dialogue: Debate seeks "a vote or ratification of one’s position" and assumes one side has the right answer; Dialogue focuses on "discovering options, not seeking closures."',
    ],
    examFocus: [
      'Latin root: communicare ("sharing"). Know all 9 elements of communication + 5 conversation cycle actions (Listen, Understand, Feedback, Ask, Respond).',
      'Memorize Schilling’s 6 rules, the 3 Features of Dialogue, Debate vs. Dialogue (9 pairs), the 3 Steps to Dialogue, and all 7 steps of the Process of Dialogue in Peacebuilding.',
    ],
    keyTakeaways: [
      'Effective conflict communication relies on clarity, concreteness, "I" messages, respect, timing, and wishes over demands.',
      'Dialogue differs sharply from Debate by combining equality, empathy, open assumptions, and collaborative option discovery.',
      'Structured peacebuilding dialogue moves from Know Where You Stand → Meet the Other → See What We Can Do Together, guided by 7 process safeguards.',
    ],
    references: [
      'Schilling, K. (2012); Castro & Galace (2010); CRC (1998) Panagtagbo sa Kalinaw; Garber (2008); US Embassy & CPCS MSU-Marawi Lectures (2018).',
    ],
  },
  {
    id: 'm4-l3',
    moduleId: 4,
    moduleTitle: 'Module 4: Resolving Conflict',
    lessonNumber: 3,
    title: 'Active Listening Skills',
    sourcePages: 'Pages 160–162',
    readMinutes: 7,
    objectives: [
      'Recognize personal strengths and weaknesses as listeners and differentiate hearing from active listening.',
      'Describe the elements and seven practical skills of active listening and questioning.',
      'Demonstrate cultural sensitivity and appreciate the healing power of deep listening.',
    ],
    summaryLead:
      'Active listening engages the whole body—ears, eyes, mind, heart, touch, and imagination—to empathetically understand a speaker’s words, hidden feelings, and cues without judgment, affirming human dignity.',
    diagramId: 'active-listening',
    diagramCaption:
      'Seven-step Active Listening cycle integrating verbal content, emotional cues, reflection, and speaker verification.',
    sections: [
      {
        heading: 'Empathetic Active Listening & Key Listener Elements',
        paragraphs: [
          'Listening is far more than hearing with the ears; it demands focus on words, feelings buried beneath words, surrounding cues, and body language during both speech and silence. When listening empathetically, the listener involves the whole body and observes with every sense—ears, eyes, mind, heart, sense of touch, and imagination (Schilling, 2012). Its aim is to understand what the speaker experiences without taking sides, judging, or evaluating.',
        ],
        bullets: [
          'Four Traits of an Active Listener: (1) Focuses on understanding what the speaker expresses; (2) Gives the speaker time, space, and undivided attention; (3) Uses intentional communication techniques; (4) Stays aware of one’s own internal feelings triggered by contact while keeping focus on the speaker.',
          'Four Other Important Elements: (1) Set aside distractions and attend fully; (2) Stay aware of personal reactions while listening; (3) Acknowledge, affirm, or restate what is said regardless of whether you agree or disagree; (4) Wait until the other person finishes before speaking.',
        ],
      },
      {
        heading: 'Seven Skills, Four Cautions & Seven Healing Effects',
        paragraphs: [
          'Listening is the single most important skill for conflict dialogue, group leadership, and third-party mediation:',
        ],
        table: {
          title: 'Active Listening Skills, Practical Cautions & Healing Impact',
          headers: ['7 Skills for Listening & Questioning', '4 Things to Keep in Mind & Healing Effects'],
          rows: [
            ['1. Listen to message content precisely.', 'Caution 1: When overused mechanically, active listening can become irritating.'],
            ['2. Listen to speaker’s feelings via how the message is delivered.', 'Caution 2: Cross-cultural settings with divergent emotional cues make active listening harder.'],
            ['3. Respond to feelings by showing they are recognized and understood.', 'Caution 3: Both speaker and listener communicate verbally and nonverbally at ALL times.'],
            ['4. Pay attention to verbal and nonverbal cues.', 'Caution 4: Do NOT fear silence—the speaker may need time to reflect.'],
            ['5. Identify mixed or contradicting messages.', 'Healing Effects: Listening has a healing effect; simplest, most direct way to resolve interpersonal conflict; re-affirms self-worth.'],
            ['6. Reflect back by restating/summarizing what was understood.', 'Relational Impact: Person feels cared for and loved; children who listen work magic with parents; happy families interact; genuine communication is built.'],
            ['7. Allow the speaker to respond/give feedback for clarification.', ''],
          ],
        },
      },
    ],
    concreteExamples: [
      'Spotting Mixed Messages: A classmate says "I’m totally fine with doing all the slides" while crossing arms and sighing heavily—an active listener gently checks the emotion behind the words.',
    ],
    examTraps: [
      'Restating or affirming what a speaker said does NOT imply you agree with their argument—you are validating comprehension, not conceding correctness.',
      'Even silent listeners send nonverbal signals (posture, eye contact, impatience) continuously.',
    ],
    examFocus: [
      'Know the 6 senses/faculties of empathetic listening (ears, eyes, mind, heart, touch, imagination).',
      'Memorize all 7 listening/questioning skills and all 4 cautions (overuse irritation, cross-cultural divergence, constant nonverbal signaling, embracing silence).',
    ],
    keyTakeaways: [
      'Active listening attends non-judgmentally to words, underlying emotions, and body language.',
      'Paraphrasing and inviting speaker verification eliminates false assumptions.',
      'Deep listening heals relational pain and reaffirms human self-worth.',
    ],
    references: [
      'Schilling, K. (2012); Castro & Galace (2010); CRC (1998) Panagtagbo sa Kalinaw; Garber (2008).',
    ],
  },
  {
    id: 'm4-l4',
    moduleId: 4,
    moduleTitle: 'Module 4: Resolving Conflict',
    lessonNumber: 4,
    title: 'Conventional Methods of Resolving Conflict',
    sourcePages: 'Pages 163–166',
    readMinutes: 9,
    objectives: [
      'Compare Negotiation (Principled, Distributive, Integrative), Mediation, and Med-Arb.',
      'List and explain the seven merits of mediation.',
      'Trace the complete Mediator’s Intervention Process from Pre-Mediation to Post-Mediation.',
    ],
    summaryLead:
      'Conventional conflict resolution spans direct Negotiation (distributive pie-slicing vs. integrative mutual gain), voluntary confidential Mediation guided by a structured road map, and hybrid Med-Arb combining mediation with fallback binding arbitration.',
    diagramId: 'mediation-roadmap',
    diagramCaption:
      'End-to-end Mediator’s Intervention Process from Pre-Mediation & Conflict Mapping to Agreement Signing and Post-Mediation evaluation.',
    sections: [
      {
        heading: 'Negotiation: Principled, Distributive & Integrative',
        paragraphs: [
          'Negotiation involves direct discussion among two or more parties with competing needs, interests, or values to jointly find mutually acceptable solutions. Principled negotiation (Gotanes & Brilharet, 1997; Fisher & Ury, 1983) guides people to satisfy their needs without damaging relationships—aiming for "win-win" outcomes where both sides feel satisfied.',
        ],
        table: {
          title: 'Two General Forms of Negotiation',
          headers: ['Form', 'Core Process', 'Analogy & Focus'],
          rows: [
            [
              '1. Distributive Negotiation',
              'Disputing parties discuss how to divide and share limited, fixed resources (money, material goods, natural resources).',
              'Linked to "slicing a pie" — one party’s larger slice leaves less for the other.',
            ],
            [
              '2. Integrative Negotiation',
              'Disputing parties explore opportunities beyond the limited disputed resource to reach mutually gainful solutions they both prefer.',
              'Expanding the pie through creative trade-offs and shared interests.',
            ],
          ],
        },
      },
      {
        heading: 'Mediation, Seven Merits & Med-Arb',
        paragraphs: [
          'Mediation is a voluntary, confidential process wherein an impartial third-party facilitator helps people discuss difficult issues and engage in principled negotiation—gathering information, framing issues, developing options, negotiating, and formalizing agreements. Crucially, the parties create their own solutions and the mediator holds NO decision-making power over the outcome.',
          'Med-Arb (Mediation–Arbitration) is a hybrid conflict management procedure combining mediation and arbitration: prior to the session, disputing parties agree to try mediation first, while granting the neutral third party authority to make a binding decision if mediation does not succeed.',
        ],
        bullets: [
          'Seven Merits of Mediation: (1) Economical decisions; (2) Rapid settlements; (3) Mutually satisfactory outcomes; (4) High rate of compliance; (5) Comprehensive and "customized" agreements; (6) Greater degree of control and predictability; (7) Personal empowerment.',
        ],
      },
      {
        heading: 'Mediator’s Intervention Process (Complete Road Map)',
        paragraphs: [
          'The textbook diagrams three sequential phases surrounding the mediation table:',
        ],
        bullets: [
          'Pre-Mediation (Conciliation & Conflict Mapping): Engaging parties beforehand, lowering hostility, and mapping issues/actors.',
          'Mediation Road Map (7 Table Steps): (1) Mediator’s Opening Remarks → (2) Parties’ Sharing of Perspectives on the Problem → (3) Mediator’s Summary of Issues → (4) Problem Solving on Each Issue → (5) Reaching Closure (Summarizing and Packaging Agreements) → (6) Writing and Signing of Agreement → (7) Healing and Reconciliation.',
          'Post-Mediation (Monitoring & Evaluation): Following up to verify implementation and sustain peace.',
        ],
      },
    ],
    concreteExamples: [
      'Distributive vs. Integrative in School: Two clubs splitting a fixed ₱10,000 budget 50/50 is Distributive; co-hosting a joint festival so sponsors double total funding to ₱20,000 is Integrative.',
    ],
    examTraps: [
      'A Mediator NEVER imposes a decision—parties retain full outcome authority. Only an Arbitrator (or a Med-Arb neutral after failed mediation) can issue a binding ruling.',
      'Do not reverse the Mediation Road Map order: Mediator’s Summary of Issues comes AFTER Parties share perspectives and BEFORE Problem Solving.',
    ],
    examFocus: [
      'Know Fisher & Ury (1983) Principled Negotiation and the Distributive ("slicing a pie") vs. Integrative contrast.',
      'Memorize all 7 Merits of Mediation and all steps of Pre-Mediation → Mediation Road Map → Post-Mediation.',
      'Know the exact definition of Med-Arb (pre-agreed authority for neutral to decide if mediation fails).',
    ],
    keyTakeaways: [
      'Negotiation shifts from competitive pie-slicing (distributive) to joint value creation (integrative).',
      'Mediation is voluntary, confidential, and empowering because the mediator holds zero coercive authority.',
      'Med-Arb combines collaborative mediation with guaranteed finality via fallback arbitration.',
    ],
    references: [
      'Fisher & Ury (1983); Gotanes & Brilharet (1997); Nario-Galace (2006); Muslim, M. (2004, 2007); Reardon (1995).',
    ],
  },
  {
    id: 'm4-l5',
    moduleId: 4,
    moduleTitle: 'Module 4: Resolving Conflict',
    lessonNumber: 5,
    title: 'Traditional Mindanao Conflict Resolution (Salsilah, Kandori & Hiyas)',
    sourcePages: 'Pages 167–169',
    readMinutes: 8,
    objectives: [
      'Trace the traditional/indigenous Mindanao settlement stages for resolving clan feuds (Rido).',
      'Define Salsilah, Katotonganaya, Kapakatotompoktompok, Bangsa, Kandori, and Hiyas.',
      'Apply the three-step Salsilah lineage-tracing method to de-escalate clan conflicts.',
    ],
    summaryLead:
      'Indigenous Mindanao conflict resolution settles protracted clan feuds (Rido) restoratively through customary consensus, Salsilah kinship tracing, respected elder mediation, public Kandori thanksgiving feasts, and Hiyas (blood money) reparations.',
    diagramId: 'traditional-mindanao-adr',
    diagramCaption:
      'Traditional Mindanao Rido resolution pathway uniting Salsilah kinship tracing, elder settlement, Kandori covenant, and Hiyas healing.',
    sections: [
      {
        heading: 'A. Taritib and Ijmah: Definitions & Customary Settlement Steps (a–h)',
        paragraphs: [
          'Alternative Dispute Resolution (ADR) covers a wide range of processes encouraging nonviolent dispute resolution outside the traditional court system—often with the Philippine army or local officials serving alongside the settling party. Within Meranaw (Maranao) and Bangsamoro communities, protracted clan feuds (Rido) are settled through Taritib and Ijmah (customary law) alongside Katotonganaya (kinship ties):',
          '1. Some Definitions (p. 167): (a) Taritib is an Arabic term meaning Order or rulings; (b) Ijmah is an Arabic term meaning Custom or tradition; (c) Combined, they mean Customary Law using the traditional rulings or order in society; (d) Taritib and Ijmah resolve conflict through consensus among Groups—either a Group of Ulama (Islamic religious scholars) or a group of traditional leaders (Panorogonan—such as a Sultan, Datu, or Bai-a labi).',
        ],
        bullets: [
          'Step a — Conflict Mapping: Determination of the causes of conflict, actors in the conflict, type of conflicts, issues in the conflict, and stages in the conflict.',
          'Step b — Identification & Appointment of the Mediator / Arbitrator / Conciliator / Negotiator: Normally a common very close relative who is most respected by both families of the conflicting parties (either an Ulama or Traditional Leader).',
          'Step c — Determination of Process: Mutually agreeing on the exact combination of negotiation, mediation, arbitration, or conciliation acceptable to both families.',
          'Step d — Setting of Counselling Procedures: Conducting structured counseling and cooling-off guidance for both conflicting parties and their extended families.',
          'Step e — Setting of Agreements’ Points: Defining clear, binding settlement terms agreed upon by both parties and their clans.',
          'Step f — Schedule of Settlement: Establishing a formal settlement timetable accepted by both families.',
          'Step g — The Big Event (Kandori): A grand public thanksgiving celebration for the settlement of the conflict, witnessed by Local Government Unit (LGU) leaders, military officials, concerned authorities, and both families—sealing peace publicly before the community.',
          'Step h — Healing Process & Transformation (Hiyas & Intermarriage): Giving of Hiyas (blood money / Diyat indemnification) and arranged intermarriages between conflicting clans, especially where loss of life occurred (Rido), transforming former adversaries into kin.',
        ],
      },
      {
        heading: 'B. Salsilah (Lineage Tracing) as a Conflict Resolution Tool',
        paragraphs: [
          'Salsilah (tarsila) mobilizes extended family and clan relationships—katotonganaya and kapakatotompoktompok a bangsa—to dissolve hostility by reminding warring parties that they share common ancestry:',
        ],
        table: {
          title: 'Key Terms & Three Steps of Salsilah Conflict Resolution',
          headers: ['Term / Step', 'Exact Definition & Role'],
          rows: [
            ['Salsilah', 'Lineage or pedigree relationship tracing shared ancestral bloodlines across generations.'],
            ['Katotonganaya', 'Being relatives either by affinity (marriage) or consanguinity (blood).'],
            ['Kapakatotompoktompok', 'Close kinship / clan relationship ties.'],
            ['Bangsa', 'Nationhood, shared peoplehood, and collective identity.'],
            ['Salsilah Step 1', 'Identify common, most respected relatives to act as Mediator / Arbitrator / Conciliator / Negotiator—who then traces the shared relationship between conflicting parties via Salsilah.'],
            ['Salsilah Step 2', 'The assigned relative-mediator gathers facts and analyzes the circumstances surrounding the dispute.'],
            ['Salsilah Step 3', 'The assigned mediator formulates fair settlement propositions grounded in shared kinship and honor.'],
          ],
        },
      },
    ],
    concreteExamples: [
      'After a fatal land dispute sparks Rido between two Lanao families, a Panorogonan elder or Ulama begins with Conflict Mapping (Step a), steps forward as the respected common relative-mediator (Step b), traces their Salsilah back four generations, negotiates Hiyas compensation alongside mutual forgiveness, and hosts a municipal Kandori witnessed by LGU leaders and military officials.',
    ],
    examTraps: [
      'Do NOT confuse Kandori (the public thanksgiving covenant feast witnessed by LGU/military/families) with Hiyas (blood money paid during healing).',
      'Katotonganaya includes BOTH affinity (marriage) AND consanguinity (blood)—not blood alone.',
      'Settlement begins with Step a (Conflict Mapping) and Step b (appointing a respected close relative — Ulama or Traditional Leader / Panorogonan) BEFORE Step c (Determination of Process).',
    ],
    examFocus: [
      'Memorize Taritib (Arabic: Order or rulings), Ijmah (Arabic: Custom or tradition), and Panorogonan (group of traditional leaders: Sultan, Datu, or Bai-a labi).',
      'Memorize all 4 Salsilah vocabulary terms: Salsilah (lineage/pedigree), Katotonganaya (relatives by affinity/consanguinity), Kapakatotompoktompok (relationship), Bangsa (nationhood).',
      'Memorize the full sequence Steps a–h (Conflict Mapping → Appoint Mediator → Process → Counseling → Agreement points → Schedule → Kandori → Hiyas & intermarriage in Rido).',
    ],
    keyTakeaways: [
      'Traditional Mindanao peacebuilding operates outside formal courts through Taritib (customary order) and Ijmah (consensus) led by Ulama or Panorogonan elders.',
      'Salsilah uses respected shared relatives and genealogy to appeal to common blood and identity.',
      'Full resolution progresses from Conflict Mapping (Step a) through Kandori public covenant (Step g) to Hiyas and intermarriage (Step h).',
    ],
    references: [
      'MSU FPE 101 Course Module (pp. 167–169); Muslim, M. (2004, 2007); Nario-Galace (2006).',
    ],
  },
];
