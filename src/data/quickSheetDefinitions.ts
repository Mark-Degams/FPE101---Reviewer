export interface QuickDefinitionSubItem {
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickDefinitionEntry {
  id: string;
  word: string;
  meaning: string;
  shortMeaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickSheetGroup {
  id: string;
  moduleId: 3 | 4 | 5;
  lessonId: string;
  lessonNumber: number;
  lessonTitle: string;
  title?: string;
  subtitle: string;
  entries: QuickDefinitionEntry[];
}

export const QUICK_SHEET_GROUPS: QuickSheetGroup[] = [
  // =========================================================================
  // MODULE 3 (9 LESSONS)
  // =========================================================================
  {
    id: 'qs-m3-l1',
    moduleId: 3,
    lessonId: 'm3-l1',
    lessonNumber: 1,
    lessonTitle: 'Concept of Conflict',
    title: 'Module 3 · Lesson 1 — Concept of Conflict',
    subtitle: 'Etymology (Latin conflictus) and the seven classic scholar definitions of conflict (pp. 106–111).',
    entries: [
      {
        id: 'm3-conflict',
        word: 'Conflict (Latin: conflictus)',
        meaning:
          'Literally "collision or clash" (Marsh et al., 2015); an inescapable, inevitable, and neutral human reality arising when interdependent people hold differing beliefs, interests, or suppressed needs.',
        shortMeaning: '"Collision or clash"; neutral tension from differing interests or needs.',
        subItems: [
          {
            word: 'Lewis Coser (1956)',
            meaning:
              'A struggle between opponents over values and claims to scarce status, power, and resources (Keywords: Struggle · Opposition · Scarcity).',
            shortMeaning: 'Struggle over scarce status, power, and resources.',
          },
          {
            word: 'Johan Galtung (1969)',
            meaning:
              'A dynamic process in which structure, attitudes, and behaviors constantly change and influence one another (Keywords: Structure · Attitude · Behavior).',
            shortMeaning: 'Dynamic Structure–Attitude–Behavior interaction.',
          },
          {
            word: 'Morton Deutsch (1973)',
            meaning:
              'Occurs whenever incompatible activities take place—one party interfering, disrupting, or obstructing another’s effectiveness (Keywords: Incompatibility · Interference · Effectiveness).',
            shortMeaning: 'Incompatible activities interfering with another’s effectiveness.',
          },
          {
            word: 'James A. Wall (1985)',
            meaning:
              'A process where parties attempt to frustrate each other’s goal attainment due to interdependence, goal differences, and perception differences (Keywords: Goals · Interdependence · Perceptions).',
            shortMeaning: 'Frustrating each other’s goals amid interdependence and perception gaps.',
          },
          {
            word: 'Dean Pruitt & Jeffrey Rubin (1986)',
            meaning:
              'A perceived divergence of interest, or belief that parties’ current aspirations cannot be achieved simultaneously (Keywords: Interests · Aspirations · Beliefs).',
            shortMeaning: 'Perceived divergence of interest; goals cannot be met together.',
          },
          {
            word: 'Charles Conrad (1991)',
            meaning:
              'Communicative interactions among interdependent people who perceive their interests as incompatible, inconsistent, or in tension (Keywords: Communication · Interdependence · Tension).',
            shortMeaning: 'Communicative tension among interdependent people with incompatible interests.',
          },
          {
            word: 'Friedrich Glasl (1994)',
            meaning:
              'An interaction where at least one actor senses incompatibilities in thinking, imagination, perception, or feeling that impair realization (Keywords: Interaction · Incompatibility · Impairment).',
            shortMeaning: 'Sensed incompatibility in thought or feeling causing impairment.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l2',
    moduleId: 3,
    lessonId: 'm3-l2',
    lessonNumber: 2,
    lessonTitle: 'Conflict vs. Violence',
    subtitle: 'Distinguishing neutral conflict ("Creation With") from violence ("Power Over") and Campbell’s 10 benefits (pp. 112–115).',
    entries: [
      {
        id: 'm3-constructive-vs-violence',
        word: 'Constructive Conflict vs. Violence',
        meaning:
          'Conflict is morally neutral and turns constructive or destructive based on how we respond; violence is always an extreme, intentionally destructive reaction.',
        shortMeaning: 'Conflict is neutral; violence is always destructive.',
        subItems: [
          {
            word: 'Constructive Conflict ("Creation With")',
            meaning:
              'Guided by self-confidence and unconditional respect for the other person’s intrinsic worth, inviting shared problem-solving and deeper trust (Christine, 2016).',
            shortMeaning: 'Shared problem-solving with unconditional respect.',
          },
          {
            word: 'Violence ("Power Over" / "Control Over")',
            meaning:
              'Any physical, emotional, verbal, institutional, or structural action, attitude, policy, or condition aimed to diminish, dominate, or destroy (Jasmin Nordien; Shah, 2017); demeans individual sovereignty ("do this or else").',
            shortMeaning: 'Destructive domination ("do this or else") violating autonomy.',
          },
        ],
      },
      {
        id: 'm3-differentiation',
        word: 'Differentiation & 10 Benefits of Conflict (Sherrie Campbell)',
        meaning:
          'The capacity to speak our truth and perspective clearly while staying engaged with those who disagree—the foundation of emotional health and successful communication.',
        shortMeaning: 'Speaking your truth clearly while staying engaged with those who disagree.',
        subItems: [
          {
            word: '1. Opens eyes to new ideas',
            meaning: 'Back-and-forth exchange acts as a fine-tuning instrument for truth and fresh perspectives.',
            shortMeaning: 'Fine-tunes truth and sparks fresh views.',
          },
          {
            word: '2. Opportunity to verbalize needs',
            meaning: 'Builds resilience and courage to ask clearly for what you need.',
            shortMeaning: 'Builds courage to voice what you need.',
          },
          {
            word: '3. Teaches flexibility',
            meaning: 'Demands humility and replaces rigid "always have to be right" ego.',
            shortMeaning: 'Replaces ego with mutual adjustment.',
          },
          {
            word: '4. Teaches us to listen',
            meaning: 'Active listening with patience and impulse control unlocks vital information.',
            shortMeaning: 'Patience unlocks useful information.',
          },
          {
            word: '5. Reveals behavioral patterns',
            meaning: 'Shows how others think and communicate so boundaries and limits are respected.',
            shortMeaning: 'Shows how others think and operate.',
          },
          {
            word: '6. Leads to solutions',
            meaning: 'Turns discomfort into innovation and reinvention rather than clinging to outdated habits.',
            shortMeaning: 'Drives innovation and reinvention.',
          },
          {
            word: '7. Practices communication skills',
            meaning: 'Develops self-control, patience, authenticity, and composure.',
            shortMeaning: 'Builds self-control and authenticity.',
          },
          {
            word: '8. Helps set limits',
            meaning: 'Clarifies personal boundaries ("where we start and they stop").',
            shortMeaning: 'Clarifies personal boundaries.',
          },
          {
            word: '9. Practices emotional control',
            meaning: 'Remaining calm and concise proves trustworthiness.',
            shortMeaning: 'Calmness builds trust.',
          },
          {
            word: '10. Allows differentiation',
            meaning: 'Keeps personal identity intact while remaining relationally connected.',
            shortMeaning: 'Stays self-defined without disconnecting.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l3',
    moduleId: 3,
    lessonId: 'm3-l3',
    lessonNumber: 3,
    lessonTitle: 'Levels of Conflict & Interpersonal Power',
    subtitle: 'Four social levels of conflict, intrapersonal motivational dilemmas, and five bases of interpersonal power (pp. 116–118).',
    entries: [
      {
        id: 'm3-levels',
        word: 'Four Levels of Conflict',
        meaning: 'Classification of conflict by social scale to determine the right peacebuilding response.',
        shortMeaning: 'Four scales of conflict from inner self to nations.',
        subItems: [
          {
            word: '1. Intrapersonal Conflict',
            meaning: 'Conflict within an individual involving competing goals, personal values, stress, or cognitive dissonance.',
            shortMeaning: 'Within one individual.',
          },
          {
            word: '2. Interpersonal Conflict',
            meaning: 'Conflict between two or more individuals shaped by communication and power dynamics.',
            shortMeaning: 'Between two or more individuals.',
          },
          {
            word: '3. Intragroup Conflict',
            meaning: 'Conflict within a single group (family, team, or organization) over roles, leadership, or resources.',
            shortMeaning: 'Within one group, family, or team.',
          },
          {
            word: '4. Intergroup Conflict',
            meaning: 'Conflict between distinct groups (clans, factions, nations) requiring mediation and multi-track diplomacy.',
            shortMeaning: 'Between distinct groups, clans, or nations.',
          },
        ],
      },
      {
        id: 'm3-dilemmas',
        word: 'Intrapersonal Motivational Dilemmas (Hellriegel & Slocum, 2010)',
        meaning: 'Three classic forms of internal decision conflict based on expected positive or negative outcomes.',
        shortMeaning: 'Three types of inner decision-making conflict.',
        subItems: [
          {
            word: 'a. Approach–Approach Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a positive outcome (e.g., two great scholarships).',
            shortMeaning: 'Choosing between two positive options.',
          },
          {
            word: 'b. Avoidance–Avoidance Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a negative outcome (e.g., pay cut vs. layoff).',
            shortMeaning: 'Choosing between two negative options.',
          },
          {
            word: 'c. Approach–Avoidance Conflict',
            meaning: 'Deciding whether to pursue a single option that carries both positive and negative outcomes.',
            shortMeaning: 'One option with both positive and negative outcomes.',
          },
        ],
      },
      {
        id: 'm3-power',
        word: 'Five Bases of Interpersonal Power',
        meaning: 'Distinct sources of social influence that shape how interpersonal conflicts unfold.',
        shortMeaning: 'Five ways people influence others in conflict.',
        subItems: [
          {
            word: 'a. Reward Power',
            meaning: 'Ability to influence others’ behavior by offering rewards, incentives, grades, or favors.',
            shortMeaning: 'Influence via incentives or rewards.',
          },
          {
            word: 'b. Coercive Power',
            meaning: 'Ability to influence others’ behavior through punishment, threats, fear, or sanctions ("power over").',
            shortMeaning: 'Influence via punishment or fear.',
          },
          {
            word: 'c. Legitimate Power',
            meaning: 'Ability to influence subordinates’ behavior due to formal organizational rank or official authority.',
            shortMeaning: 'Influence via formal position or rank.',
          },
          {
            word: 'd. Expert Power',
            meaning: 'Ability to influence others through recognized competencies, talents, or specialized knowledge.',
            shortMeaning: 'Influence via skill or specialized knowledge.',
          },
          {
            word: 'e. Referent Power',
            meaning: 'Ability to influence others’ behavior because one is respected, admired, trusted, or liked.',
            shortMeaning: 'Influence via respect, admiration, and trust.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l4',
    moduleId: 3,
    lessonId: 'm3-l4',
    lessonNumber: 4,
    lessonTitle: 'Causes of Conflict & Nonviolent Action',
    subtitle: 'Personal/structural causes, emergence sequence, stereotypes, prejudice, oppression, Gene Sharp, and UNESCO tolerance (pp. 119–127).',
    entries: [
      {
        id: 'm3-dimensions',
        word: 'Personal vs. Structural Dimensions & Emergence Cycle',
        meaning:
          'Personal issues involve inner identity and unmet needs, while structural issues stem from systemic inequities in society; the p. 119 concentric diagram shows CAUSES driving Conditions favourable to conflict → Tensions → Incident → Conflict.',
        shortMeaning: 'Inner identity/needs vs. unjust structures; Causes → Conditions → Tensions → Incident → Conflict.',
        subItems: [
          {
            word: 'Concentric Emergence Sequence (p. 119)',
            meaning:
              'External droplet CAUSES feed four nested rings culminating in visible eruption: Conditions favourable to conflict → Tensions → Incident → Conflict.',
            shortMeaning: 'Causes → Conditions favourable to conflict → Tensions → Incident → Conflict.',
          },
          {
            word: 'Personal Dimension',
            meaning:
              'Psychological conflict driven by strong emotions and fears around identity, loyalties, rejection, and self-esteem—often fought symbolically over material things.',
            shortMeaning: 'Emotions over identity, rejection, and self-esteem.',
          },
          {
            word: 'Human Needs Theory',
            meaning:
              'Explains that instability and conflict grow when universal biological needs (food, water, shelter) and psychological needs (safety, identity, self-esteem, freedom, cultural recognition, distributive justice) are left unmet.',
            shortMeaning: 'Conflict stems from unmet biological and psychological needs.',
          },
          {
            word: 'Structural Dimension',
            meaning:
              'Rooted in unjust national laws, poverty, and exclusion requiring grassroots civic action; unfolds across underlying conditions, growing tensions, and a triggering incident.',
            shortMeaning: 'Unjust systems requiring structural and grassroots transformation.',
          },
        ],
      },
      {
        id: 'm3-stereotype',
        word: 'Stereotype (Blum, 2004)',
        meaning:
          'A negative opinion about a person or group based on incomplete knowledge—a false or misleading generalization held largely immune to counter-evidence.',
        shortMeaning: 'False group generalization based on incomplete knowledge.',
        subItems: [
          {
            word: 'Three Harms of Stereotyping',
            meaning:
              '(1) Not seeing group members as individuals; (2) Blindness to internal variety within the group; (3) Moral distancing.',
            shortMeaning: 'Erases individuality, hides variety, creates moral distance.',
          },
          {
            word: '8 Types (Emily Ramirez, 2017)',
            meaning: 'Religious, Political, Racial, Class, Country, Gender, Sex, and Physical stereotypes.',
            shortMeaning: 'Religious, Political, Racial, Class, Country, Gender, Sex, Physical.',
          },
          {
            word: 'Pettigrew’s Intergroup Contact (1997)',
            meaning:
              'Demonstrates that sustained, positive intergroup interaction generates counter-evidence that best dismantles rigid stereotypes.',
            shortMeaning: 'Sustained positive contact breaks stereotypes.',
          },
        ],
      },
      {
        id: 'm3-prejudice',
        word: 'Prejudice (Allport, 1958)',
        meaning:
          'A negative feeling or attitude toward a person or group lacking basis in experience or reason; spans eight recognized forms.',
        shortMeaning: 'Unfounded negative feeling or attitude toward a group.',
        subItems: [
          {
            word: '1. Racism',
            meaning: 'Belief that one’s own cultural or racial heritage is innately superior to others.',
            shortMeaning: 'Belief in one’s racial superiority.',
          },
          {
            word: '2. Sexism',
            meaning: 'System of attitudes, actions, and institutional structures subordinating women based on sex (McGinnis & Oehlberg, 1991).',
            shortMeaning: 'Subordinating women based on sex.',
          },
          {
            word: '3. Heterosexism',
            meaning: 'Negative attitudes directed toward lesbians and gay men.',
            shortMeaning: 'Bias against lesbians and gay men.',
          },
          {
            word: '4. Classism',
            meaning: 'Distancing from and perceiving the poor as "the other" (Lott, 1995).',
            shortMeaning: 'Treating the poor as "the other."',
          },
          {
            word: '5. Linguicism',
            meaning: 'Negative attitudes held by dominant language groups against non-dominant language speakers.',
            shortMeaning: 'Bias against non-dominant language speakers.',
          },
          {
            word: '6. Ageism',
            meaning: 'Negative attitudes or bias held against the young or the elderly.',
            shortMeaning: 'Bias against the young or elderly.',
          },
          {
            word: '7. "Looksism"',
            meaning:
              'Prejudice against people who do not match set standards of beauty—usually harming the overweight, undersized, and dark-skinned (Nario-Galace, 2003).',
            shortMeaning: 'Bias based on beauty standards.',
          },
          {
            word: '8. Religious Intolerance',
            meaning: 'Prejudice against followers of religions other than one’s own.',
            shortMeaning: 'Bias against other religions.',
          },
        ],
      },
      {
        id: 'm3-discrimination',
        word: 'Discrimination (Franzoi, 1986; Prescott, 2017)',
        meaning:
          'Negative actions or omissions—via avoidance, aversion, or violence—that convert prejudice into derogatory distinctions and unequal opportunity (spanning 18 common types).',
        shortMeaning: 'Harmful actions turning prejudice into unequal opportunity.',
        subItems: [
          {
            word: 'Xenophobia',
            meaning: 'Irrational fear, hostility, or hatred directed toward foreigners or people viewed as strange.',
            shortMeaning: 'Irrational fear or hatred of foreigners.',
          },
          {
            word: 'Machismo',
            meaning: 'Attitude and practice of exaggerated male dominance and superiority over women.',
            shortMeaning: 'Exaggerated male dominance over women.',
          },
          {
            word: 'Discrimination Act of 1991 & CEDAW',
            meaning:
              'Key statutory and international treaty protections (Convention on the Elimination of All Forms of Discrimination Against Women) countering unequal treatment.',
            shortMeaning: 'Key anti-discrimination laws protecting equality rights.',
          },
        ],
      },
      {
        id: 'm3-oppression',
        word: 'Oppression (Iris Marion Young)',
        meaning:
          'Exercise of tyranny by a ruling group through embedded unquestioned norms, habits, and institutional barriers that reduce others’ potential to be fully human.',
        shortMeaning: 'Systemic tyranny via embedded norms limiting human potential.',
        subItems: [
          {
            word: 'a. Exploitation',
            meaning: 'Using people’s labor to produce profit without compensating them fairly.',
            shortMeaning: 'Using people’s labor for unfair profit.',
          },
          {
            word: 'b. Marginalization',
            meaning: 'Confining a group to a lower social standing or outer edge of society, excluding them even from labor.',
            shortMeaning: 'Pushing groups to society’s outer edges.',
          },
          {
            word: 'c. Powerlessness',
            meaning:
              'Linked to Marx’s "haves" vs. "have-nots": dominated groups take orders, lack capacity development or decision power, and abstain from civic life.',
            shortMeaning: 'Lacking authority, voice, and decision power.',
          },
          {
            word: 'd. Cultural Imperialism',
            meaning:
              'Establishing the ruling class’s culture, language, and beliefs as the universal norm while demeaning minority cultures.',
            shortMeaning: 'Making dominant culture the universal norm.',
          },
          {
            word: 'e. Violence (Oppressive)',
            meaning:
              'Living under threat of random, unprovoked attacks, hate crimes, or sexual violence meant to damage or humiliate (heavily rooted in xenophobia).',
            shortMeaning: 'Living under threat of hate attacks or humiliation.',
          },
        ],
      },
      {
        id: 'm3-behavioral-triggers',
        word: 'Interpersonal Behavioral Triggers (8 Causes)',
        meaning: 'Eight everyday perceptual and behavioral triggers that spark community and interpersonal disputes.',
        shortMeaning: 'Eight daily behaviors that trigger disputes.',
        subItems: [
          {
            word: '1. Misunderstanding & miscommunication',
            meaning: 'Mistaking intentions or failing to transmit ideas clearly.',
            shortMeaning: 'Unclear messages or mistaken intent.',
          },
          {
            word: '2. Expectation–result gaps',
            meaning: 'Promised or expected outcomes failing to materialize.',
            shortMeaning: 'Unmet expectations or broken promises.',
          },
          {
            word: '3. Incompatible ideas, opinions & values',
            meaning: 'Clashes over competing beliefs, norms, and cultural practices.',
            shortMeaning: 'Clashing beliefs and cultural values.',
          },
          {
            word: '4. Scarce resources & desire for revenge',
            meaning: 'Competition over limited material goods or retaliation ("getting back" at another).',
            shortMeaning: 'Scarce resource competition or retaliation.',
          },
          {
            word: '5. Unmet recognition & unacceptable conduct',
            meaning:
              'Denied appreciation plus arrogance, coercion, intolerance, pride, meddling, lying, nagging, and defamation ("character assassination").',
            shortMeaning: 'Denied appreciation, arrogance, lying, nagging, or defamation.',
          },
        ],
      },
      {
        id: 'm3-nonviolence',
        word: 'Nonviolent Direct Action (Gene Sharp, 2005)',
        meaning:
          'Persuasive struggle using protest, noncooperation, and intervention without physical violence; Gene Sharp cataloged 198 methods.',
        shortMeaning: '198 peaceful methods using protest, noncooperation, and intervention.',
        subItems: [
          {
            word: '3 Method Categories',
            meaning:
              '(1) Nonviolent Protest & Persuasion (petitions, vigils, rallies); (2) Nonviolent Noncooperation (boycotts, strikes, civil disobedience); (3) Nonviolent Intervention (disruptive sit-ins/challenges).',
            shortMeaning: 'Protest & Persuasion · Noncooperation · Intervention.',
          },
          {
            word: '4 Mechanisms of Change',
            meaning:
              'Conversion (opponent adopts view) · Accommodation (pragmatic concession) · Nonviolent Coercion (power sources removed) · Disintegration (power structure collapses).',
            shortMeaning: 'Conversion · Accommodation · Nonviolent Coercion · Disintegration.',
          },
        ],
      },
      {
        id: 'm3-tolerance',
        word: 'Tolerance (UNESCO, 1995)',
        meaning:
          'Respect, acceptance, and appreciation of the rich diversity of world cultures and forms of human expression; the foundation of democracy and human rights.',
        shortMeaning: 'Respect and appreciation of cultural diversity; foundation of democracy.',
        subItems: [
          {
            word: 'Six Teaching Commitments',
            meaning:
              '(1) Examine biases; (2) Use inclusive, non-discriminating language; (3) Treat all fairly; (4) Celebrate diversity ("fruit salad" analogy); (5) Display diverse visuals; (6) Guide student reflection.',
            shortMeaning: 'Check bias, inclusive words, fair treatment, "fruit salad" diversity.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l5',
    moduleId: 3,
    lessonId: 'm3-l5',
    lessonNumber: 5,
    lessonTitle: 'ABC of Conflict',
    subtitle: 'Johan Galtung’s bidirectional Attitude–Behavior–Context triangle and 3 evaluation questions (pp. 128–129).',
    entries: [
      {
        id: 'm3-abc',
        word: 'ABC Conflict Triangle (Galtung)',
        meaning:
          'Analytical tool mapping three mutually reinforcing elements for each actor with bidirectional arrows, paired with 3 evaluation questions (Behavior Impact, Attitude Perception, Context Improvement).',
        shortMeaning: 'Maps Attitude, Behavior, and Context bidirectionally for each actor.',
        subItems: [
          {
            word: 'A — Attitude',
            meaning:
              'Internal perceptions, feelings, fears, historical grievances, negative stereotypes, or hatred (e.g., negative stereotypes, feeling "other" side is aggressive).',
            shortMeaning: 'Internal feelings, fears, and negative stereotypes.',
          },
          {
            word: 'B — Behavior',
            meaning:
              'Visible actions, tactics, riots, destruction, denial of rights, or constructive dialogue displayed by parties.',
            shortMeaning: 'Visible actions, riots, rights denial, or dialogue.',
          },
          {
            word: 'C — Context (Contradiction)',
            meaning:
              'Political, economic, legal, and environmental conditions creating incompatible interests (e.g., unemployment, scarce opportunities, unequal distribution).',
            shortMeaning: 'Unemployment, resource scarcity, and structural conditions.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l6',
    moduleId: 3,
    lessonId: 'm3-l6',
    lessonNumber: 6,
    lessonTitle: 'Conflict Tree Analysis',
    subtitle: 'Mapping Static Root Causes, Core Problem Trunk, Effects, and p. 130 ETHNIC ALIENATION tree diagram (pp. 130–131).',
    entries: [
      {
        id: 'm3-tree',
        word: 'Conflict Tree Analysis',
        meaning:
          'Participatory graphic sorting tool helping teams agree on the core issue, connect root causes to effects, and prioritize interventions.',
        shortMeaning: 'Sorting tool linking Root Causes, Core Problem, and Effects.',
        subItems: [
          {
            word: 'Roots (Static Root Causes)',
            meaning:
              'Structural / "static" root causes that shift slowly over the long term. Textbook sample (p. 130): Corrupt political leaders, Lack of Freedom & Equity, Current constituencies, Unequal development, and Unjust Law.',
            shortMeaning: 'Structural causes (p. 130: Corrupt leaders, Unjust Law, Unequal dev).',
          },
          {
            word: 'Trunk (Core Problem)',
            meaning:
              'Manifest core issue or central "topic" openly contested by conflicting parties. Textbook sample (p. 130): ETHNIC ALIENATION.',
            shortMeaning: 'Manifest core issue (p. 130 sample: ETHNIC ALIENATION).',
          },
          {
            word: 'Branches & Leaves (Dynamic Effects)',
            meaning:
              'Dynamic factors and visible effects addressed by agile short-term interventions ("quick money"). Textbook sample (p. 130): fear, unfair representation, looting, hatred and suspicion, killing.',
            shortMeaning: 'Dynamic effects (p. 130: fear, unfair representation, looting, killing).',
          },
          {
            word: 'Bird or Worm Symbol',
            meaning:
              'Visual marker placed on the tree by participants (Step 5) to show where their own conflict transformation efforts intervene.',
            shortMeaning: 'Marks where your own intervention targets the conflict.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l7',
    moduleId: 3,
    lessonId: 'm3-l7',
    lessonNumber: 7,
    lessonTitle: 'Navigating the Sea of Mindanao Conflict to Find Peace',
    subtitle: 'Mindanao Tri-People, economic paradox, and full historical timeline 1280 AD–2018 BOL (pp. 132–139).',
    entries: [
      {
        id: 'm3-mindanao-tri',
        word: 'Tri-People of Mindanao',
        meaning:
          'Mindanao’s three demographic groupings across 10.2 million hectares (~20 million inhabitants): 13 Islamized Moro groups, 18 indigenous Lumad groups, and 9+ migrant groups from Luzon and Visayas.',
        shortMeaning: '13 Moro, 18 Lumad, and 9+ migrant groups across Mindanao.',
        subItems: [
          {
            word: 'Mindanao Wealth vs. Poverty Paradox',
            meaning:
              'Produces 100% of PH pineapple/rubber/banana exports, 90% lumber, 63% nickel, and 48.3% gold—yet houses 13 of the 20 poorest Philippine provinces.',
            shortMeaning: 'Rich in exports and minerals, yet 13 of 20 poorest PH provinces.',
          },
        ],
      },
      {
        id: 'm3-mindanao-timeline',
        word: 'Mindanao Conflict & Peace Milestones (1280 AD – 2018)',
        meaning: 'Complete chronological laws, treaties, and turning points from early Islamization to BARMM (pp. 133–134).',
        shortMeaning: 'Treaties, land acts, wars, and accords from 1280 AD to BARMM.',
        subItems: [
          {
            word: '1280 AD & 1450 · Islamization & Sultanate of Sulu',
            meaning: '1280 AD arrival of Islam in Sulu, followed by establishment of the Sultanate of Sulu (1450), Maguindanao, and Buayan.',
            shortMeaning: '1280 AD Islam in Sulu; 1450 Sultanate of Sulu.',
          },
          {
            word: '1521–1898 · Spanish Colonial Period',
            meaning:
              '1619 divide-and-conquer policy pitting Christianized natives vs. Moro; 1636 Simuay Treaty (Maguindanao); 1645 Sulu–Spanish Treaty; 1876 Sulu fleet destruction; Dec 10, 1898 Treaty of Paris ceding PH to US.',
            shortMeaning: '1619 divide-and-rule, 1636 Simuay/1645 Treaties, 1898 Treaty of Paris.',
          },
          {
            word: '1898–1945 · American Regime',
            meaning:
              '1902 Philippine Bill & Public Land Act; 1903 Moro Province; 1907 Agusan Province; 1913 Act No. 2254 creating Agricultural Colonies; Public School System.',
            shortMeaning: '1902 Phil. Bill/Land Act, 1903 Moro Prov., 1907 Agusan, 1913 Act 2254.',
          },
          {
            word: '1946–1971 · Philippine Republic',
            meaning: 'Accelerated resettlement, widespread land grabbing, political subdivision, and settler political control.',
            shortMeaning: 'Resettlement, land grabbing, settler political control.',
          },
          {
            word: '1972–1975 · Martial Law & Moro–Filipino War',
            meaning: 'Wao and Jabidah massacres, MNC expansion, and founding of the Moro National Liberation Front (MNLF).',
            shortMeaning: 'Jabidah/Wao massacres, MNLF founded, Moro–Filipino War.',
          },
          {
            word: 'Dec 23, 1976 · Tripoli Agreement',
            meaning: 'Marcos–MNLF accord outlining autonomy in 13 provinces and 9 cities of Southern Philippines.',
            shortMeaning: 'Marcos–MNLF accord for 13 provinces and 9 cities.',
          },
          {
            word: '1977 · Divided Autonomy (PD 1618) & MILF Split',
            meaning: 'Proclamation 1628 & PD 1618 split 10 referendum provinces into separate Regions IX and XII; MNLF splintered to form MILF.',
            shortMeaning: 'Split 10 provinces into Regions IX & XII; MILF broke away.',
          },
          {
            word: '1989 & 1992 · RA 6734 (ARMM) & NUC',
            meaning:
              '1989 RA 6734 (Cory Aquino) ratified in 4 provinces (Lanao del Sur, Maguindanao, Sulu, Tawi-Tawi); 1992 National Unification Commission (NUC) nationwide consultations.',
            shortMeaning: '1989 RA 6734 (4-province ARMM); 1992 NUC peace consultations.',
          },
          {
            word: '1996–1997 · Jakarta Accord, Final Peace Agreement & SPCPD',
            meaning:
              '1996 Jakarta Agreement and Sept 2 Final Peace Agreement (Ramos–MNLF); 1997 Creation of Southern Philippines Council for Peace and Development (SPCPD).',
            shortMeaning: '1996 Jakarta/Final Peace Agreement; 1997 SPCPD created.',
          },
          {
            word: '2000 & 2008 · All-Out War & MOA-AD',
            meaning: 'Estrada declared All-Out War (2000); Arroyo’s 2008 Memorandum of Agreement on Ancestral Domain (MOA-AD) halted by Supreme Court TRO.',
            shortMeaning: 'Estrada All-Out War (2000); MOA-AD halted by SC TRO (2008).',
          },
          {
            word: '2014 · Comprehensive Agreement on the Bangsamoro (CAB)',
            meaning: 'Final political and normalization accord signed under Benigno Aquino III between GPH and MILF.',
            shortMeaning: 'Aquino III–MILF final peace agreement.',
          },
          {
            word: '2018 · RA 11054 (BOL / BARMM) & Duterte 6-Point Agenda',
            meaning:
              'Bangsamoro Organic Law (formerly BBL) abolished ARMM to establish BARMM, alongside Duterte’s 6-Point Peace Agenda (CAB, MNLF, CPP/NPA/NDF, CPLA/RPA, catch-up dev, culture of peace).',
            shortMeaning: 'Bangsamoro Organic Law establishing BARMM + 6-Point Agenda.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l8',
    moduleId: 3,
    lessonId: 'm3-l8',
    lessonNumber: 8,
    lessonTitle: 'Dimensions of Violence',
    subtitle: 'WHO/Marx definitions, Galtung’s Direct–Structural–Cultural triangle, Negative vs. Positive Peace, and Toh Swee-Hin matrix (pp. 140–145).',
    entries: [
      {
        id: 'm3-violence-defs',
        word: 'Violence (WHO, Marx & Minimum Peace)',
        meaning:
          'Coexisting physical, structural, and systemic harms that block human self-realization.',
        shortMeaning: 'Physical, psychological, or structural harm blocking human potential.',
        subItems: [
          {
            word: 'WHO Definition',
            meaning:
              'Intentional use of physical force or power, threatened or actual, resulting in or likely to cause injury, death, psychological harm, mal-development, or deprivation.',
            shortMeaning: 'Intentional force/power causing injury, harm, or deprivation.',
          },
          {
            word: 'Karl Marx on Violence',
            meaning:
              'Showed violence is not merely physical blows—it resides inside social conditions and institutions as a structural principle.',
            shortMeaning: 'Violence embedded inside social institutions and conditions.',
          },
          {
            word: 'War & Minimum Peace',
            meaning: 'In minimal definitions, "war" is organized military aggression and "peace" is merely the absence of war.',
            shortMeaning: 'War = organized aggression; minimum peace = absence of war.',
          },
        ],
      },
      {
        id: 'm3-galtung-triangle',
        word: 'Galtung’s Violence Triangle',
        meaning:
          'Three interdependent forms of violence—Direct, Structural, and Cultural—where harm can enter at any corner and spread.',
        shortMeaning: 'Direct, Structural, and Cultural violence reinforcing each other.',
        subItems: [
          {
            word: '1. Direct / Personal Violence',
            meaning: 'Visible aggressive behavior where a clear subject (offender) inflicts physical or psychological harm on an object (victim).',
            shortMeaning: 'Visible harm with a clear offender and victim.',
          },
          {
            word: '2. Indirect / Structural Violence',
            meaning:
              'Impersonal, avoidable restriction of basic human needs embedded in unjust social, political, or economic structures; synonymous with social injustice.',
            shortMeaning: 'Avoidable unmet needs built into unjust structures (social injustice).',
          },
          {
            word: '3. Cultural Violence',
            meaning:
              'Aspects of culture (religion, ideology, law, flags, hymns, language, media) used to justify or legitimize direct/structural violence. Crucial rule: there are NO "violent cultures."',
            shortMeaning: 'Cultural norms/symbols justifying violence (no "violent cultures").',
          },
        ],
      },
      {
        id: 'm3-toh-matrix',
        word: 'Toh Swee-Hin Violence Matrix (4×4)',
        meaning:
          'Adapted by Navarro-Castro & Galace (2010), classifies four violence types across Personal, Interpersonal/Community, National, and Global levels.',
        shortMeaning: '4 forms of violence mapped across Personal to Global levels.',
        subItems: [
          {
            word: 'Direct / Physical',
            meaning: 'Suicide/drug abuse (personal), domestic violence (local), human rights abuses/civil war (national), conventional/nuclear war (global).',
            shortMeaning: 'Self-harm, abuse, rights violations, conventional/nuclear war.',
          },
          {
            word: 'Structural (Economic/Political)',
            meaning: 'Powerlessness, local inequalities/poverty/hunger, national and global economic injustice.',
            shortMeaning: 'Powerlessness, poverty, hunger, economic injustice.',
          },
          {
            word: 'Socio-Cultural / Psychological',
            meaning: 'Alienation/anxiety, prejudice, enemy images, cultural domination, racism, sexism, religious intolerance.',
            shortMeaning: 'Alienation, prejudice, enemy images, racism, sexism.',
          },
          {
            word: 'Ecological Violence',
            meaning: 'Violence against nature and survival via overconsumption, pollution, chemical/biological warfare, and nuclear radiation.',
            shortMeaning: 'Overconsumption, pollution, chemical/nuclear harm.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-l9',
    moduleId: 3,
    lessonId: 'm3-l9',
    lessonNumber: 9,
    lessonTitle: 'Violent Extremism & Radicalization',
    subtitle: 'UNSC Res. 1566 terrorism criteria, push/pull/contextual factors, 6 drivers, and 8 indoctrination signs (pp. 146–149).',
    entries: [
      {
        id: 'm3-extremism-terms',
        word: 'Extremism, Violent Extremism, Terrorism & Radicalization',
        meaning: 'Core distinctions used in preventing violent extremism (PVE) and legal framing.',
        shortMeaning: 'Key security distinctions from radical belief to terrorism.',
        subItems: [
          {
            word: 'Extremism',
            meaning: 'Belief in and support for ideas far outside mainstream norms; subjective and lawful if nonviolent.',
            shortMeaning: 'Holding ideas far outside mainstream norms (lawful if nonviolent).',
          },
          {
            word: 'Violent Extremism',
            meaning:
              'Beliefs and actions of people who support or use ideologically, religiously, or politically motivated violence while refusing differing views.',
            shortMeaning: 'Using or supporting ideologically motivated violence.',
          },
          {
            word: 'Terrorism (UNSC Res. 1566, 2004)',
            meaning:
              'Violent extremism deliberately creating and exploiting fear/terror; defined cumulatively by: (1) Intent (harm/hostages), (2) Purpose (terrorize public/coerce government), (3) Specific Conduct (treaty offences).',
            shortMeaning: 'Exploiting terror; requires Intent + Purpose + Treaty Offences.',
          },
          {
            word: 'Radicalization (Leading to Violence)',
            meaning:
              'Process of adopting extreme views to the point of legitimizing violence (narrowed to protect lawful political dissent).',
            shortMeaning: 'Process of adopting extreme views that legitimize violence.',
          },
        ],
      },
      {
        id: 'm3-radical-drivers',
        word: 'Factors & Six Drivers of Radicalization',
        meaning: 'Converging pressures explaining why individuals join violent extremist groups.',
        shortMeaning: 'Three factor types and six drivers pushing radicalization.',
        subItems: [
          {
            word: 'Push Factors',
            meaning: 'Grievances driving individuals away from society (marginalization, discrimination, denied liberties, poor education).',
            shortMeaning: 'Grievances pushing people out (marginalization, denied rights).',
          },
          {
            word: 'Pull Factors',
            meaning: 'Rewards attracting recruits into extremist groups (income, services, adventure, belonging, purpose).',
            shortMeaning: 'Rewards drawing recruits in (money, belonging, status).',
          },
          {
            word: 'Contextual Factors',
            meaning: 'Background conditions enabling extremism (fragile states, weak rule of law, corruption, rampant crime).',
            shortMeaning: 'Fragile states, weak rule of law, and corruption.',
          },
          {
            word: '6 Converging Drivers',
            meaning: 'Ideological, Socio-economic, Political, Personal, Global/Geopolitical, and Technological (online propaganda/encrypted recruitment).',
            shortMeaning: 'Ideological, Socio-economic, Political, Personal, Geopolitical, Tech.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 4 (5 LESSONS)
  // =========================================================================
  {
    id: 'qs-m4-l1',
    moduleId: 4,
    lessonId: 'm4-l1',
    lessonNumber: 1,
    lessonTitle: 'Responses to Conflict (Thomas-Kilmann & Castro-Galace)',
    subtitle: 'Castro-Galace Issues vs. Relationships axes (Figure 2) and Thomas–Kilmann 5 conflict modes (pp. 151–155).',
    entries: [
      {
        id: 'm4-movement',
        word: 'Conflict Style Movements (Castro & Galace, 2010 — Figure 2)',
        meaning:
          'Plots five conflict responses along Vertical (Importance of issues, concern for goals) vs. Horizontal (Importance of and concern for relationships) axes as movements away (Avoidance), toward (Accommodation/Collaboration), or against (Competition).',
        shortMeaning: 'Goals axis vs. Relationships axis: Away (Avoid), Toward (Accommodate/Collaborate), Against (Compete).',
      },
      {
        id: 'm4-tki',
        word: 'Thomas–Kilmann 5 Conflict Modes (1974)',
        meaning: 'Five conflict-handling responses plotted along Assertiveness (own concerns) and Cooperativeness (other’s concerns).',
        shortMeaning: 'Five modes plotted on Assertiveness vs. Cooperativeness.',
        subItems: [
          {
            word: '1. Avoidance ("Do nothing")',
            meaning: 'Unassertive, uncooperative; withdraws or denies conflict. Useful for cooling down or trivial/dangerous issues; Lose–Lose if prolonged.',
            shortMeaning: 'Low assertive, low cooperative; withdraws or delays.',
          },
          {
            word: '2. Accommodation ("I lose, you win")',
            meaning: 'Unassertive, highly cooperative; yields own concern to preserve harmony, admit error, or build goodwill.',
            shortMeaning: 'Low assertive, high cooperative; yields to keep harmony.',
          },
          {
            word: '3. Compromise ("Both win & lose some")',
            meaning: 'Moderately assertive and cooperative; finds quick, mutually acceptable middle ground under equal power or time limits.',
            shortMeaning: 'Moderate on both; quick 50/50 middle ground.',
          },
          {
            word: '4. Competition / Domination ("I win, you lose")',
            meaning: 'Very assertive, uncooperative; power-oriented mode suited for emergencies, unpopular rules, or self-protection.',
            shortMeaning: 'High assertive, low cooperative; power-based win/lose.',
          },
          {
            word: '5. Collaboration / Cooperation ("I win, you win")',
            meaning: 'Very assertive, very cooperative; integrative joint problem-solving satisfying both parties’ core goals and relationships.',
            shortMeaning: 'High assertive, high cooperative; integrative win-win.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l2',
    moduleId: 4,
    lessonId: 'm4-l2',
    lessonNumber: 2,
    lessonTitle: 'Effective Communication & Dialogue',
    subtitle: 'Communication elements & cycle diagram, Schilling’s 6 rules, Debate vs. Dialogue (p. 158), and 3 Steps to Dialogue (pp. 156–159).',
    entries: [
      {
        id: 'm4-communication',
        word: 'Communication (Latin: communicare)',
        meaning:
          'Literally "sharing"—conveying knowledge, feelings, values, and ideas across words, media, contexts, and cultures (McCormack, 2014). The p. 156 cycle links Sender & Receiver ↔ Message (Medium) via Listen, Understand, Feedback, Ask, and Respond.',
        shortMeaning: '"Sharing" messages; p. 156 cycle links Sender & Receiver via Listen–Understand–Feedback–Ask–Respond.',
        subItems: [
          {
            word: '9 Elements of Communication',
            meaning: '(1) Speaker, (2) Message, (3) Encoding, (4) Channel/Medium, (5) Decoding, (6) Receiver, (7) Feedback, (8) Context, (9) Barrier.',
            shortMeaning: 'Speaker, Message, Encoding, Channel, Decoding, Receiver, Feedback, Context, Barrier.',
          },
          {
            word: '"I" Messages',
            meaning: 'First-person singular statements owning feelings, wishes, and needs authentically without blaming or generalizing about the listener.',
            shortMeaning: 'First-person statements owning feelings without blame.',
          },
          {
            word: 'Schilling’s 6 Communication Rules (2012)',
            meaning:
              '(1) Be explicit & clear; (2) Be concrete; (3) Convey "I" messages; (4) Show genuine respect; (5) Set context & proper timing; (6) State wishes rather than coercive demands.',
            shortMeaning: 'Clear, Concrete, "I" messages, Respect, Right Timing, Wishes over demands.',
          },
        ],
      },
      {
        id: 'm4-dialogue',
        word: 'Dialogue (Features, Debate Contrast & 3 Steps — p. 158)',
        meaning:
          'Genuine conversation aimed at mutual understanding, trust-building, and seeing the whole system rather than scoring debate points.',
        shortMeaning: 'Collaborative, empathetic exchange seeking common ground—not winning a debate.',
        subItems: [
          {
            word: '3 Features of a Dialogue (p. 158)',
            meaning: '(1) Equality and absence of coercive influences; (2) Listen with empathy; (3) Bringing assumptions into the open.',
            shortMeaning: 'Equality/no coercion · Listen with empathy · Open assumptions.',
          },
          {
            word: 'Debate vs. Dialogue Key Contrast (p. 158)',
            meaning:
              'Debate is combative, assumes one right answer, listens to find flaws/defend assumptions, and seeks a vote/ratification; Dialogue is collaborative, explores common ground, listens to understand, reveals assumptions, and discovers options without forcing closure.',
            shortMeaning: 'Debate = combative/win/vote; Dialogue = collaborative/understand/discover options.',
          },
          {
            word: '3 Steps to Dialogue Infographic (p. 158)',
            meaning:
              '1. Know Where You Stand (Vision, Goals/Purpose, Values, Analyze situation) → 2. Meet the Other (Dialogue, Data gathering, Explore interests, Breaking stereotypes, Joint action) → 3. See What We Can Do Together (Generate/explore options, Problem-solving, Joint action).',
            shortMeaning: '1. Know Where You Stand → 2. Meet the Other → 3. See What We Can Do Together.',
          },
          {
            word: '7-Step Process of Dialogue in Peacebuilding (p. 158)',
            meaning:
              '(1) Provide a safe place; (2) Agree to the objective of dialogue; (3) Build capacity to communicate; (4) Focus on relationship alongside issues; (5) Commit authentically to your disposition; (6) Stay prepared to change; (7) Maintain no hidden agenda.',
            shortMeaning: 'Safe place, agreed objective, build capacity, focus on relationship, commit, openness to change, no hidden agenda.',
          },
          {
            word: '4 Causes of Dialogue Failure',
            meaning: 'Lack of right disposition, not the right time, not the right partner, lack of preparation.',
            shortMeaning: 'Wrong disposition, wrong time, wrong partner, unprepared.',
          },
          {
            word: '4 Core Dispositions & 4 Essential Qualities',
            meaning:
              'Dispositions: Openness, Respect, Wonder & Understanding, Humility & Love. Qualities: Silence (to listen well), Position (knowing where you stand), Tension (to seek truth), Patience (for the long wait).',
            shortMeaning: 'Openness/Respect/Wonder/Humility + Silence, Position, Tension, Patience.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l3',
    moduleId: 4,
    lessonId: 'm4-l3',
    lessonNumber: 3,
    lessonTitle: 'Active Listening Skills',
    subtitle: 'Six listening faculties, four traits, seven practical listening skills, and four cautions (pp. 160–162).',
    entries: [
      {
        id: 'm4-listening',
        word: 'Active Listening',
        meaning:
          'Whole-body empathetic listening to message content, feelings, and nonverbal cues without judging, then reflecting back for verification; the single most vital skill in mediation and dialogue.',
        shortMeaning: 'Empathetic whole-body listening plus reflecting back to verify.',
        subItems: [
          {
            word: '6 Listening Faculties',
            meaning: 'Ears, Eyes, Mind, Heart, Touch, and Imagination.',
            shortMeaning: 'Ears, Eyes, Mind, Heart, Touch, Imagination.',
          },
          {
            word: '4 Traits of an Active Listener',
            meaning:
              '(1) Focuses on understanding speaker; (2) Gives undivided time & space; (3) Uses intentional techniques; (4) Stays aware of own inner triggered reactions.',
            shortMeaning: 'Understands speaker, gives full space, stays intentional, tracks own feelings.',
          },
          {
            word: '7 Practical Listening Skills',
            meaning:
              '(1) Listen to message content precisely; (2) Listen to speaker’s feelings via delivery; (3) Respond showing feelings are understood; (4) Watch verbal & nonverbal cues; (5) Spot mixed/contradicting messages; (6) Reflect back & summarize; (7) Invite speaker feedback for clarification.',
            shortMeaning: 'Hear words & feelings, read cues, spot mixed messages, reflect back & verify.',
          },
          {
            word: '4 Practical Cautions',
            meaning:
              '(1) Overuse can feel mechanical/irritating; (2) Cross-cultural cues differ; (3) Verbal & nonverbal cues occur constantly; (4) Do NOT fear silence—allow reflection.',
            shortMeaning: 'Avoid robotic overuse, respect cultural cues, never fear silence.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-l4',
    moduleId: 4,
    lessonId: 'm4-l4',
    lessonNumber: 4,
    lessonTitle: 'Conventional Methods of Resolving Conflict',
    subtitle: 'Principled negotiation, distributive vs. integrative bargaining, mediation roadmap + conflict mapping, and Med-Arb (pp. 163–166).',
    entries: [
      {
        id: 'm4-negotiation',
        word: 'Principled Negotiation (Fisher & Ury, 1983)',
        meaning: 'Cooperative procedure encouraging disputants to meet their underlying needs without damaging their relationship.',
        shortMeaning: 'Meeting own needs without harming the relationship.',
        subItems: [
          {
            word: 'Distributive Negotiation',
            meaning: 'Dividing fixed, limited resources ("slicing a pie") where one side’s larger share leaves less for the other.',
            shortMeaning: 'Dividing fixed resources ("slicing a pie").',
          },
          {
            word: 'Integrative Negotiation',
            meaning: 'Exploring creative options beyond limited disputed resources ("expanding the pie") for mutual gain.',
            shortMeaning: 'Expanding options for mutual gain ("expanding the pie").',
          },
        ],
      },
      {
        id: 'm4-mediation',
        word: 'Mediation',
        meaning:
          'Voluntary, confidential conflict resolution where a neutral third party facilitates communication and agreement WITHOUT holding decision-making power.',
        shortMeaning: 'Voluntary, confidential talk led by a neutral with NO decision power.',
        subItems: [
          {
            word: '7 Merits of Mediation',
            meaning:
              '(1) Economical cost; (2) Rapid settlements; (3) Mutually satisfactory outcomes; (4) High compliance; (5) Customized agreements; (6) Greater control/predictability; (7) Personal empowerment.',
            shortMeaning: 'Low cost, fast, mutual gain, high compliance, custom, predictable, empowering.',
          },
          {
            word: 'Mediation Road Map (7 Table Steps)',
            meaning:
              '(1) Mediator’s Opening Remarks → (2) Parties Share Perspectives → (3) Mediator’s Summary of Issues → (4) Problem Solving → (5) Reaching Closure → (6) Writing & Signing Agreement → (7) Healing & Reconciliation.',
            shortMeaning: 'Opening → Perspectives → Summary → Problem Solving → Closure → Signing → Healing.',
          },
          {
            word: 'Conflict Mapping, Pre-Mediation & Post-Mediation (p. 164)',
            meaning:
              'Top cycle node Conflict Mapping guides Pre-Mediation (Conciliation) into the 7-step Mediation Road Map, followed by Post-Mediation (Monitoring & Evaluation).',
            shortMeaning: 'Conflict Mapping → Pre-Mediation (Conciliation) → Road Map → Post-Mediation (M&E).',
          },
        ],
      },
      {
        id: 'm4-medarb',
        word: 'Med-Arb (Mediation–Arbitration)',
        meaning:
          'Hybrid ADR process where disputing parties agree beforehand to attempt mediation first, while authorizing the third party to issue a binding decision if mediation fails.',
        shortMeaning: 'Mediation first; neutral makes a binding decision if talks fail.',
      },
    ],
  },
  {
    id: 'qs-m4-l5',
    moduleId: 4,
    lessonId: 'm4-l5',
    lessonNumber: 5,
    lessonTitle: 'Traditional Mindanao Conflict Resolution (Salsilah, Kandori & Hiyas)',
    subtitle: 'Taritib, Ijmah, Ulama, Panorogonan, Salsilah kinship terms, complete steps a–h, Kandori, and Hiyas (pp. 167–169).',
    entries: [
      {
        id: 'm4-mindanao-adr',
        word: 'Mindanao Customary ADR (Taritib, Ijmah & Salsilah)',
        meaning:
          'Community-rooted clan conflict settlement guided by customary rules (Taritib) and collective consensus (Ijmah) led by Ulama or Panorogonan across full steps a–h.',
        shortMeaning: 'Clan settlement via Taritib, Ijmah, Ulama/Panorogonan, Salsilah, Kandori, and Hiyas.',
        subItems: [
          {
            word: 'Taritib & Ijmah (Customary Law)',
            meaning:
              'Taritib (Arabic: "Order" or rulings) and Ijmah (Arabic: "Custom" or tradition, collective consensus) form the Traditional/Customary Law of the people.',
            shortMeaning: 'Taritib = Order/rulings; Ijmah = Custom/consensus.',
          },
          {
            word: 'Ulama & Panorogonan',
            meaning:
              'Respected mediators appointed in Step b: Ulama (Islamic religious scholar) or Panorogonan (group of traditional leaders—Sultan, Datu, or Bai-a labi).',
            shortMeaning: 'Ulama (religious scholars) & Panorogonan (Sultan, Datu, Bai-a labi).',
          },
          {
            word: 'Rido & Maratabat',
            meaning:
              'Rido is protracted retaliatory clan feuding over land, politics, killings, or wounded honor; Maratabat is deeply held Maranao honor/pride whose restoration sustains peace.',
            shortMeaning: 'Rido = retaliatory clan feud; Maratabat = Maranao honor/pride.',
          },
          {
            word: 'Salsilah (Tarsila) & Kinship Vocabulary',
            meaning:
              'Genealogical tracing highlighting Katotonganaya (relatives by affinity/marriage or consanguinity/blood), Kapakatotompoktompok (relationship ties), and Bangsa (nationhood).',
            shortMeaning: 'Lineage tracing linking Katotonganaya, Kapakatotompoktompok, and Bangsa.',
          },
          {
            word: 'Full Settlement Sequence (Steps a–h, pp. 167–168)',
            meaning:
              'a. Conflict Mapping → b. Identification/appointment of Mediator (close relative, Ulama, or Panorogonan) → c. Determination of process → d. Counseling → e. Agreement points → f. Schedule of settlement → g. Kandori → h. Healing/Transformation (Hiyas & intermarriage).',
            shortMeaning: 'a. Map → b. Appoint Mediator → c. Process → d. Counsel → e. Agree → f. Schedule → g. Kandori → h. Hiyas.',
          },
          {
            word: 'Kandori (Step g) & Hiyas (Step h)',
            meaning:
              'Kandori is the grand public thanksgiving feast witnessed by LGU leaders, Philippine Army/military, elders, and both clans; Hiyas (blood money) and arranged intermarriage heal fatal Rido cases.',
            shortMeaning: 'Kandori = public peace feast; Hiyas = blood money & intermarriage.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // MODULE 5 (3 LESSONS)
  // =========================================================================
  {
    id: 'qs-m5-l1',
    moduleId: 5,
    lessonId: 'm5-l1',
    lessonNumber: 1,
    lessonTitle: 'Conflict Transformation as a Concept',
    subtitle: 'Lederach’s journey metaphor & process-structure, 6 principles, and Hugh Miall’s Figure 1 & 5 transformers (pp. 176–181).',
    entries: [
      {
        id: 'm5-ct',
        word: 'Conflict Transformation (Lederach, 2003)',
        meaning:
          'Envisioning and responding to the ebb and flow of social conflict as life-giving opportunities to create constructive change processes that reduce violence, increase justice, and mend relationships.',
        shortMeaning: 'Turning conflict into constructive change reducing violence and increasing justice.',
        subItems: [
          {
            word: 'Resolution vs. Transformation',
            meaning:
              'Resolution aims to contain conflict, end discomfort quickly, and restore status quo around the immediate episode; Transformation heals wounds, shifts perceptions, builds "right relationships," and fosters interdependence.',
            shortMeaning: 'Resolution fixes the episode fast; Transformation heals and reforms relationships.',
          },
          {
            word: 'Head (Conceptual View)',
            meaning: 'How we think about and frame conflict—envisioning creative potential rather than mere destructive threat.',
            shortMeaning: 'Viewing conflict positively as creative potential.',
          },
          {
            word: 'Heart (Relational Core)',
            meaning: 'Relationships (the invisible sea) and surface crises (individual waves); conflict as life-giving motor of change.',
            shortMeaning: 'Relationships ("sea") beneath surface crises ("waves").',
          },
          {
            word: 'Hands (Practice)',
            meaning: 'Designing constructive change processes and creative dialogue platforms ("constructive" as both verb and adjective).',
            shortMeaning: 'Building constructive dialogue and change platforms.',
          },
          {
            word: 'Legs & Feet (Action)',
            meaning: 'Grounded action reducing violence and increasing justice in both direct interactions and social structures.',
            shortMeaning: 'Reducing violence and advancing justice in daily life and systems.',
          },
          {
            word: 'Process-Structure',
            meaning:
              'New Sciences term viewing peace not as a static end-state, but as a continuously adaptive, purposeful quality of relationships.',
            shortMeaning: 'Peace as an adaptive, purposeful relational quality—not static.',
          },
        ],
      },
      {
        id: 'm5-principles',
        word: 'Six Principles of Conflict Transformation (CPCS)',
        meaning: 'Foundational rules guiding authentic long-term peace transformation.',
        shortMeaning: 'Six guiding rules for deep nonviolent transformation.',
        subItems: [
          {
            word: '1. Integral to evolution',
            meaning: 'Conflict is a natural part of societal development, not an isolated anomaly.',
            shortMeaning: 'Conflict is natural to human growth.',
          },
          {
            word: '2. Strictly nonviolent',
            meaning: 'Transformation rejects violent means completely.',
            shortMeaning: 'Always strictly nonviolent.',
          },
          {
            word: '3. Suited for intractable conflict',
            meaning: 'Designed for deep-rooted, protracted disputes that quick fixes fail to solve.',
            shortMeaning: 'Best for deep-rooted, protracted disputes.',
          },
          {
            word: '4. Long-term & multi-level',
            meaning: 'Gradual, complex change across personal, relational, structural, and cultural levels.',
            shortMeaning: 'Gradual change across personal to cultural levels.',
          },
          {
            word: '5. Consensus-driven',
            meaning: 'Helps actors see violence fails their interests and build shared agreement on change.',
            shortMeaning: 'Builds shared consensus against violence.',
          },
          {
            word: '6. No rigid blueprints',
            meaning: 'Avoids one-size-fits-all templates; adapts respectfully to local context.',
            shortMeaning: 'Adapts locally without one-size-fits-all templates.',
          },
        ],
      },
      {
        id: 'm5-miall',
        word: 'Hugh Miall’s Expanded Triangle, Figure 1 & 5 Transformers (2004)',
        meaning:
          'Expands Galtung’s ABC triangle (Contradiction → Context, Attitude → Memory, Behavior → Relation) inside concentric global/regional/state-society rings, pushed by Track I–III Transformers and Triggers (p. 179).',
        shortMeaning: 'Expands ABC into Context, Memory, Relation + Figure 1 Tracks/Triggers + 5 transformers.',
        subItems: [
          {
            word: 'Figure 1 Systems, Transformers & Triggers (p. 179)',
            meaning:
              'Nested rings (Global → Regional → State/Society → Context: development, governance, institutions, culture, communities) holding inner C/A/B, memories, and relationships; acted on by Transformers (Track I, Track II, Track III initiatives) vs. Triggers (arms sales, diasporas, overspill of regional conflicts).',
            shortMeaning: 'Nested levels with Track I–III transformers vs. triggers (arms sales, diasporas, regional overspill).',
          },
          {
            word: '1. Context Transformations (Global/Regional · Long-term)',
            meaning: 'Change in the international or regional environment; shifts in geopolitical/economic context.',
            shortMeaning: 'Global or regional environment shifts.',
          },
          {
            word: '2. Structure Transformations (State/Society · Long-term)',
            meaning: 'Change from asymmetric to symmetric relations; change in power structures; transforming "markets of violence."',
            shortMeaning: 'Asymmetric to symmetric power; ending "markets of violence."',
          },
          {
            word: '3. Actor Transformations (Party/Elites · Rapid)',
            meaning: 'Changes of leadership, goals, intra-party dynamics, constituencies, or changing actors.',
            shortMeaning: 'Changes in leadership, goals, constituencies, or actors.',
          },
          {
            word: '4. Issue Transformations (Party/Elites · Rapid)',
            meaning: 'Transcending or reframing contested issues, constructive compromise, or de-linking/re-linking issues.',
            shortMeaning: 'Reframing, compromising, or de-linking issues.',
          },
          {
            word: '5. Personal / Elite Transformations (Individual · Rapid)',
            meaning: 'Changes of perspective, changes of heart, changes of will, and gestures of conciliation.',
            shortMeaning: 'Individual change of heart, will, and conciliation.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m5-l2',
    moduleId: 5,
    lessonId: 'm5-l2',
    lessonNumber: 2,
    lessonTitle: 'Healing and Reconciliation',
    subtitle: 'Physical vs. Spiritual Healing and the 20-item checklist across Four Healing Strategies (pp. 182–184).',
    entries: [
      {
        id: 'm5-healing',
        word: 'Healing & Reconciliation',
        meaning:
          'Deliberate recovery from trauma and bitterness via empathy, reflection, and meditation across two healing tracks and four strategies (20 practices).',
        shortMeaning: 'Recovering mind and body from trauma across 2 tracks and 4 strategies.',
        subItems: [
          {
            word: 'Physical Healing',
            meaning: 'Restoring the body from exhaustion, trauma tension, and harm via rest, medical care, healthy habits, and meditation.',
            shortMeaning: 'Body recovery via rest, care, and calming meditation.',
          },
          {
            word: 'Spiritual Healing',
            meaning: 'Renewing the mind and spirit from grief and bitterness via empathy, prayer, releasing resentment, and moral purpose.',
            shortMeaning: 'Mind and spirit renewal via prayer, empathy, and forgiveness.',
          },
          {
            word: '1. Mind Yourself',
            meaning: '(a) Quiet time, (b) reflect, (c) learn from mistakes, (d) stay positive-beautiful-healthy-joyful, (e) know your needs.',
            shortMeaning: 'Quiet reflection, learning, positivity, self-care.',
          },
          {
            word: '2. Mind Others',
            meaning: '(a) Sympathize, (b) talk to an encouraging confidant, (c) consult an expert, (d) value support groups/family, (e) read uplifting books, (f) watch joyful films.',
            shortMeaning: 'Empathy, trusted friends, experts, support groups.',
          },
          {
            word: '3. Talk to God',
            meaning: '(a) Constant prayer, (b) ask mercy, forgiveness, and guidance, (c) thank Him.',
            shortMeaning: 'Prayer, asking mercy/guidance, and gratitude.',
          },
          {
            word: '4. Move On',
            meaning: '(a) Undo relationship-destroying habits, (b) value life’s vulnerability, (c) inspire others, (d) widen your perspective.',
            shortMeaning: 'Drop harmful habits, value life, inspire others.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m5-l3',
    moduleId: 5,
    lessonId: 'm5-l3',
    lessonNumber: 3,
    lessonTitle: 'Humility and Closure',
    subtitle: 'Four expressions of Humility, Closure, and MSU’s peace mission conclusion in MINSUPALA (pp. 185–187).',
    entries: [
      {
        id: 'm5-humility',
        word: 'Humility',
        meaning:
          'Moral virtue that neutralizes pride and arrogance, accepts mistakes, and takes responsibility to amend them—expressed in four steps leading to Closure.',
        shortMeaning: 'Neutralizes pride; accepts mistakes and takes responsibility.',
        subItems: [
          {
            word: '1. Recognize hurt',
            meaning: 'Acknowledge the pain or brokenness caused.',
            shortMeaning: 'Acknowledge the pain caused.',
          },
          {
            word: '2. Admit fault',
            meaning: 'Own one’s wrongdoing honestly without excuses.',
            shortMeaning: 'Own your mistake honestly.',
          },
          {
            word: '3. Say "I am sorry" & "I regret"',
            meaning: 'Communicate sincere remorse openly.',
            shortMeaning: 'Express sincere apology and regret.',
          },
          {
            word: '4. Ask & grant forgiveness',
            meaning: 'Seek forgiveness and release resentment to reunite and restore.',
            shortMeaning: 'Ask for and grant forgiveness.',
          },
        ],
      },
      {
        id: 'm5-closure',
        word: 'Closure & MSU MINSUPALA Peace Mission (pp. 185–187)',
        meaning:
          'Literally "the end" of conflict—signifying readiness to begin a more meaningful relationship and celebration of a brand new, better self; culminates in MSU’s peace mission in MINSUPALA so children can sing, dance, laugh, and enjoy together.',
        shortMeaning: '"The end" of conflict; brand new self and MSU’s MINSUPALA peace vision.',
      },
    ],
  },
];
