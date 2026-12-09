import { QuizQuestion } from '../types/study';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =========================================================================
  // MODULE 3: UNDERSTANDING CONFLICT AND VIOLENCE (MCQs + Identification)
  // =========================================================================
  {
    id: 'q-m3-1',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Concept of Conflict',
    prompt:
      'Which theorist defined conflict specifically as "a struggle between opponents over values and claims to scarce status, power, and resources"?',
    options: [
      'Lewis Coser (1956)',
      'Morton Deutsch (1973)',
      'Dean Pruitt & Jeffrey Rubin (1986)',
      'Friedrich Glasl (1994)',
    ],
    correctIndex: 0,
    explanation:
      'Lewis Coser (1956) emphasized struggle, opposition, and scarcity of status, power, and resources. Deutsch focused on incompatible/interfering activities, Pruitt & Rubin on perceived divergence of interest, and Glasl on perceived impairment in thinking/feeling.',
  },
  {
    id: 'q-m3-2',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'mcq',
    topic: 'Concept of Conflict',
    prompt:
      'According to James A. Wall (1985), what are the three underlying factors that drive conflict as two or more parties attempt to frustrate each other’s goals?',
    options: [
      'Resource scarcity, hostility, and rigid beliefs',
      'Interdependence, goal differences, and perceptions',
      'Structure, hostile attitudes, and violent behaviors',
      'Communication noise, encoding barriers, and cultural bias',
    ],
    correctIndex: 1,
    explanation:
      'Wall (1985) identifies threefold underlying factors: interdependence, differences in goals, and differences in perceptions. Structure, attitude, and behavior belong to Galtung (1969).',
  },
  {
    id: 'q-m3-3',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what phrase distinguishes constructive conflict resolution from violence?',
    options: [
      'Conflict relies on "power over," whereas violence uses "power within"',
      'Conflict eliminates disagreement completely, whereas violence prolongs open debate',
      'Conflict suppresses emotional expression, whereas violence verbalizes hidden needs',
      'Conflict invites "creation with," whereas violence enforces "power over"',
    ],
    correctIndex: 3,
    explanation:
      'Christine (2016) contrasts violence as "control over" or "power over" another person (an unconditional rejection of autonomy) with constructive conflict as "creation with" (rooted in unconditional respect and co-creation).',
  },
  {
    id: 'q-m3-4',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'mcq',
    topic: '10 Benefits of Conflict',
    prompt:
      'Which of Sherrie Campbell’s ten benefits of conflict refers to our capacity to speak our truth clearly while remaining engaged with those who hold different beliefs?',
    options: [
      'Setting clear personal limits',
      'Teaching behavioral patterns',
      'Practicing emotional control',
      'Differentiating ourselves',
    ],
    correctIndex: 3,
    explanation:
      'Benefit #10 is Differentiation ("Allows us to differentiate ourselves"): expressing an authentic truth clearly in disagreement while staying engaged rather than withdrawing.',
  },
  {
    id: 'q-m3-5',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Levels of Conflict',
    prompt:
      'A peace studies graduate must decide whether to accept a prestigious fellowship abroad that offers high career growth (positive) but requires leaving an ailing parent behind (negative). Which intrapersonal conflict is this?',
    options: [
      'Approach–Approach conflict',
      'Avoidance–Avoidance conflict',
      'Approach–Avoidance conflict',
      'Intragroup role conflict',
    ],
    correctIndex: 2,
    explanation:
      'Approach–Avoidance conflict occurs when an individual must decide whether to pursue a single option that carries both positive and negative outcomes.',
  },
  {
    id: 'q-m3-6',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'mcq',
    topic: 'Sources of Interpersonal Power',
    prompt:
      'When team members follow a senior peace negotiator’s guidance primarily because they deeply respect and admire her character rather than her formal rank, which source of interpersonal power is operating?',
    options: [
      'Legitimate power',
      'Referent power',
      'Expert power',
      'Reward power',
    ],
    correctIndex: 1,
    explanation:
      'Hellriegel & Slocum (2010) define Referent power as influence resulting from being respected, admired, or liked; Legitimate power comes from formal position, and Expert power comes from specialized technical competence.',
  },
  {
    id: 'q-m3-7',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form occurs when the dominant ruling group establishes its own culture, language, and norms as the universal standard while treating other cultures as inferior?',
    options: [
      'Social Marginalization',
      'Structural Powerlessness',
      'Cultural Imperialism',
      'Economic Exploitation',
    ],
    correctIndex: 2,
    explanation:
      'Cultural Imperialism universalizes the ruling class’s norms, language, and values as society’s standard, rendering subordinate groups invisible or marked as "other."',
  },
  {
    id: 'q-m3-8',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Prejudice',
    prompt:
      'In the module’s typology of prejudice, what does "linguicism" specifically refer to?',
    options: [
      'Prejudice against people who miss dominant physical beauty standards',
      'Prejudice that distances and stereotypes economically poor communities',
      'Prejudice directed specifically toward younger or elderly populations',
      'Prejudice held by dominant speakers against minority language groups',
    ],
    correctIndex: 3,
    explanation:
      'Linguicism (Chen-Hayes, Chen & Athar) is prejudice held by dominant language speakers against non-dominant language groups. Looksism targets beauty standards; Classism targets the poor; Ageism targets age.',
  },
  {
    id: 'q-m3-9',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Nonviolent Direct Action',
    prompt:
      'In Gene Sharp’s (2005) four mechanisms of nonviolent change, which mechanism occurs when an opponent does NOT sincerely change beliefs, yet concedes demands because they conclude agreement is their best option?',
    options: [
      'Conversion',
      'Accommodation',
      'Nonviolent coercion',
      'Disintegration',
    ],
    correctIndex: 1,
    explanation:
      'In Accommodation, the opponent is not inwardly converted (unlike Conversion), yet decides it is best to grant some or all demands. In Nonviolent Coercion, the opponent wants to continue fighting but loses power sources.',
  },
  {
    id: 'q-m3-10',
    moduleId: 3,
    lessonId: 'm3-l5',
    type: 'mcq',
    topic: 'ABC of Conflict',
    prompt:
      'When applying Galtung’s ABC Triangle to an armed dispute, where should an analyst classify "unjust land ownership, high youth unemployment, and unequal resource distribution"?',
    options: [
      'Attitude (A)',
      'Behavior (B)',
      'Context (C)',
      'Dynamic escalation',
    ],
    correctIndex: 2,
    explanation:
      'Unjust land ownership, scarce opportunities, and unequal resource distribution belong to Context / Contradiction (C). Fear/hatred belong to Attitude (A), and riots/bombings belong to Behavior (B).',
  },
  {
    id: 'q-m3-11',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, why do practitioners caution that "quick money is often more important than big money" when addressing the leaves/branches of the tree?',
    options: [
      'Because structural roots can never be altered by development projects',
      'Because the core problem only responds to rapid financial compensation',
      'Because dynamic factors shift fast and require timely, agile action',
      'Because immediate communication habits are permanently fixed conditions',
    ],
    correctIndex: 2,
    explanation:
      'Branches/leaves symbolize Dynamic Factors (communication, escalation, relationships) which operate on a short time horizon with quick, unpredictable shifts—making timely diplomatic or agile ("quick money") action crucial.',
  },
  {
    id: 'q-m3-12',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Conflict Timeline',
    prompt:
      'Which 2008 peace document between the Philippine Government and the MILF was NOT signed because the Supreme Court issued a Temporary Restraining Order (TRO), triggering renewed clashes in Lanao?',
    options: [
      'Tripoli Agreement on Regional Autonomy',
      'Memorandum on Ancestral Domain (MOA-AD)',
      'Southern Philippines Final Peace Accord',
      'Comprehensive Agreement on the Bangsamoro',
    ],
    correctIndex: 1,
    explanation:
      'The 2008 MOA-AD under the Arroyo administration was halted by a Supreme Court TRO before signing, leading to selected war in Lanao provinces. CAB was later signed in 2014 under Benigno Aquino III.',
  },
  {
    id: 'q-m3-13',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peacebuilding',
    prompt:
      'Following the enactment of RA 6734 (Organic Act for ARMM) on August 1, 1989 and its subsequent plebiscite, how many provinces initially joined ARMM?',
    options: [
      '4 provinces',
      '10 provinces',
      '13 provinces',
      '14 provinces',
    ],
    correctIndex: 0,
    explanation:
      'While the 1976 Tripoli Agreement envisioned 13 provinces and 9 cities and the 1977 referendum approved 10 provinces into Regions IX and XII, the 1989 RA 6734 plebiscite resulted in only 4 provinces joining ARMM: Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi.',
  },
  {
    id: 'q-m3-14',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Dimensions of Violence',
    prompt:
      'In Johan Galtung’s Violence Triangle, how does "Cultural Violence" operate relative to Direct and Structural violence?',
    options: [
      'It uses cultural elements to justify direct or structural harm',
      'It refers to physical assaults committed during religious rituals',
      'It proves that certain societies are naturally prone to warfare',
      'It replaces economic inequality once physical fighting concludes',
    ],
    correctIndex: 0,
    explanation:
      'Galtung stresses there are no "violent cultures"; rather, Cultural Violence consists of specific cultural elements (flags, speeches, beliefs, traditions) used to legitimize and normalize direct or structural violence.',
  },
  {
    id: 'q-m3-15',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'mcq',
    topic: 'Violent Extremism',
    prompt:
      'Under UN Security Council Resolution 1566 (2004), what conceptual element most clearly distinguishes "terrorism" from the broader category of "violent extremism"?',
    options: [
      'It requires religious ideology, whereas extremism stays strictly secular',
      'It happens only in fragile states with weak educational infrastructure',
      'It deliberately exploits terror to intimidate publics or coerce states',
      'It avoids civilian targets and focuses solely on state infrastructure',
    ],
    correctIndex: 2,
    explanation:
      'While terrorism is a form of violent extremism, UNSC Res. 1566 highlights three cumulative criteria—specifically the deliberate provocation of a state of terror (fear) to intimidate a public or coerce authorities.',
  },
  {
    id: 'q-m3-16',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'mcq',
    topic: 'Drivers of Radicalization',
    prompt:
      'When an extremist organization lures unemployed youth by offering steady stipends, housing, adventure, and "a place to belong," specialists classify these attractions as:',
    options: [
      'Push Factors',
      'Pull Factors',
      'Contextual Factors',
      'Structural Barriers',
    ],
    correctIndex: 1,
    explanation:
      'Pull Factors nurture the positive appeal of extremist groups (services, income, belonging, spiritual comfort), whereas Push Factors are grievances (marginalization, persecution) and Contextual Factors are fragile-state conditions.',
  },

  // =========================================================================
  // MODULE 4: RESOLVING CONFLICT (MCQs)
  // =========================================================================
  {
    id: 'q-m4-1',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'A motorist gets aggressively cut off in heavy traffic by an angry, hostile driver. To prevent escalation into physical violence, the motorist chooses not to confront the driver. Which Thomas-Kilmann mode is appropriately applied?',
    options: [
      'Competition',
      'Avoidance',
      'Accommodation',
      'Compromise',
    ],
    correctIndex: 1,
    explanation:
      'The module explicitly cites angry road traffic disputes as a case where Avoidance is appropriate—cooling down tensions and avoiding unnecessary violent escalation when potential costs outweigh benefits.',
  },
  {
    id: 'q-m4-2',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'Which conflict response style combines HIGH assertiveness with HIGH cooperativeness to produce an integrative "I win, you win" solution?',
    options: [
      'Compromise',
      'Accommodation',
      'Collaboration',
      'Competition',
    ],
    correctIndex: 2,
    explanation:
      'Collaboration sits at high Assertiveness and high Cooperativeness ("I win, you win"), merging insights so both parties’ core concerns are fully satisfied without forcing concessions.',
  },
  {
    id: 'q-m4-3',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Model',
    prompt:
      'When is Compromise generally the most strategic conflict response mode?',
    options: [
      'When an emergency requires immediate unilateral enforcement of safety',
      'When you realize your own factual position is completely mistaken',
      'When the issue is trivial and confrontation costs exceed benefits',
      'When equal-power sides need a quick, practical middle settlement',
    ],
    correctIndex: 3,
    explanation:
      'Compromise fits moderate-stakes disputes, labor-management bargaining between equal-power opponents, or time-pressured temporary settlements. Emergencies call for Competition; realizing you are wrong calls for Accommodation.',
  },
  {
    id: 'q-m4-4',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Effective Communication',
    prompt:
      'In Schilling’s (2012) six guidelines for effective communication, why should speakers state "wishes" rather than "demands"?',
    options: [
      'Wishes keep the listener free to respond rather than feeling coerced',
      'Wishes hide the speaker’s genuine feelings to prevent confrontation',
      'Wishes depend on subtle nonverbal cues instead of explicit requests',
      'Wishes transfer responsibility onto the listener through "You" blame',
    ],
    correctIndex: 0,
    explanation:
      'Schilling notes that expressing wishes preserves the other person’s freedom to meet the request, whereas demands are coercive and imply punishment.',
  },
  {
    id: 'q-m4-5',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Dialogue',
    prompt:
      'Which pair lists two of the four "qualities of a good party in dialogue" alongside dispositions like openness, respect, and humility?',
    options: [
      'Persuasion (to win debates) and Urgency (to force agreement)',
      'Silence (to listen well) and Position (knowing where you stand)',
      'Neutrality (having no values) and Speed (finishing rapidly)',
      'Detachment (avoiding feelings) and Authority (controlling the agenda)',
    ],
    correctIndex: 1,
    explanation:
      'Module 4 Lesson 2 lists the four qualities of a good party in dialogue as: Silence (to listen well), Position (knowing where you stand), Tension (to seek the truth), and Patience (to prepare for the long wait).',
  },
  {
    id: 'q-m4-6',
    moduleId: 4,
    lessonId: 'm4-l3',
    type: 'mcq',
    topic: 'Active Listening',
    prompt:
      'Which caution does Module 4 Lesson 3 highlight regarding active listening in conflict dialogue?',
    options: [
      'Interrupt speakers whenever contradictory statements first appear',
      'Restating a speaker’s message automatically concedes their argument',
      'Allow silent pauses for reflection and avoid robotic paraphrasing',
      'Active listening rules apply identically across every cultural norm',
    ],
    correctIndex: 2,
    explanation:
      'Lesson 3 emphasizes four cautions: mechanical overuse can irritate, cross-cultural cues diverge, nonverbal signaling is constant, and silence should not be feared because speakers need space to reflect.',
  },
  {
    id: 'q-m4-7',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Negotiation Forms',
    prompt:
      'How does Integrative Negotiation differ from Distributive Negotiation?',
    options: [
      'Distributive uses an arbitrator, whereas integrative bars third parties',
      'Distributive ensures win-win deals, whereas integrative brings deadlock',
      'Distributive builds relationships, whereas integrative settles feelings',
      'Distributive splits fixed goods, whereas integrative expands mutual gains',
    ],
    correctIndex: 3,
    explanation:
      'Distributive negotiation divides scarce/fixed resources ("slicing a pie"), while Integrative negotiation expands creative opportunities beyond the disputed resource to craft a mutually preferred win-win outcome.',
  },
  {
    id: 'q-m4-8',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Mediation & Med-Arb',
    prompt:
      'What distinguishes pure Mediation from Med-Arb (Mediation–Arbitration)?',
    options: [
      'Mediation issues binding rulings, while Med-Arb relies on group voting',
      'Mediators lack ruling power, while Med-Arb neutrals may arbitrate deadlocks',
      'Mediation stays strictly public, whereas Med-Arb remains confidential',
      'Mediation skips conflict mapping, while Med-Arb avoids problem solving',
    ],
    correctIndex: 1,
    explanation:
      'In pure Mediation, disputants create their own agreement and the mediator has zero decision-making power. In Med-Arb, parties agree beforehand to try mediation first, empowering the third party to arbitrate if mediation deadlocks.',
  },
  {
    id: 'q-m4-9',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In traditional Maranao/Bangsamoro conflict resolution, what is the role of "Salsilah"?',
    options: [
      'Lineage tracing used by elders to highlight shared clan kinship',
      'Material blood-money compensation paid after a fatal conflict',
      'A public thanksgiving feast witnessed by local leaders and clans',
      'A formal written court summons issued under national civil law',
    ],
    correctIndex: 0,
    explanation:
      'Salsilah traces pedigree/lineage (katotonganaya & kapakatotompoktompok a bangsa) so respected common relatives can remind feuding parties of their shared ancestry and mediate peace.',
  },
  {
    id: 'q-m4-10',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In traditional Rido settlement, what pair of practices specifically seals public reconciliation and performs restorative healing where death occurred?',
    options: [
      'Litigation and punitive imprisonment',
      'Distributive bargaining and arbitration',
      'Kandori and Hiyas with intermarriage',
      'Economic boycotts and civil disobedience',
    ],
    correctIndex: 2,
    explanation:
      'Kandori is the big public thanksgiving event sealing settlement before LGU/community leaders, while the healing/transformation phase involves giving Hiyas (blood money/indemnification) and intermarriages in Rido cases involving death.',
  },

  // =========================================================================
  // MODULE 5: CONFLICT TRANSFORMATION AS TRANSCENDENCE (MCQs)
  // =========================================================================
  {
    id: 'q-m5-1',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Resolution vs. Transformation',
    prompt:
      'According to the Module 5 comparison table, why is Conflict Transformation considered a higher goal than Conflict Resolution?',
    options: [
      'Resolution permits coerced force, while transformation relies solely on formal courts',
      'Resolution demands deep structural reform, while transformation settles surface issues',
      'Resolution restores the status quo, while transformation heals relations and structures',
      'Resolution forbids open dialogue, while transformation avoids emotional involvement',
    ],
    correctIndex: 2,
    explanation:
      'Conflict resolution can be overly issue-focused and seek to restore the status quo. Conflict transformation addresses deeper cultural, structural, and relational patterns to heal wounds and foster interdependence.',
  },
  {
    id: 'q-m5-2',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor ("Head, Heart, Hands, Legs and Feet"), what does the "Heart" specifically symbolize in conflict transformation?',
    options: [
      'Conceptual framing and positive strategic conflict thinking',
      'Hands-on technical mediation and bargaining procedures',
      'Long-term physical stamina and ground-level activism',
      'Relationships as the sea beneath surface conflict waves',
    ],
    correctIndex: 3,
    explanation:
      'In Lesson 1’s text, Heart focuses on "ebb and flow," "relationships" (the sea beneath surface waves of issues), and "life-giving opportunities." Head is conceptual vision; Hands are constructive change processes; Legs/Feet bring justice to ground-level action.',
  },
  {
    id: 'q-m5-3',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Hugh Miall’s Expanded Triangle',
    prompt:
      'How does Hugh Miall (2004) expand Galtung’s original ABC Conflict Triangle (Attitude, Behavior, Contradiction)?',
    options: [
      'Contradiction → Context; Attitude → Memory; Behavior → Relation',
      'Contradiction → Violence; Attitude → Ideology; Behavior → Compromise',
      'Contradiction → Economics; Attitude → Religion; Behavior → Law',
      'Contradiction → Structure; Attitude → Power; Behavior → Arbitration',
    ],
    correctIndex: 0,
    explanation:
      'Miall (2004) builds Context onto Contradiction, Memory onto Attitude, and Relation onto Behavior—recognizing that past relationships and historical memories shape present conflict.',
  },
  {
    id: 'q-m5-4',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'De-linking disputed political issues from technical cooperation—or transcending contested demands through creative reframing—is an example of which of Hugh Miall’s five transformers?',
    options: [
      'Context transformation',
      'Structure transformation',
      'Actor transformation',
      'Issue transformation',
    ],
    correctIndex: 3,
    explanation:
      'Issue transformations involve reframing, changing, de-linking/re-linking, or transcending contested issues. Context is regional/global; Structure alters power relations; Actor shifts leadership/goals; Personal shifts heart/perspective.',
  },
  {
    id: 'q-m5-5',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Healing & Reconciliation',
    prompt:
      'Under the four healing strategies in Module 5 Lesson 2, actions like "undoing the things that destroy a relationship," "affirming life’s vulnerability," and "widening your perspective" belong to which pillar?',
    options: [
      'Mind Yourself',
      'Mind Others',
      'Talk to God',
      'Move On',
    ],
    correctIndex: 3,
    explanation:
      'Lesson 2 classifies "Undo the things that destroy a relationship," "Value life and affirm its vulnerability," "Inspire others," and "Widen your perspective" under Strategy 4: Move On.',
  },
  {
    id: 'q-m5-6',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'mcq',
    topic: 'Humility & Closure',
    prompt:
      'How does Module 5 Lesson 3 define "Closure" in the aftermath of conflict transformation?',
    options: [
      'Conflict’s healed end, opening a deeper relationship and better self',
      'Suppressing painful memories so disputants never mention past harm',
      'Securing a legal judgment forcing full financial damages from rivals',
      'Ending all future communication between former disputants permanently',
    ],
    correctIndex: 0,
    explanation:
      'Lesson 3 defines Closure as literally "the end" of conflict—readiness to begin a more meaningful relationship and celebrating a brand new, better self.',
  },

  // =========================================================================
  // IDENTIFICATION RECALL DRILLS (Modules 3, 4, 5 — 80 Items Total)
  // =========================================================================
  {
    id: 'q-da-1',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Concept of Conflict',
    prompt: 'What Latin word does "conflict" come from, meaning "collision or clash"?',
    acceptedAnswers: ['conflictus'],
    canonicalAnswer: 'conflictus',
    explanation: 'Marsh et al. (2015) trace "conflict" to the Latin word conflictus, meaning collision or clash.',
  },
  {
    id: 'q-da-2',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt: 'Name the intrapersonal conflict type where a person must choose between two alternatives that BOTH have negative outcomes.',
    acceptedAnswers: ['avoidance-avoidance', 'avoidance avoidance', 'avoidance-avoidance conflict'],
    canonicalAnswer: 'Avoidance–Avoidance conflict',
    explanation: 'Avoidance–Avoidance conflict involves choosing between two undesirable (negative) alternatives.',
  },
  {
    id: 'q-da-3',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Stereotype Change',
    prompt: 'According to Pettigrew (1997), exposing people to outgroup members in positive social contexts over time is called promoting what?',
    acceptedAnswers: ['intergroup contact', 'positive intergroup contact', 'contact'],
    canonicalAnswer: 'Intergroup contact',
    explanation: 'Pettigrew (1997) demonstrated that sustained positive intergroup contact provides counter-evidence that reduces stereotypes.',
  },
  {
    id: 'q-da-4',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Oppression',
    prompt: 'In Iris Marion Young’s five types of oppression, what term describes confining a group to a lower social standing or pushing them to the outer edge of society (exclusion)?',
    acceptedAnswers: ['marginalization'],
    canonicalAnswer: 'Marginalization',
    explanation: 'Marginalization is the process of excluding or relegating a group to the margins of society, refusing even to use their labor.',
  },
  {
    id: 'q-da-5',
    moduleId: 3,
    lessonId: 'm3-l5',
    type: 'direct',
    topic: 'ABC Triangle',
    prompt: 'In Galtung’s ABC Conflict Triangle, what do the letters A, B, and C stand for?',
    acceptedAnswers: [
      'attitude behavior context',
      'attitude, behavior, context',
      'attitude behaviour context',
      'attitude, behaviour, context',
      'attitude behavior contradiction',
      'attitude, behavior, contradiction',
    ],
    canonicalAnswer: 'Attitude, Behavior, Context (or Contradiction)',
    explanation: 'ABC stands for Attitude, Behavior, and Context (or Contradiction in Galtung’s original formulation).',
  },
  {
    id: 'q-da-6',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree',
    prompt: 'In Conflict Tree Analysis, which part of the tree symbolizes structural "static" root causes?',
    acceptedAnswers: ['roots', 'the roots', 'root'],
    canonicalAnswer: 'Roots',
    explanation: 'Roots symbolize structural root causes; the Trunk represents the manifest core problem; Branches/Leaves represent dynamic effects.',
  },
  {
    id: 'q-da-7',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Law',
    prompt: 'What 2018 Philippine law (RA number or full title) replaced ARMM and implemented the 2014 Comprehensive Agreement on the Bangsamoro?',
    acceptedAnswers: ['ra 11054', 'republic act 11054', 'bangsamoro organic law', 'bol', 'ra11054'],
    canonicalAnswer: 'RA 11054 (Bangsamoro Organic Law)',
    explanation: 'Republic Act No. 11054 (Bangsamoro Organic Law, formerly BBL) was enacted in 2018 to fulfill the 2014 CAB.',
  },
  {
    id: 'q-da-8',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Dimensions of Violence',
    prompt: 'According to Johan Galtung, "indirect/structural violence" is synonymous with what two-word social condition?',
    acceptedAnswers: ['social injustice', 'injustice'],
    canonicalAnswer: 'Social injustice',
    explanation: 'Lesson 8 states explicitly: "As far as Galtung is concerned, structural violence is synonymous with social injustice."',
  },
  {
    id: 'q-da-9',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt: 'Which Thomas-Kilmann conflict response style is summarized by the phrase "I lose, you win"?',
    acceptedAnswers: ['accommodation', 'accommodating'],
    canonicalAnswer: 'Accommodation',
    explanation: 'Accommodation ("I lose, you win") sacrifices one’s own issue concerns to satisfy the other person and preserve the relationship.',
  },
  {
    id: 'q-da-10',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Effective Communication',
    prompt: 'From what Latin word—meaning "sharing"—is the term "communication" derived?',
    acceptedAnswers: ['communicare'],
    canonicalAnswer: 'communicare',
    explanation: 'Communication derives from the Latin communicare, meaning "sharing" of knowledge, feelings, values, and interests.',
  },
  {
    id: 'q-da-11',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Negotiation Forms',
    prompt: 'Which form of negotiation is likened to "slicing a pie" among disputing parties over limited resources?',
    acceptedAnswers: ['distributive', 'distributive negotiation'],
    canonicalAnswer: 'Distributive Negotiation',
    explanation: 'Distributive negotiation focuses on dividing fixed, limited resources ("slicing a pie"), unlike Integrative negotiation.',
  },
  {
    id: 'q-da-12',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt: 'In Maranao traditional conflict settlement, what term refers to being relatives either by affinity (marriage) or consanguinity (blood)?',
    acceptedAnswers: ['katotonganaya', 'kafotonganaya'],
    canonicalAnswer: 'Katotonganaya',
    explanation: 'Katotonganaya means being relatives by affinity or consanguinity; Salsilah traces lineage, Kapakatotompoktompok means relationship, and Bangsa means nationhood.',
  },
  {
    id: 'q-da-13',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt: 'What is the traditional Maranao term for blood money / material reparations given during the healing process of a Rido settlement?',
    acceptedAnswers: ['hiyas', 'diyat', 'diya', 'hiyas (blood money)'],
    canonicalAnswer: 'Hiyas (or Diyat)',
    explanation: 'In Module 4 Lesson 5, the healing and transformation phase includes giving Hiyas (blood money) and intermarriages when death is involved (Rido).',
  },
  {
    id: 'q-da-14',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Conflict Transformation',
    prompt: 'Who authored "The Little Book of Conflict Transformation" (2003), proposing the Head, Heart, Hands, and Legs & Feet metaphor?',
    acceptedAnswers: ['john paul lederach', 'lederach', 'j.p. lederach', 'jp lederach'],
    canonicalAnswer: 'John Paul Lederach',
    explanation: 'John Paul Lederach (2003) formulated the classic definition and journey metaphor in The Little Book of Conflict Transformation.',
  },
  {
    id: 'q-da-15',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Process-Structure',
    prompt: 'Rather than viewing peace as a static "end-state," Lederach describes peace using what hyphenated New Sciences term?',
    acceptedAnswers: ['process-structure', 'process structure'],
    canonicalAnswer: 'Process-structure',
    explanation: 'Lederach characterizes peace as a "process-structure"—simultaneously dynamic and adaptive while maintaining purpose and direction.',
  },
  {
    id: 'q-da-16',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'direct',
    topic: 'Humility & Closure',
    prompt: 'What moral virtue neutralizes pride and arrogance, inclining disputants to accept their mistakes and say "I am sorry"?',
    acceptedAnswers: ['humility'],
    canonicalAnswer: 'Humility',
    explanation: 'Humility is the virtue that neutralizes pride/arrogance, accepts responsibility for mistakes, and initiates forgiveness and closure.',
  },
  // =========================================================================
  // EXPANDED TEXTBOOK DEPTH QUESTIONS (Modules 3, 4 & 5)
  // =========================================================================
  {
    id: 'q-m3-17',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Values vs. Material Interests',
    prompt:
      'According to the Danish Centre for Conflict Transformation in Module 3 Lesson 4, why are value-based conflicts especially difficult to settle compared with disputes over money?',
    options: [
      'Values are biological instincts that stay fixed over time',
      'Values trigger intergroup wars rather than personal clashes',
      'Value disputes require formal arbitration to reach settlement',
      'Values define identity and cannot simply be split like money',
    ],
    correctIndex: 3,
    explanation:
      'Cultural, religious, and moral values define what we see as right and wrong—so challenging them feels like an attack on our identity. Unlike money, values cannot simply be split in half, requiring acknowledgment, appreciative inquiry, and open dialogue.',
  },
  {
    id: 'q-m3-18',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Stereotypes, Discrimination & Law',
    prompt:
      'In Lesson 4’s discussion of stereotyping and discrimination, what international treaty and domestic benchmark are explicitly cited alongside Prescott’s (2017) 18 types of discrimination?',
    options: [
      'UNSC Resolution 1566 and the Tripoli Agreement',
      'The 1902 Philippine Bill and Presidential Decree 1618',
      'CEDAW and the Discrimination Act of 1991',
      'UNESCO’s 1995 Charter on Ecological Peace and RA 6734',
    ],
    correctIndex: 2,
    explanation:
      'Module 3 Lesson 4 explicitly cites the Discrimination Act of 1991 and CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women) as legal protections against workplace, maternity, gender, and social discrimination.',
  },
  {
    id: 'q-m3-19',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Gene Sharp’s Nonviolent Action',
    prompt:
      'Under Gene Sharp’s (2005) four mechanisms of nonviolent change, which mechanism occurs when rulers STILL want to resist, yet cannot because their sources of power have been withdrawn or severed?',
    options: [
      'Conversion',
      'Accommodation',
      'Nonviolent coercion',
      'Political assimilation',
    ],
    correctIndex: 2,
    explanation:
      'In Nonviolent Coercion, the opponent is neither converted nor willing to grant concessions, but loses the obedience, economic resources, or institutional backing needed to continue resisting. Disintegration goes even further by dissolving the ruler’s power structure.',
  },
  {
    id: 'q-m3-20',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Practice',
    prompt:
      'During Step 5 of facilitating a Conflict Tree workshop, participants are instructed to draw a bird or a worm and place it on the tree. What does the bird or worm represent?',
    options: [
      'The group’s own transformation work next to key factors',
      'External armed spoilers trying to derail peace talks',
      'Hidden external donors funding violent mobilization',
      'Surface media rumors swirling around local disputes',
    ],
    correctIndex: 0,
    explanation:
      'In Conflict Tree Step 5, participants visualize their own peacebuilding/conflict transformation efforts as a bird or worm and place it next to the specific root, trunk, or branch factors their work targets.',
  },
  {
    id: 'q-m3-21',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peace History',
    prompt:
      'What happened following Proclamation No. 1628 and the April 1977 referendum that earned the nickname "Divided Autonomy" among peace scholars?',
    options: [
      'The MNLF dissolved permanently into the Philippine military',
      'Four provinces ratified the Comprehensive Agreement on Bangsamoro',
      'The Supreme Court issued a TRO halting the Final Peace Agreement',
      'Ten approving provinces were split into Regions IX and XII',
    ],
    correctIndex: 3,
    explanation:
      'Although the 1976 Tripoli Agreement envisioned one unified autonomous region of 13 provinces and 9 cities, Marcos’s Proc. 1628 / PD 1618 and the 1977 referendum grouped 10 approving provinces separately into Regions IX and XII ("Divided Autonomy").',
  },
  {
    id: 'q-m3-22',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Peacebuilding',
    prompt:
      'Which body did President Fidel V. Ramos establish through the September 2, 1996 Final Peace Agreement (FPA) with the MNLF to oversee transition development across 14 provinces and 9 cities?',
    options: [
      'Bangsamoro Transition Authority (BTA)',
      'Southern Philippines Council (SPCPD)',
      'National Peace & Reconciliation Council',
      'Autonomous Region Transition Board',
    ],
    correctIndex: 1,
    explanation:
      'The 1996 Final Peace Agreement created the Southern Philippines Council for Peace and Development (SPCPD) alongside an expanded ARMM vision and major international development assistance.',
  },
  {
    id: 'q-m3-23',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Theories of Violence',
    prompt:
      'How did Karl Marx broaden nineteenth-century understandings of violence according to Module 3 Lesson 8?',
    options: [
      'He limited violence strictly to combat and criminal assault',
      'He argued that folk songs alone cause violence without economics',
      'He linked violence to oppressive social structures and institutions',
      'He claimed environmental pollution is the only form of violence',
    ],
    correctIndex: 2,
    explanation:
      'Statement 9–10 of Lesson 8 notes that unlike narrow physical definitions, Karl Marx demonstrated violence can reside within social conditions and institutions pervading political life, making it a structural principle.',
  },
  {
    id: 'q-m3-24',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'mcq',
    topic: 'Toh Swee-Hin Violence Typology',
    prompt:
      'In the Toh Swee-Hin & Virginia Cawagas conceptual map of violence, which form of violence spans ALL four levels—including overconsumption/pollution locally and chemical, biological, or nuclear warfare nationally and globally?',
    options: [
      'Intrapersonal Conflict',
      'Ecological Violence',
      'Cultural Imperialism',
      'Approach–Avoidance Violence',
    ],
    correctIndex: 1,
    explanation:
      'Toh Swee-Hin & Cawagas classify Ecological Violence across interpersonal, community, national, and global levels—encompassing overconsumption, pollution, chemical/biological warfare, and nuclear radiation.',
  },
  {
    id: 'q-m4-11',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Thomas-Kilmann Strategic Triggers',
    prompt:
      'According to Module 4 Lesson 1’s "When to Use" matrix, which conflict mode is specifically recommended when you realize you are wrong, when you want to build social credits for future issues, or when an issue matters far more to the other person?',
    options: [
      'Avoidance',
      'Accommodation',
      'Competition',
      'Compromise',
    ],
    correctIndex: 1,
    explanation:
      'Accommodation is specifically advised when you discover you are mistaken (showing reasonableness and learning), when the issue is far more vital to the other party, to build social credits, or to preserve harmony.',
  },
  {
    id: 'q-m4-12',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'mcq',
    topic: 'Mediation Road Map Sequence',
    prompt:
      'Inside the Mediation Table ("Mediation Road Map"), what step immediately follows "Parties’ Sharing of Perspectives on the Problem" and precedes "Problem Solving on Each Issue"?',
    options: [
      'Conflict Mapping and Pre-Mediation Conciliation',
      'Mediator’s Summary of Issues',
      'Post-Mediation Monitoring and Evaluation',
      'Giving of Hiyas and Kandori Celebration',
    ],
    correctIndex: 1,
    explanation:
      'The 7-step Mediation Road Map runs: (1) Mediator’s Opening Remarks → (2) Parties’ Sharing of Perspectives → (3) Mediator’s Summary of Issues → (4) Problem Solving on Each Issue → (5) Reaching Closure → (6) Writing and Signing Agreement → (7) Healing & Reconciliation.',
  },
  {
    id: 'q-m5-7',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Principles of Conflict Transformation',
    prompt:
      'Which statement accurately reflects one of the Six Principles of Conflict Transformation taught in Module 5 Lesson 1?',
    options: [
      'Transformation may use limited physical force when needed for rapid reform',
      'Transformation applies one universal blueprint identically across countries',
      'Transformation is non-violent, long-term, and tailored to local contexts',
      'Transformation views conflict as an abnormal flaw to remove from society',
    ],
    correctIndex: 2,
    explanation:
      'Lesson 1’s six principles teach that conflict is integral to social evolution, transformation is ALWAYS strictly non-violent, fits deep intractable conflicts, is gradual/long-term, relies on consensus, and adapts to local contexts without a rigid blueprint.',
  },
  {
    id: 'q-m5-8',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'mcq',
    topic: 'Four Healing Strategies',
    prompt:
      'In Module 5 Lesson 2’s 20-item checklist across four healing strategies, practices such as "discussing your condition with an expert," "leaning on family as a support group," and "sympathizing with others" fall under which strategy?',
    options: [
      'Mind Yourself',
      'Mind Others',
      'Talk to God',
      'Move On',
    ],
    correctIndex: 1,
    explanation:
      'While quiet reflection and positive self-care belong to "Mind Yourself," reaching out to encouraging confidants, family support groups, experts, inspirational books, and joyful movies belong to Strategy 2: "Mind Others."',
  },
  {
    id: 'q-da-17',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Prejudice Typology',
    prompt:
      'According to Nario-Galace (2003), what term refers to prejudice against individuals who do not measure up to set standards of physical beauty (often targeting overweight, undersized, or dark-skinned people)?',
    acceptedAnswers: ['looksism', 'lookism'],
    canonicalAnswer: 'Looksism',
    explanation:
      'Module 3 Lesson 4 defines "Looksism" (Nario-Galace, 2003) as prejudice against people who do not conform to set standards of physical beauty.',
  },
  {
    id: 'q-da-18',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Discrimination Law',
    prompt:
      'What acronym stands for the international human rights treaty cited in Module 3 Lesson 4 meaning "Convention on the Elimination of All Forms of Discrimination Against Women"?',
    acceptedAnswers: ['cedaw'],
    canonicalAnswer: 'CEDAW',
    explanation:
      'CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women) is highlighted alongside the Discrimination Act of 1991.',
  },
  {
    id: 'q-da-19',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Demographics',
    prompt:
      'What collective three-group term describes Mindanao’s diverse population of 13 Moro groups, 18 Lumad groups, and 9+ migrant ethnic groups?',
    acceptedAnswers: ['tri-people', 'tri people', 'tripeople'],
    canonicalAnswer: 'Tri-people',
    explanation:
      'Mindanao’s roughly 20 million inhabitants are widely referred to in peace education as the "tri-people" (Moro, Lumad, and migrant settlers).',
  },
  {
    id: 'q-da-20',
    moduleId: 4,
    lessonId: 'm4-l3',
    type: 'direct',
    topic: 'Empathetic Listening',
    prompt:
      'According to Schilling (2012) in Lesson 3, when listening empathetically a listener uses the whole body and six faculties: ears, eyes, mind, heart, sense of touch, and what sixth faculty?',
    acceptedAnswers: ['imagination'],
    canonicalAnswer: 'Imagination',
    explanation:
      'Lesson 3 states empathetic listeners observe with every sense—ears, eyes, mind, heart, sense of touch, and imagination.',
  },
  {
    id: 'q-da-21',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Traditional Terms',
    prompt:
      'In Maranao/Bangsamoro society, wounded clan pride or honor—known by what single indigenous term—often fuels Rido feuds if not healed respectfully?',
    acceptedAnswers: ['maratabat'],
    canonicalAnswer: 'Maratabat',
    explanation:
      'Maratabat (clan honor/pride and social prestige) is a central cultural concept in understanding and respectfully settling Maranao Rido disputes.',
  },
  {
    id: 'q-da-22',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'Which of Hugh Miall’s five transformers specifically shifts conflict relationships from asymmetric to symmetric power and transforms "markets of violence"?',
    acceptedAnswers: ['structure', 'structure transformation', 'structure transformations'],
    canonicalAnswer: 'Structure transformations',
    explanation:
      'Structure transformations (long-term, state/society level) alter power balances from asymmetric to symmetric and dismantle markets of violence.',
  },
  // =========================================================================
  // EXPANDED IDENTIFICATION BANK (58 Additional Items across Modules 3, 4 & 5)
  // =========================================================================
  {
    id: 'q-da-23',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which theorist (1969) defined conflict as "a dynamic process in which structure, attitudes, and behaviors are constantly changing and influencing one another"?',
    acceptedAnswers: ['johan galtung', 'galtung'],
    canonicalAnswer: 'Johan Galtung (1969)',
    explanation:
      'Johan Galtung (1969) emphasized the dynamic interplay among structure, attitudes, and behaviors.',
  },
  {
    id: 'q-da-24',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which scholar (1973) defined conflict as taking place "whenever incompatible activities occur" where one party interferes, disrupts, or obstructs another?',
    acceptedAnswers: ['morton deutsch', 'deutsch'],
    canonicalAnswer: 'Morton Deutsch (1973)',
    explanation:
      'Morton Deutsch (1973) highlighted incompatibility, interference, and reduced action effectiveness.',
  },
  {
    id: 'q-da-25',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Who (1985) identified the threefold factors underlying conflict as interdependence, differences in goals, and differences in perceptions?',
    acceptedAnswers: ['james a wall', 'james wall', 'wall'],
    canonicalAnswer: 'James A. Wall (1985)',
    explanation:
      'James A. Wall (1985) identified interdependence, goal differences, and perception differences as conflict drivers.',
  },
  {
    id: 'q-da-26',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which pair of scholars (1986) defined conflict as "a perceived divergence of interest, or a belief that the parties’ current aspirations cannot be achieved simultaneously"?',
    acceptedAnswers: ['pruitt and rubin', 'dean pruitt and jeffrey rubin', 'pruitt rubin'],
    canonicalAnswer: 'Dean Pruitt & Jeffrey Rubin (1986)',
    explanation:
      'Pruitt & Rubin (1986) centered their definition on perceived divergence of interests, aspirations, and beliefs.',
  },
  {
    id: 'q-da-27',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Which theorist (1994) defined conflict as an interaction where at least one actor senses incompatibilities in thinking, imagination, perception, or feeling?',
    acceptedAnswers: ['friedrich glasl', 'glasl'],
    canonicalAnswer: 'Friedrich Glasl (1994)',
    explanation:
      'Friedrich Glasl (1994) highlighted interaction, incompatibility, and impairment sensed by at least one actor.',
  },
  {
    id: 'q-da-28',
    moduleId: 3,
    lessonId: 'm3-l1',
    type: 'direct',
    topic: 'Definitions of Conflict',
    prompt:
      'Who (1991) defined conflicts as "communicative interactions amongst people who are interdependent and who perceive that their interests are incompatible, inconsistent, or in tension"?',
    acceptedAnswers: ['charles conrad', 'conrad'],
    canonicalAnswer: 'Charles Conrad (1991)',
    explanation:
      'Charles Conrad (1991) focused on communication, interdependence, and tension.',
  },
  {
    id: 'q-da-29',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what two-word phrase describes constructive conflict rooted in self-confidence and unconditional respect for the other person’s intrinsic worth?',
    acceptedAnswers: ['creation with'],
    canonicalAnswer: 'Creation with',
    explanation:
      'Christine (2016) contrasts constructive conflict as "creation with" against violence as "control over" or "power over."',
  },
  {
    id: 'q-da-30',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Conflict vs. Violence',
    prompt:
      'In Christine (2016), what two-word phrase characterizes violence ("do this or else"), which rejects another person’s individual sovereignty?',
    acceptedAnswers: ['power over', 'control over'],
    canonicalAnswer: 'Power over (or Control over)',
    explanation:
      'Violence operates as "control over" or "power over," breaking trust and demeaning human autonomy.',
  },
  {
    id: 'q-da-31',
    moduleId: 3,
    lessonId: 'm3-l2',
    type: 'direct',
    topic: 'Benefits of Conflict',
    prompt:
      'Which of Sherrie Campbell’s ten benefits of conflict refers to the capacity to speak our truth clearly while remaining engaged with people who believe differently?',
    acceptedAnswers: ['differentiation', 'differentiate ourselves', 'allows us to differentiate ourselves'],
    canonicalAnswer: 'Differentiation',
    explanation:
      'Campbell’s Benefit #10 is Differentiation—standing firm on your truth while staying connected rather than withdrawing.',
  },
  {
    id: 'q-da-32',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Levels of Conflict',
    prompt:
      'What level of conflict occurs WITHIN a single family, committee, team, or organization (rather than between two separate organizations)?',
    acceptedAnswers: ['intragroup', 'intragroup conflict'],
    canonicalAnswer: 'Intragroup conflict',
    explanation:
      'Intragroup conflict occurs inside one group; Intergroup conflict occurs between two or more distinct groups.',
  },
  {
    id: 'q-da-33',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt:
      'Name the intrapersonal conflict dilemma where an individual must choose among alternatives that EACH yield a positive outcome.',
    acceptedAnswers: ['approach-approach', 'approach approach', 'approach-approach conflict'],
    canonicalAnswer: 'Approach–Approach conflict',
    explanation:
      'Approach–Approach conflict requires choosing between two or more equally attractive positive options.',
  },
  {
    id: 'q-da-34',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Intrapersonal Conflict',
    prompt:
      'Name the intrapersonal conflict dilemma where an individual must decide whether to pursue a single option that has BOTH positive and negative outcomes.',
    acceptedAnswers: ['approach-avoidance', 'approach avoidance', 'approach-avoidance conflict'],
    canonicalAnswer: 'Approach–Avoidance conflict',
    explanation:
      'Approach–Avoidance conflict arises from a single goal that combines both appealing rewards and painful costs.',
  },
  {
    id: 'q-da-35',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Under Hellriegel & Slocum (2010), which source of interpersonal power stems from a manager’s formal position or rank in an organization?',
    acceptedAnswers: ['legitimate power', 'legitimate'],
    canonicalAnswer: 'Legitimate power',
    explanation:
      'Legitimate power derives from formal authority or organizational title.',
  },
  {
    id: 'q-da-36',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power arises from an individual’s recognized competencies, talents, or specialized knowledge?',
    acceptedAnswers: ['expert power', 'expert'],
    canonicalAnswer: 'Expert power',
    explanation:
      'Expert power relies on specialized knowledge, skill, or technical competence.',
  },
  {
    id: 'q-da-37',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power comes from being respected, admired, or liked by others?',
    acceptedAnswers: ['referent power', 'referent'],
    canonicalAnswer: 'Referent power',
    explanation:
      'Referent power influences others through admiration, personal character, and trust.',
  },
  {
    id: 'q-da-38',
    moduleId: 3,
    lessonId: 'm3-l3',
    type: 'direct',
    topic: 'Interpersonal Power',
    prompt:
      'Which source of interpersonal power relies on the ability to punish or threaten others into compliance?',
    acceptedAnswers: ['coercive power', 'coercive'],
    canonicalAnswer: 'Coercive power',
    explanation:
      'Coercive power influences behavior through fear, sanctions, or punishment.',
  },
  {
    id: 'q-da-39',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Stereotypes',
    prompt:
      'What cognitive term does Blum (2004) define as a false or misleading generalization about a group based on incomplete knowledge and largely immune to counter-evidence?',
    acceptedAnswers: ['stereotype', 'stereotypes'],
    canonicalAnswer: 'Stereotype',
    explanation:
      'Blum (2004) defines a stereotype as a rigid, misleading generalization resistant to counter-evidence.',
  },
  {
    id: 'q-da-40',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Prejudice',
    prompt:
      'What affective concept does Gordon Allport (1958) define as a negative feeling or attitude toward a person or group lacking basis in experience or reason?',
    acceptedAnswers: ['prejudice'],
    canonicalAnswer: 'Prejudice',
    explanation:
      'Allport (1958) defines prejudice as an unfounded negative feeling or attitude toward a person or group.',
  },
  {
    id: 'q-da-41',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'In Lott (1995), what specific type of prejudice involves distancing from and perceiving economically poor people as "the other"?',
    acceptedAnswers: ['classism'],
    canonicalAnswer: 'Classism',
    explanation:
      'Classism (Lott, 1995) distances from and looks down upon people living in poverty.',
  },
  {
    id: 'q-da-42',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'According to Chen-Hayes, Chen & Athar, what term names negative attitudes held by dominant language groups against non-dominant language groups?',
    acceptedAnswers: ['linguicism'],
    canonicalAnswer: 'Linguicism',
    explanation:
      'Linguicism targets speakers of non-dominant languages or regional accents.',
  },
  {
    id: 'q-da-43',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Prejudice',
    prompt:
      'According to McGinnis & Oehlberg (1991), what system of attitudes, actions, and institutional structures subordinates women on the basis of sex?',
    acceptedAnswers: ['sexism'],
    canonicalAnswer: 'Sexism',
    explanation:
      'Sexism subordinates women through personal attitudes, actions, and institutional structures.',
  },
  {
    id: 'q-da-44',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Discrimination',
    prompt:
      'What behavioral concept does Franzoi (1986) define as negative actions toward a social group manifested in avoidance, aversion, or violence?',
    acceptedAnswers: ['discrimination'],
    canonicalAnswer: 'Discrimination',
    explanation:
      'Discrimination turns internal stereotypes and prejudices into overt harmful or exclusionary actions.',
  },
  {
    id: 'q-da-45',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form occurs when the ruling group establishes its own culture, religion, and language as the society-wide norm?',
    acceptedAnswers: ['cultural imperialism'],
    canonicalAnswer: 'Cultural Imperialism',
    explanation:
      'Cultural Imperialism universalizes dominant-group norms and marks minority cultures as inferior or invisible.',
  },
  {
    id: 'q-da-46',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form uses people’s labor to produce profit while failing to compensate them fairly?',
    acceptedAnswers: ['exploitation'],
    canonicalAnswer: 'Exploitation',
    explanation:
      'Exploitation extracts unfair profit from workers’ labor without fair compensation.',
  },
  {
    id: 'q-da-47',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'Under Iris Marion Young’s five types of oppression, which form keeps dominated groups taking orders without authority, capacity development, or decision-making voice?',
    acceptedAnswers: ['powerlessness'],
    canonicalAnswer: 'Powerlessness',
    explanation:
      'Powerlessness confines groups to taking orders while denying participation, autonomy, and decision-making power.',
  },
  {
    id: 'q-da-48',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Types of Oppression',
    prompt:
      'What irrational fear of the foreign or strange frequently fuels hate crimes and the "Violence" face of oppression?',
    acceptedAnswers: ['xenophobia'],
    canonicalAnswer: 'Xenophobia',
    explanation:
      'Xenophobia—fear or hatred of foreigners/strangers—underlies violent oppression against immigrants and minorities.',
  },
  {
    id: 'q-da-49',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Direct Action',
    prompt:
      'Exactly how many methods of nonviolent action did Gene Sharp (2005) compile across protest, noncooperation, and intervention?',
    acceptedAnswers: ['198', '198 methods'],
    canonicalAnswer: '198 methods',
    explanation:
      'Gene Sharp documented 198 methods of nonviolent direct action across three broad tactical categories.',
  },
  {
    id: 'q-da-50',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Change Mechanisms',
    prompt:
      'In Gene Sharp’s four mechanisms of nonviolent change, which mechanism happens when an opponent’s power structure collapses completely?',
    acceptedAnswers: ['disintegration'],
    canonicalAnswer: 'Disintegration',
    explanation:
      'Disintegration goes beyond coercion by dissolving the ruler’s power apparatus altogether.',
  },
  {
    id: 'q-da-51',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Nonviolent Change Mechanisms',
    prompt:
      'In Gene Sharp’s four mechanisms of nonviolent change, which mechanism occurs when the opponent is genuinely persuaded in heart and mind to adopt the actionists’ view?',
    acceptedAnswers: ['conversion'],
    canonicalAnswer: 'Conversion',
    explanation:
      'Conversion changes the opponent’s inner beliefs—unlike Accommodation (pragmatic concession) or Nonviolent Coercion.',
  },
  {
    id: 'q-da-52',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'direct',
    topic: 'Tolerance Education',
    prompt:
      'Which UN organization (1995) defined Tolerance as "respect, acceptance, and appreciation of our rich cultural diversity"?',
    acceptedAnswers: ['unesco'],
    canonicalAnswer: 'UNESCO (1995)',
    explanation:
      'UNESCO’s 1995 Declaration of Principles on Tolerance defines tolerance as active respect and appreciation of diversity.',
  },
  {
    id: 'q-da-53',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, which part of the tree symbolizes the "manifest issue" or central topic that disputing parties openly talk about and contest?',
    acceptedAnswers: ['trunk', 'the trunk'],
    canonicalAnswer: 'Trunk',
    explanation:
      'Roots = structural causes; Trunk = manifest core issue/topic; Branches & Leaves = dynamic factors/effects.',
  },
  {
    id: 'q-da-54',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'In Conflict Tree Analysis, which part of the tree represents fast-moving "dynamic factors" such as communication style, fear, and escalation?',
    acceptedAnswers: ['branches', 'leaves', 'branches and leaves', 'branches & leaves'],
    canonicalAnswer: 'Branches and Leaves',
    explanation:
      'Branches and leaves move quickly in the wind—symbolizing fast-changing dynamic effects and escalation.',
  },
  {
    id: 'q-da-55',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'direct',
    topic: 'Conflict Tree Analysis',
    prompt:
      'During Step 5 of a Conflict Tree workshop, participants draw what animal symbols to show where their own peacebuilding efforts are working on the tree?',
    acceptedAnswers: ['bird or worm', 'a bird or a worm', 'bird', 'worm', 'bird and worm'],
    canonicalAnswer: 'A bird or a worm',
    explanation:
      'In Step 5, participants draw a bird or a worm to represent their own conflict transformation work next to target factors.',
  },
  {
    id: 'q-da-56',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao History',
    prompt:
      'Established around 1450 before Spanish colonization, which was the earliest major Islamic sultanate in Southern Philippines?',
    acceptedAnswers: ['sultanate of sulu', 'sulu sultanate', 'sulu'],
    canonicalAnswer: 'Sultanate of Sulu',
    explanation:
      'The Sultanate of Sulu was established around 1450, followed later by Maguindanao and Buayan.',
  },
  {
    id: 'q-da-57',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What historic December 23, 1976 agreement signed between the Marcos government and the MNLF envisioned autonomy in 13 provinces and 9 cities?',
    acceptedAnswers: ['tripoli agreement', '1976 tripoli agreement'],
    canonicalAnswer: 'Tripoli Agreement (1976)',
    explanation:
      'The 1976 Tripoli Agreement envisioned an autonomous region across 13 provinces and 9 cities under MNLF talks.',
  },
  {
    id: 'q-da-58',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What August 1, 1989 law signed under President Corazon Aquino served as the Organic Act creating the Autonomous Region in Muslim Mindanao (ARMM)?',
    acceptedAnswers: ['ra 6734', 'republic act 6734', 'ra6734'],
    canonicalAnswer: 'RA 6734 (Republic Act No. 6734)',
    explanation:
      'RA 6734 established ARMM, joined initially by four provinces (Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi).',
  },
  {
    id: 'q-da-59',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What council (acronym or full name) was created by President Fidel V. Ramos’s 1996 Final Peace Agreement with the MNLF?',
    acceptedAnswers: ['spcpd', 'southern philippines council for peace and development'],
    canonicalAnswer: 'SPCPD (Southern Philippines Council for Peace and Development)',
    explanation:
      'The September 2, 1996 Final Peace Agreement created the SPCPD to oversee peace and development across 14 provinces and 9 cities.',
  },
  {
    id: 'q-da-60',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What 2008 draft accord with the MILF was halted before signing when the Philippine Supreme Court issued a Temporary Restraining Order (TRO)?',
    acceptedAnswers: ['moa-ad', 'moa ad', 'memorandum of agreement on ancestral domain'],
    canonicalAnswer: 'MOA-AD (Memorandum of Agreement on Ancestral Domain)',
    explanation:
      'The 2008 MOA-AD was stopped by a Supreme Court TRO, triggering renewed fighting in Lanao provinces.',
  },
  {
    id: 'q-da-61',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Accords',
    prompt:
      'What 2014 final political and normalization agreement between the Philippine Government and the MILF was signed under President Benigno Aquino III?',
    acceptedAnswers: ['cab', 'comprehensive agreement on the bangsamoro'],
    canonicalAnswer: 'CAB (Comprehensive Agreement on the Bangsamoro)',
    explanation:
      'The 2014 CAB set the roadmap that was later enacted into law by RA 11054 (Bangsamoro Organic Law) in 2018.',
  },
  {
    id: 'q-da-62',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Galtung Violence Triangle',
    prompt:
      'In Johan Galtung’s Violence Triangle, which dimension consists of aspects of culture (religion, flags, ideology, customs) used to justify or legitimate violence?',
    acceptedAnswers: ['cultural violence', 'cultural'],
    canonicalAnswer: 'Cultural violence',
    explanation:
      'Cultural violence legitimizes direct and structural violence—though Galtung insists there are no inherently "violent cultures."',
  },
  {
    id: 'q-da-63',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Galtung Violence Triangle',
    prompt:
      'In Johan Galtung’s Violence Triangle, which dimension refers to visible, intentional acts of harm with a clear offender and victim (such as assault or war)?',
    acceptedAnswers: ['direct violence', 'personal violence', 'direct / personal violence', 'direct'],
    canonicalAnswer: 'Direct (or Personal) violence',
    explanation:
      'Direct/Personal violence features an identifiable actor inflicting physical or psychological injury directly on victims.',
  },
  {
    id: 'q-da-64',
    moduleId: 3,
    lessonId: 'm3-l8',
    type: 'direct',
    topic: 'Violence Typology',
    prompt:
      'In Toh Swee-Hin & Virginia Cawagas’s conceptual map, which form of violence spans all four levels and covers overconsumption, pollution, and nuclear radiation?',
    acceptedAnswers: ['ecological violence', 'ecological'],
    canonicalAnswer: 'Ecological violence',
    explanation:
      'Ecological violence harms ecosystems and human life locally through pollution/overconsumption and globally via chemical, biological, and nuclear weapons.',
  },
  {
    id: 'q-da-65',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Terrorism & Extremism',
    prompt:
      'What 2004 UN Security Council Resolution establishes the three cumulative criteria (Intent, Purpose, Specific Conduct) defining terrorism?',
    acceptedAnswers: ['unsc resolution 1566', 'resolution 1566', 'unsc res 1566', '1566'],
    canonicalAnswer: 'UNSC Resolution 1566 (2004)',
    explanation:
      'UNSC Res. 1566 (2004) specifies Intent against civilians, Purpose to provoke terror or coerce authorities, and Conduct under international conventions.',
  },
  {
    id: 'q-da-66',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Drivers of Radicalization',
    prompt:
      'In radicalization analysis, what factor group covers positive incentives offered by extremist groups such as stipends, housing, adventure, and "a place to belong"?',
    acceptedAnswers: ['pull factors', 'pull factor', 'pull'],
    canonicalAnswer: 'Pull factors',
    explanation:
      'Pull factors attract recruits through group rewards and belonging, whereas Push factors stem from grievances and Contextual factors from state fragility.',
  },
  {
    id: 'q-da-67',
    moduleId: 3,
    lessonId: 'm3-l9',
    type: 'direct',
    topic: 'Drivers of Radicalization',
    prompt:
      'In radicalization analysis, what factor group consists of underlying grievances such as marginalization, discrimination, inequality, and denial of civil liberties?',
    acceptedAnswers: ['push factors', 'push factor', 'push'],
    canonicalAnswer: 'Push factors',
    explanation:
      'Push factors are structural and personal grievances that push vulnerable individuals away from trust in society.',
  },
  {
    id: 'q-da-68',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode combines HIGH assertiveness and HIGH cooperativeness ("I win, you win")?',
    acceptedAnswers: ['collaboration', 'collaborating', 'cooperation'],
    canonicalAnswer: 'Collaboration (or Cooperation)',
    explanation:
      'Collaboration maximizes both own-goal assertiveness and concern for the other party’s needs for an integrative Win–Win solution.',
  },
  {
    id: 'q-da-69',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode combines HIGH assertiveness with LOW cooperativeness ("I win, you lose")?',
    acceptedAnswers: ['competition', 'competing', 'confrontation', 'domination'],
    canonicalAnswer: 'Competition (Confrontation / Domination)',
    explanation:
      'Competition ("I win, you lose") pushes hard for one’s own goals at the expense of the relationship.',
  },
  {
    id: 'q-da-70',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode occupies the middle position (moderate assertiveness and moderate cooperativeness), trading concessions to split the difference?',
    acceptedAnswers: ['compromise', 'compromising'],
    canonicalAnswer: 'Compromise',
    explanation:
      'Compromise seeks an expedient middle ground ("You lose, I lose" / "Both win and lose something").',
  },
  {
    id: 'q-da-71',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'direct',
    topic: 'Thomas-Kilmann Styles',
    prompt:
      'Which Thomas-Kilmann conflict response mode is unassertive and uncooperative ("Do nothing" / "movement away")?',
    acceptedAnswers: ['avoidance', 'avoiding'],
    canonicalAnswer: 'Avoidance',
    explanation:
      'Avoidance withdraws from or postpones addressing the conflict—useful for cooling down angry encounters, though harmful if prolonged.',
  },
  {
    id: 'q-da-72',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Effective Communication',
    prompt:
      'In Schilling’s (2012) third guideline for effective communication, what first-person singular phrasing lets speakers express feelings and needs honestly without blaming others?',
    acceptedAnswers: ['i messages', 'i message', 'i-messages', 'i-message'],
    canonicalAnswer: '"I" messages',
    explanation:
      'Conveying "I" messages ("I feel… when…") owns personal feelings authentically instead of attacking with "You" statements.',
  },
  {
    id: 'q-da-73',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Dialogue',
    prompt:
      'In Schilling’s (2012) sixth communication guideline, speakers should state ____ rather than demands because they leave the listener free to respond voluntarily.',
    acceptedAnswers: ['wishes', 'wish'],
    canonicalAnswer: 'Wishes',
    explanation:
      'Stating wishes respects the listener’s autonomy, whereas demands are coercive and imply punishment.',
  },
  {
    id: 'q-da-74',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Negotiation Forms',
    prompt:
      'Which form of negotiation expands creative options beyond scarce disputed resources so both parties gain mutually?',
    acceptedAnswers: ['integrative', 'integrative negotiation'],
    canonicalAnswer: 'Integrative Negotiation',
    explanation:
      'Integrative negotiation goes beyond dividing a fixed pie to craft mutually gainful Win–Win agreements.',
  },
  {
    id: 'q-da-75',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Principled Negotiation',
    prompt:
      'Which pair of scholars (1983) authored the landmark Principled Negotiation approach cited alongside Gotanes & Brilharet (1997)?',
    acceptedAnswers: ['fisher and ury', 'fisher ury', 'roger fisher and william ury'],
    canonicalAnswer: 'Fisher & Ury (1983)',
    explanation:
      'Fisher & Ury (1983) pioneered Principled Negotiation, focusing on interests rather than rigid positions.',
  },
  {
    id: 'q-da-76',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Hybrid ADR',
    prompt:
      'What hybrid conflict resolution procedure begins with voluntary mediation, while authorizing the neutral third party to issue a binding decision if mediation fails?',
    acceptedAnswers: ['med-arb', 'med arb', 'mediation-arbitration', 'mediation arbitration'],
    canonicalAnswer: 'Med-Arb (Mediation–Arbitration)',
    explanation:
      'Med-Arb combines cooperative mediation first with guaranteed finality through fallback arbitration.',
  },
  {
    id: 'q-da-77',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What is the Maranao/Bangsamoro term for protracted retaliatory clan feuds over land, politics, killings, or wounded honor?',
    acceptedAnswers: ['rido'],
    canonicalAnswer: 'Rido',
    explanation:
      'Rido refers to protracted inter-family or inter-clan feuds settled restoratively through elders, Salsilah, Kandori, and Hiyas.',
  },
  {
    id: 'q-da-78',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What traditional Maranao genealogical/pedigree tracing method identifies respected shared relatives to mediate clan conflicts?',
    acceptedAnswers: ['salsilah', 'tarsila'],
    canonicalAnswer: 'Salsilah',
    explanation:
      'Salsilah traces ancestral lineage so respected common kin can remind feuding parties of their shared blood and mediate peace.',
  },
  {
    id: 'q-da-79',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'What is the grand public thanksgiving celebration witnessed by LGU leaders, military officials, and both families to seal a Rido settlement?',
    acceptedAnswers: ['kandori', 'kanduli'],
    canonicalAnswer: 'Kandori (or Kanduli)',
    explanation:
      'Kandori is the public thanksgiving feast sealing reconciliation and communal accountability after settlement terms are agreed.',
  },
  {
    id: 'q-da-80',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Mindanao Customary ADR',
    prompt:
      'In Salsilah kinship vocabulary, what single Maranao term translates to "nationhood" or shared peoplehood?',
    acceptedAnswers: ['bangsa'],
    canonicalAnswer: 'Bangsa',
    explanation:
      'In Salsilah terminology, Bangsa means nationhood; Katotonganaya means relatives by affinity/consanguinity; Kapakatotompoktompok means relationship.',
  },
  {
    id: 'q-da-81',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor, which body part symbolizes relationships as the invisible sea beneath surface waves of conflict?',
    acceptedAnswers: ['heart', 'the heart'],
    canonicalAnswer: 'Heart',
    explanation:
      'Heart focuses on relationships ("ebb and flow" and "life-giving opportunities") as the deep sea beneath surface conflict waves.',
  },
  {
    id: 'q-da-82',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Lederach’s Metaphor',
    prompt:
      'In John Paul Lederach’s journey metaphor, which body part represents conceptual framing—how we envision and respond positively to conflict?',
    acceptedAnswers: ['head', 'the head'],
    canonicalAnswer: 'Head',
    explanation:
      'Head represents conceptual vision ("envision and respond"), viewing conflict positively as carrying creative potential.',
  },
  {
    id: 'q-da-83',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s Expanded Triangle',
    prompt:
      'Which peace scholar (2004) expanded Galtung’s ABC triangle by linking Contradiction to Context, Attitude to Memory, and Behavior to Relation?',
    acceptedAnswers: ['hugh miall', 'miall'],
    canonicalAnswer: 'Hugh Miall (2004)',
    explanation:
      'Hugh Miall (2004) expanded Galtung’s triangle into Context, Memory, and Relation and proposed five Transformers of conflict.',
  },
  {
    id: 'q-da-84',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'direct',
    topic: 'Miall’s 5 Transformers',
    prompt:
      'Which of Hugh Miall’s five transformers involves changes of perspective, heart, will, and gestures of conciliation at the individual level?',
    acceptedAnswers: ['personal', 'personal transformation', 'personal transformations', 'elite', 'personal/elite', 'personal / elite transformations'],
    canonicalAnswer: 'Personal / Elite transformations',
    explanation:
      'Personal/Elite transformations cover shifts in perspective, heart, will, and personal gestures of conciliation.',
  },
  {
    id: 'q-da-85',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Healing Strategies',
    prompt:
      'Which of the four healing strategies in Module 5 Lesson 2 specifically includes leaning on family support, consulting an expert, and reading inspirational books?',
    acceptedAnswers: ['mind others'],
    canonicalAnswer: 'Mind Others',
    explanation:
      'Strategy 2 ("Mind Others") encourages seeking supportive confidants, family groups, counselors/experts, and uplifting stories.',
  },
  {
    id: 'q-da-86',
    moduleId: 5,
    lessonId: 'm5-l2',
    type: 'direct',
    topic: 'Healing Strategies',
    prompt:
      'Which of the four healing strategies in Module 5 Lesson 2 requires actively "undoing the things that destroy a relationship" and widening your perspective?',
    acceptedAnswers: ['move on'],
    canonicalAnswer: 'Move On',
    explanation:
      'Strategy 4 ("Move On") centers on undoing destructive habits, affirming life’s vulnerability, inspiring others, and widening perspective.',
  },
  {
    id: 'q-da-87',
    moduleId: 5,
    lessonId: 'm5-l3',
    type: 'direct',
    topic: 'Closure',
    prompt:
      'Literally meaning "the end" of conflict, what final stage of conflict transformation signifies readiness for a deeper relationship and celebration of a brand new, better self?',
    acceptedAnswers: ['closure'],
    canonicalAnswer: 'Closure',
    explanation:
      'Module 5 Lesson 3 defines Closure as literally "the end" of conflict, welcoming relational renewal and a better self.',
  },
  {
    id: 'q-m3-25',
    moduleId: 3,
    lessonId: 'm3-l6',
    type: 'mcq',
    topic: 'Conflict Tree Visual Sample',
    prompt:
      'In the sample Conflict Tree diagram on page 130 of the module, what issue sits on the TRUNK as the Core Problem fed by roots such as "Unjust Law" and "Corrupt political leaders"?',
    options: [
      'Violent Extremism',
      'ETHNIC ALIENATION',
      'Religious Intolerance',
      'Cultural Imperialism',
    ],
    correctIndex: 1,
    explanation:
      'The Module 3 Lesson 6 Conflict Tree illustration (p. 130) places ETHNIC ALIENATION on the Trunk (Core Problem), growing from roots like Corrupt political leaders, Unequal development, and Unjust Law, and producing effects such as fear, unfair representation, looting, hatred & suspicion, and killing.',
  },
  {
    id: 'q-m4-13',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Debate vs. Dialogue',
    prompt:
      'According to the Debate vs. Dialogue comparison table on page 158, how does Dialogue differ from Debate when listening to another party?',
    options: [
      'Dialogue listens to spot flaws, whereas debate seeks mutual ground',
      'Dialogue seeks a majority vote, whereas debate avoids taking stands',
      'Dialogue defends fixed truths, whereas debate asks open questions',
      'Dialogue listens to understand, whereas debate listens to find flaws',
    ],
    correctIndex: 3,
    explanation:
      'Page 158 contrasts Debate ("listening to find flaws and counterarguments," "seeking a vote or ratification") with Dialogue ("listening to understand," "revealing assumptions for reevaluation," and "discovering options, not seeking closures").',
  },
  {
    id: 'q-m4-14',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'mcq',
    topic: 'Traditional Mindanao ADR',
    prompt:
      'In Steps a–h of Traditional Mindanao Conflict Resolution (Taritib and Ijmah), what two steps occur FIRST before determining the settlement process (Step c)?',
    options: [
      'a. Kandori feast and b. Payment of Hiyas',
      'a. Counseling and b. Writing of Agreement',
      'a. Conflict Mapping and b. Appointing a Mediator',
      'a. Court Filing and b. Plebiscite Ratification',
    ],
    correctIndex: 2,
    explanation:
      'Pages 167–168 specify Step a (Conflict Mapping) and Step b (Identification/appointment of Mediator—respected common close relative, Ulama, or Panorogonan) before Step c (Determination of Process).',
  },
  {
    id: 'q-m5-9',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall Figure 1 Diagram',
    prompt:
      'In Hugh Miall’s Conflict Transformation diagram (Figure 1, p. 179), which three destabilizing forces act as external TRIGGERS pushing the conflict system toward escalation?',
    options: [
      'Track I, Track II, and Track III peace initiatives',
      'Development, governance, and local cultural institutions',
      'Arms sales, diasporas, and regional conflict overspill',
      'Individual changes of heart, will, and perspective',
    ],
    correctIndex: 2,
    explanation:
      'Figure 1 (p. 179) places arms sales, diasporas, and overspill of regional conflicts on the right as external Triggers, balanced on the left by Track I, Track II, and Track III Transformers.',
  },
  {
    id: 'q-da-88',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Historical Treaties',
    prompt:
      'In the Mindanao historical conflict table (p. 133), what December 10, 1898 treaty ceded sovereignty of the Philippines (including Moroland) from Spain to the United States?',
    acceptedAnswers: ['treaty of paris', '1898 treaty of paris'],
    canonicalAnswer: 'Treaty of Paris (December 10, 1898)',
    explanation:
      'The December 10, 1898 Treaty of Paris transferred Philippine sovereignty from Spain to the United States, ushering in the American colonial regime in Mindanao.',
  },
  {
    id: 'q-da-89',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'direct',
    topic: 'Three Steps to Dialogue',
    prompt:
      'Name the FIRST step of the "Three (3) Steps to Dialogue" infographic (p. 158) before "Meet the Other" and "See What We Can Do Together."',
    acceptedAnswers: ['know where you stand', '1. know where you stand'],
    canonicalAnswer: 'Know Where You Stand',
    explanation:
      'Page 158 maps the Three Steps to Dialogue as: (1) Know Where You Stand (Vision, Goals, Values, Situation) → (2) Meet the Other → (3) See What We Can Do Together.',
  },
  {
    id: 'q-da-90',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Leaders',
    prompt:
      'In Taritib and Ijmah conflict resolution (p. 167), what Maranao term refers to a group of traditional leaders (such as Sultan, Datu, or Bai-a labi) who may act as mediator alongside an Ulama?',
    acceptedAnswers: ['panorogonan'],
    canonicalAnswer: 'Panorogonan',
    explanation:
      'Page 167 defines Panorogonan as a group of traditional leaders (Sultan, Datu, or Bai-a labi) recognized to mediate under Taritib and Ijmah.',
  },
  {
    id: 'q-m3-26',
    moduleId: 3,
    lessonId: 'm3-l4',
    type: 'mcq',
    topic: 'Conflict Emergence Sequence',
    prompt:
      'In the concentric conflict emergence diagram on page 119, what exact inner sequence progresses outward or inward as external CAUSES feed escalation?',
    options: [
      'Conditions favourable to conflict → Tensions → Incident → Conflict',
      'Incident → Stereotyping → Cultural Violence → Conflict',
      'Prejudice → Discrimination → Oppression → Nonviolent Coercion',
      'Attitude → Behavior → Context → Mediation',
    ],
    correctIndex: 0,
    explanation:
      'Page 119 illustrates external Causes feeding nested rings in order: Conditions favourable to conflict → Tensions → Incident → Conflict.',
  },
  {
    id: 'q-m3-27',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'mcq',
    topic: 'Mindanao Historical Timeline',
    prompt:
      'Which pair of pre-war colonial actions in Mindanao occurred under the American Regime (1898–1945) according to the Module 3 timeline table?',
    options: [
      '1636 Simuay Treaty and 1645 Sulu–Spanish Treaty',
      '1903 Moro Province and 1913 Act No. 2254 (Agricultural Colonies)',
      '1976 Tripoli Agreement and 1989 RA 6734',
      '1992 National Unification Commission and 1996 Jakarta Agreement',
    ],
    correctIndex: 1,
    explanation:
      'The American Regime rows (pp. 133–134) list the 1902 Philippine Bill & Public Land Act, 1903 creation of Moro Province, 1907 Agusan Province, and 1913 Act No. 2254 establishing Agricultural Colonies.',
  },
  {
    id: 'q-m4-15',
    moduleId: 4,
    lessonId: 'm4-l1',
    type: 'mcq',
    topic: 'Castro & Galace Figure 2',
    prompt:
      'In Castro & Galace’s (2010) Figure 2 diagram of conflict responses (p. 151), what two axes classify movements away (Avoidance), toward (Accommodation/Collaboration), and against (Competition)?',
    options: [
      'Physical Force vs. Emotional Control',
      'Formal Rank vs. Expert Knowledge',
      'Importance of Issues/Goals vs. Importance of Relationships',
      'Short-Term Escalation vs. Long-Term Reconciliation',
    ],
    correctIndex: 2,
    explanation:
      'Figure 2 (p. 151) plots the vertical axis ("Importance of issues, concern for goals") against the horizontal axis ("Importance of and concern for relationships").',
  },
  {
    id: 'q-m4-16',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Features & Process of Dialogue',
    prompt:
      'Which combination lists ALL THREE defining "Features of a Dialogue" highlighted in the visual box on page 158?',
    options: [
      'Winning arguments, defending assumptions, and seeking a vote',
      'Equality/absence of coercion, listening with empathy, and opening assumptions',
      'Rapid arbitration, binding rulings, and confidential secrecy',
      'Coercive demands, one-way messaging, and strict debate rules',
    ],
    correctIndex: 1,
    explanation:
      'Page 158 lists the Three (3) Features of a Dialogue as: (1) Equality and absence of coercive influences, (2) Listen with empathy, and (3) Bringing assumptions into the open.',
  },
  {
    id: 'q-m4-17',
    moduleId: 4,
    lessonId: 'm4-l2',
    type: 'mcq',
    topic: 'Communication Cycle',
    prompt:
      'In the interactive Sender & Receiver conversation diagram (p. 156), which five actions circulate around the Message (Medium) between communicators?',
    options: [
      'Listen, Understand, Feedback, Ask, and Respond',
      'Encode, Compete, Persuade, Judge, and Decide',
      'Interrupt, Critique, Defend, Vote, and Close',
      'Avoid, Accommodate, Compromise, Dominate, and Arbitrate',
    ],
    correctIndex: 0,
    explanation:
      'The p. 156 Communication Cycle depicts mutual Sender & Receiver nodes exchanging a Message (Medium) through five continuous actions: Listen, Understand, Feedback, Ask, and Respond.',
  },
  {
    id: 'q-m5-10',
    moduleId: 5,
    lessonId: 'm5-l1',
    type: 'mcq',
    topic: 'Miall Figure 1 Transformers',
    prompt:
      'In Hugh Miall’s Figure 1 (p. 179), what constructive forces balance external Triggers (arms sales, diasporas, regional overspill) to push conflict systems toward transformation?',
    options: [
      'Unilateral military strikes and forced assimilation',
      'Transformers operating across Track I, Track II, and Track III initiatives',
      'Restoring pre-conflict status quo structures without reform',
      'Eliminating local communities from global context awareness',
    ],
    correctIndex: 1,
    explanation:
      'Figure 1 places Transformers (Track I, Track II, and Track III initiatives) on the left working across Global, Regional, State/Society, and Context rings.',
  },
  {
    id: 'q-da-91',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'Mindanao Peace Timeline',
    prompt:
      'In the Mindanao timeline table (p. 134), what 1992 commission (acronym or full name) conducted nationwide peace consultations leading up to the Ramos administration’s peace process?',
    acceptedAnswers: ['nuc', 'national unification commission'],
    canonicalAnswer: 'NUC (National Unification Commission)',
    explanation:
      'The 1992 National Unification Commission (NUC) consultations laid groundwork before the 1996 Jakarta Agreement and Final Peace Agreement.',
  },
  {
    id: 'q-da-92',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Law',
    prompt:
      'In Module 4 Lesson 5 (p. 167), what Arabic-rooted Maranao term means "Order" or rulings and pairs with Ijmah as the Traditional/Customary Law?',
    acceptedAnswers: ['taritib'],
    canonicalAnswer: 'Taritib',
    explanation:
      'Page 167 defines Taritib (Arabic) as "Order" or rulings, paired with Ijmah ("Custom" or tradition).',
  },
  {
    id: 'q-da-93',
    moduleId: 4,
    lessonId: 'm4-l5',
    type: 'direct',
    topic: 'Traditional Mindanao Law',
    prompt:
      'In Module 4 Lesson 5 (p. 167), what Arabic-rooted term paired with Taritib means "Custom" or tradition (collective consensus)?',
    acceptedAnswers: ['ijmah', 'ijma'],
    canonicalAnswer: 'Ijmah',
    explanation:
      'Page 167 defines Ijmah (Arabic) as "Custom" or tradition, forming customary law alongside Taritib.',
  },
  {
    id: 'q-da-94',
    moduleId: 3,
    lessonId: 'm3-l7',
    type: 'direct',
    topic: 'American Regime Land Law',
    prompt:
      'What 1913 American colonial legislative act (Act No.) cited in the Mindanao conflict table (p. 133) formally established Agricultural Colonies in Mindanao?',
    acceptedAnswers: ['act no. 2254', 'act 2254', '2254', 'act no 2254'],
    canonicalAnswer: 'Act No. 2254 (1913)',
    explanation:
      'Act No. 2254 (1913) created Agricultural Colonies accelerating Christian settler migration onto Mindanao lands.',
  },
  {
    id: 'q-da-95',
    moduleId: 4,
    lessonId: 'm4-l4',
    type: 'direct',
    topic: 'Mediation & ADR Entry Step',
    prompt:
      'Both the top node of the Mediation Road Map diagram (p. 164) and Step a of Traditional Mindanao Conflict Resolution (p. 167) begin with what two-word analytical step?',
    acceptedAnswers: ['conflict mapping'],
    canonicalAnswer: 'Conflict Mapping',
    explanation:
      'Conflict Mapping sits at the top of the Mediation Road Map cycle (guiding Pre-Mediation) and serves as Step a in Traditional Mindanao Conflict Resolution.',
  },
];



