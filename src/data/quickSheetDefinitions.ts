export interface QuickDefinitionSubItem {
  word: string;
  meaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickDefinitionEntry {
  id: string;
  word: string;
  meaning: string;
  subItems?: QuickDefinitionSubItem[];
}

export interface QuickSheetGroup {
  id: string;
  moduleId: 3 | 4 | 5;
  title: string;
  subtitle: string;
  entries: QuickDefinitionEntry[];
}

export const QUICK_SHEET_GROUPS: QuickSheetGroup[] = [
  {
    id: 'qs-m3-foundations',
    moduleId: 3,
    title: 'Module 3 · Core Concepts, Theorists, Levels & Power',
    subtitle: 'Definitions of conflict, violence, conflict levels, inner dilemmas, and interpersonal power bases.',
    entries: [
      {
        id: 'm3-conflict',
        word: 'Conflict (Latin: conflictus)',
        meaning:
          'Literally "collision or clash" (Marsh et al., 2015); an inescapable, inevitable, and neutral human reality arising when interdependent people hold differing beliefs, interests, or suppressed needs.',
        subItems: [
          {
            word: 'Lewis Coser (1956)',
            meaning:
              'A struggle between opponents over values and claims to scarce status, power, and resources (Keywords: Struggle · Opposition · Scarcity).',
          },
          {
            word: 'Johan Galtung (1969)',
            meaning:
              'A dynamic process in which structure, attitudes, and behaviors constantly change and influence one another (Keywords: Structure · Attitude · Behavior).',
          },
          {
            word: 'Morton Deutsch (1973)',
            meaning:
              'Occurs whenever incompatible activities take place—one party interfering, disrupting, or obstructing another’s effectiveness (Keywords: Incompatibility · Interference · Effectiveness).',
          },
          {
            word: 'James A. Wall (1985)',
            meaning:
              'A process where parties attempt to frustrate each other’s goal attainment due to interdependence, goal differences, and perception differences (Keywords: Goals · Interdependence · Perceptions).',
          },
          {
            word: 'Dean Pruitt & Jeffrey Rubin (1986)',
            meaning:
              'A perceived divergence of interest, or belief that parties’ current aspirations cannot be achieved simultaneously (Keywords: Interests · Aspirations · Beliefs).',
          },
          {
            word: 'Charles Conrad (1991)',
            meaning:
              'Communicative interactions among interdependent people who perceive their interests as incompatible, inconsistent, or in tension (Keywords: Communication · Interdependence · Tension).',
          },
          {
            word: 'Friedrich Glasl (1994)',
            meaning:
              'An interaction where at least one actor senses incompatibilities in thinking, imagination, perception, or feeling that impair realization (Keywords: Interaction · Incompatibility · Impairment).',
          },
        ],
      },
      {
        id: 'm3-constructive-vs-violence',
        word: 'Constructive Conflict vs. Violence',
        meaning:
          'Conflict is morally neutral and turns constructive or destructive based on how we respond; violence is always an extreme, intentionally destructive reaction.',
        subItems: [
          {
            word: 'Constructive Conflict ("Creation With")',
            meaning:
              'Guided by self-confidence and unconditional respect for the other person’s intrinsic worth, inviting shared problem-solving and deeper trust (Christine, 2016).',
          },
          {
            word: 'Violence ("Power Over" / "Control Over")',
            meaning:
              'Any physical, emotional, verbal, institutional, or structural action, attitude, policy, or condition aimed to diminish, dominate, or destroy (Jasmin Nordien; Shah, 2017); demeans individual sovereignty ("do this or else").',
          },
        ],
      },
      {
        id: 'm3-differentiation',
        word: 'Differentiation (Sherrie Campbell)',
        meaning:
          'The capacity to speak our truth and perspective clearly while staying engaged with those who disagree—the foundation of emotional health and successful communication.',
        subItems: [
          {
            word: '1. Opens eyes to new ideas',
            meaning: 'Back-and-forth exchange acts as a fine-tuning instrument for truth and fresh perspectives.',
          },
          {
            word: '2. Opportunity to verbalize needs',
            meaning: 'Builds resilience and courage to ask clearly for what you need.',
          },
          {
            word: '3. Teaches flexibility',
            meaning: 'Demands humility and replaces rigid "always have to be right" ego.',
          },
          {
            word: '4. Teaches us to listen',
            meaning: 'Active listening with patience and impulse control unlocks vital information.',
          },
          {
            word: '5. Reveals behavioral patterns',
            meaning: 'Shows how others think and communicate so boundaries and limits are respected.',
          },
          {
            word: '6. Leads to solutions',
            meaning: 'Turns discomfort into innovation and reinvention rather than clinging to outdated habits.',
          },
          {
            word: '7. Practices communication skills',
            meaning: 'Develops self-control, patience, authenticity, and composure.',
          },
          {
            word: '8. Helps set limits',
            meaning: 'Clarifies personal boundaries ("where we start and they stop").',
          },
          {
            word: '9. Practices emotional control',
            meaning: 'Remaining calm and concise proves trustworthiness.',
          },
          {
            word: '10. Allows differentiation',
            meaning: 'Keeps personal identity intact while remaining relationally connected.',
          },
        ],
      },
      {
        id: 'm3-levels',
        word: 'Four Levels of Conflict',
        meaning: 'Classification of conflict by social scale to determine the right peacebuilding response.',
        subItems: [
          {
            word: '1. Intrapersonal Conflict',
            meaning: 'Conflict within an individual involving competing goals, personal values, stress, or cognitive dissonance.',
          },
          {
            word: '2. Interpersonal Conflict',
            meaning: 'Conflict between two or more individuals shaped by communication and power dynamics.',
          },
          {
            word: '3. Intragroup Conflict',
            meaning: 'Conflict within a single group (family, team, or organization) over roles, leadership, or resources.',
          },
          {
            word: '4. Intergroup Conflict',
            meaning: 'Conflict between distinct groups (clans, factions, nations) requiring mediation and multi-track diplomacy.',
          },
        ],
      },
      {
        id: 'm3-dilemmas',
        word: 'Intrapersonal Motivational Dilemmas (Hellriegel & Slocum, 2010)',
        meaning: 'Three classic forms of internal decision conflict based on expected positive or negative outcomes.',
        subItems: [
          {
            word: 'a. Approach–Approach Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a positive outcome (e.g., two great scholarships).',
          },
          {
            word: 'b. Avoidance–Avoidance Conflict',
            meaning: 'Choosing among alternatives that are each expected to have a negative outcome (e.g., pay cut vs. layoff).',
          },
          {
            word: 'c. Approach–Avoidance Conflict',
            meaning: 'Deciding whether to pursue a single option that carries both positive and negative outcomes.',
          },
        ],
      },
      {
        id: 'm3-power',
        word: 'Five Bases of Interpersonal Power',
        meaning: 'Distinct sources of social influence that shape how interpersonal conflicts unfold.',
        subItems: [
          {
            word: 'a. Reward Power',
            meaning: 'Ability to influence others’ behavior by offering rewards, incentives, grades, or favors.',
          },
          {
            word: 'b. Coercive Power',
            meaning: 'Ability to influence others’ behavior through punishment, threats, fear, or sanctions ("power over").',
          },
          {
            word: 'c. Legitimate Power',
            meaning: 'Ability to influence subordinates’ behavior due to formal organizational rank or official authority.',
          },
          {
            word: 'd. Expert Power',
            meaning: 'Ability to influence others through recognized competencies, talents, or specialized knowledge.',
          },
          {
            word: 'e. Referent Power',
            meaning: 'Ability to influence others’ behavior because one is respected, admired, trusted, or liked.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-causes-tools',
    moduleId: 3,
    title: 'Module 3 · Causes of Conflict, Oppression, Nonviolence & Analysis Tools',
    subtitle: 'Personal/structural causes, prejudice, discrimination, oppression, Gene Sharp, UNESCO tolerance, ABC, and Conflict Tree.',
    entries: [
      {
        id: 'm3-dimensions',
        word: 'Personal vs. Structural Dimensions of Conflict',
        meaning:
          'Personal issues involve inner identity and unmet needs, while structural issues stem from systemic inequities in society.',
        subItems: [
          {
            word: 'Personal Dimension',
            meaning:
              'Psychological conflict driven by strong emotions and fears around identity, loyalties, rejection, and self-esteem—often fought symbolically over material things.',
          },
          {
            word: 'Human Needs Theory',
            meaning:
              'Explains that instability and conflict grow when universal biological needs (food, water, shelter) and psychological needs (safety, identity, self-esteem, freedom, cultural recognition, distributive justice) are left unmet.',
          },
          {
            word: 'Structural Dimension',
            meaning:
              'Rooted in unjust national laws, poverty, and exclusion requiring grassroots civic action; unfolds as: Underlying Conditions → Growing Tensions → Conflict Incident.',
          },
        ],
      },
      {
        id: 'm3-stereotype',
        word: 'Stereotype (Blum, 2004)',
        meaning:
          'A negative opinion about a person or group based on incomplete knowledge—a false or misleading generalization held largely immune to counter-evidence.',
        subItems: [
          {
            word: 'Three Harms of Stereotyping',
            meaning:
              '(1) Not seeing group members as individuals; (2) Blindness to internal variety within the group; (3) Moral distancing.',
          },
          {
            word: '8 Types (Emily Ramirez, 2017)',
            meaning: 'Religious, Political, Racial, Class, Country, Gender, Sex, and Physical stereotypes.',
          },
          {
            word: 'Pettigrew’s Intergroup Contact (1997)',
            meaning:
              'Demonstrates that sustained, positive intergroup interaction generates counter-evidence that best dismantles rigid stereotypes.',
          },
        ],
      },
      {
        id: 'm3-prejudice',
        word: 'Prejudice (Allport, 1958)',
        meaning:
          'A negative feeling or attitude toward a person or group lacking basis in experience or reason; spans eight recognized forms.',
        subItems: [
          {
            word: '1. Racism',
            meaning: 'Belief that one’s own cultural or racial heritage is innately superior to others.',
          },
          {
            word: '2. Sexism',
            meaning: 'System of attitudes, actions, and institutional structures subordinating women based on sex (McGinnis & Oehlberg, 1991).',
          },
          {
            word: '3. Heterosexism',
            meaning: 'Negative attitudes directed toward lesbians and gay men.',
          },
          {
            word: '4. Classism',
            meaning: 'Distancing from and perceiving the poor as "the other" (Lott, 1995).',
          },
          {
            word: '5. Linguicism',
            meaning: 'Negative attitudes held by dominant language groups against non-dominant language speakers.',
          },
          {
            word: '6. Ageism',
            meaning: 'Negative attitudes or bias held against the young or the elderly.',
          },
          {
            word: '7. "Looksism"',
            meaning:
              'Prejudice against people who do not match set standards of beauty—usually harming the overweight, undersized, and dark-skinned (Nario-Galace, 2003).',
          },
          {
            word: '8. Religious Intolerance',
            meaning: 'Prejudice against followers of religions other than one’s own.',
          },
        ],
      },
      {
        id: 'm3-discrimination',
        word: 'Discrimination (Franzoi, 1986; Prescott, 2017)',
        meaning:
          'Negative actions or omissions—via avoidance, aversion, or violence—that convert prejudice into derogatory distinctions and unequal opportunity (spanning 18 common types).',
        subItems: [
          {
            word: 'Xenophobia',
            meaning: 'Irrational fear, hostility, or hatred directed toward foreigners or people viewed as strange.',
          },
          {
            word: 'Machismo',
            meaning: 'Attitude and practice of exaggerated male dominance and superiority over women.',
          },
          {
            word: 'Discrimination Act of 1991 & CEDAW',
            meaning:
              'Key statutory and international treaty protections (Convention on the Elimination of All Forms of Discrimination Against Women) countering unequal treatment.',
          },
        ],
      },
      {
        id: 'm3-oppression',
        word: 'Oppression (Iris Marion Young)',
        meaning:
          'Exercise of tyranny by a ruling group through embedded unquestioned norms, habits, and institutional barriers that reduce others’ potential to be fully human.',
        subItems: [
          {
            word: 'a. Exploitation',
            meaning: 'Using people’s labor to produce profit without compensating them fairly.',
          },
          {
            word: 'b. Marginalization',
            meaning: 'Confining a group to a lower social standing or outer edge of society, excluding them even from labor.',
          },
          {
            word: 'c. Powerlessness',
            meaning:
              'Linked to Marx’s "haves" vs. "have-nots": dominated groups take orders, lack capacity development or decision power, and abstain from civic life.',
          },
          {
            word: 'd. Cultural Imperialism',
            meaning:
              'Establishing the ruling class’s culture, language, and beliefs as the universal norm while demeaning minority cultures.',
          },
          {
            word: 'e. Violence (Oppressive)',
            meaning:
              'Living under threat of random, unprovoked attacks, hate crimes, or sexual violence meant to damage or humiliate (heavily rooted in xenophobia).',
          },
        ],
      },
      {
        id: 'm3-behavioral-triggers',
        word: 'Interpersonal Behavioral Triggers (8 Causes)',
        meaning: 'Eight everyday perceptual and behavioral triggers that spark community and interpersonal disputes.',
        subItems: [
          {
            word: '1. Misunderstanding & miscommunication',
            meaning: 'Mistaking intentions or failing to transmit ideas clearly.',
          },
          {
            word: '2. Expectation–result gaps',
            meaning: 'Promised or expected outcomes failing to materialize.',
          },
          {
            word: '3. Incompatible ideas, opinions & values',
            meaning: 'Clashes over competing beliefs, norms, and cultural practices.',
          },
          {
            word: '4. Scarce resources & desire for revenge',
            meaning: 'Competition over limited material goods or retaliation ("getting back" at another).',
          },
          {
            word: '5. Unmet recognition & unacceptable conduct',
            meaning:
              'Denied appreciation plus arrogance, coercion, intolerance, pride, meddling, lying, nagging, and defamation ("character assassination").',
          },
        ],
      },
      {
        id: 'm3-nonviolence',
        word: 'Nonviolent Direct Action (Gene Sharp, 2005)',
        meaning:
          'Persuasive struggle using protest, noncooperation, and intervention without physical violence; Gene Sharp cataloged 198 methods.',
        subItems: [
          {
            word: '3 Method Categories',
            meaning:
              '(1) Nonviolent Protest & Persuasion (petitions, vigils, rallies); (2) Nonviolent Noncooperation (boycotts, strikes, civil disobedience); (3) Nonviolent Intervention (disruptive sit-ins/challenges).',
          },
          {
            word: '4 Mechanisms of Change',
            meaning:
              'Conversion (opponent adopts view) · Accommodation (pragmatic concession) · Nonviolent Coercion (power sources removed) · Disintegration (power structure collapses).',
          },
        ],
      },
      {
        id: 'm3-tolerance',
        word: 'Tolerance (UNESCO, 1995)',
        meaning:
          'Respect, acceptance, and appreciation of the rich diversity of world cultures and forms of human expression; the foundation of democracy and human rights.',
        subItems: [
          {
            word: 'Six Teaching Commitments',
            meaning:
              '(1) Examine biases; (2) Use inclusive, non-discriminating language; (3) Treat all fairly; (4) Celebrate diversity ("fruit salad" analogy); (5) Display diverse visuals; (6) Guide student reflection.',
          },
        ],
      },
      {
        id: 'm3-abc',
        word: 'ABC Conflict Triangle (Galtung)',
        meaning:
          'Analytical tool mapping three interacting conflict elements for each actor, paired with 3 evaluation questions (Behavior Impact, Attitude Perception, Context Improvement).',
        subItems: [
          {
            word: 'A — Attitude',
            meaning: 'Internal perceptions, fears, historical grievances, negative stereotypes, or hatred.',
          },
          {
            word: 'B — Behavior',
            meaning: 'Visible actions, tactics, riots, rights denial, or constructive dialogue displayed by parties.',
          },
          {
            word: 'C — Context (Contradiction)',
            meaning: 'Political, economic, legal, and environmental conditions creating incompatible interests.',
          },
        ],
      },
      {
        id: 'm3-tree',
        word: 'Conflict Tree Analysis',
        meaning:
          'Participatory graphic tool helping teams agree on the core issue, connect root causes to effects, and prioritize interventions.',
        subItems: [
          {
            word: 'Roots',
            meaning: 'Structural / "static" root causes (unjust laws, poverty, unmet human needs) that shift slowly over the long term.',
          },
          {
            word: 'Trunk',
            meaning: 'Manifest core issue or central "topic" openly contested by conflicting parties.',
          },
          {
            word: 'Branches & Leaves',
            meaning: 'Dynamic factors and effects (escalation, fear, broken trust, communication style) addressed by quick multi-track interventions.',
          },
          {
            word: 'Bird or Worm Symbol',
            meaning: 'Visual marker placed on the tree by participants to show where their own peacebuilding efforts intervene.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m3-mindanao-violence-extremism',
    moduleId: 3,
    title: 'Module 3 · Mindanao Peace Context, Violence Typology & Violent Extremism',
    subtitle: 'Mindanao Tri-People, historical milestones, Galtung & Toh Swee-Hin violence matrices, terrorism, and radicalization.',
    entries: [
      {
        id: 'm3-mindanao-tri',
        word: 'Tri-People of Mindanao',
        meaning:
          'Mindanao’s three demographic groupings across 10.2 million hectares (~20 million inhabitants): 13 Islamized Moro groups, 18 indigenous Lumad groups, and 9+ migrant groups from Luzon and Visayas.',
        subItems: [
          {
            word: 'Mindanao Wealth vs. Poverty Paradox',
            meaning:
              'Produces 100% of PH pineapple/rubber/banana exports, 90% lumber, 63% nickel, and 48.3% gold—yet houses 13 of the 20 poorest Philippine provinces.',
          },
        ],
      },
      {
        id: 'm3-mindanao-timeline',
        word: 'Mindanao Conflict & Peace Milestones',
        meaning: 'Key laws, accords, and turning points from pre-colonial sultanates to BARMM.',
        subItems: [
          {
            word: '1450 · Sultanate of Sulu',
            meaning: 'First major pre-colonial Mindanao sultanate, followed by Maguindanao and Buayan.',
          },
          {
            word: '1521–1898 · Spanish Era',
            meaning: 'Divide-and-conquer policy pitting Christianized natives vs. Moro; 1645 Sulu–Spanish Treaty; 1876 Sulu fleet destruction.',
          },
          {
            word: '1889–1945 · American Regime',
            meaning: '1902 Philippine Bill, Public Land Act, Public School System, and Agricultural Colonies.',
          },
          {
            word: '1946–1971 · Philippine Republic',
            meaning: 'Accelerated resettlement, widespread land grabbing, political subdivision, and settler political control.',
          },
          {
            word: '1972–1975 · Martial Law & Moro–Filipino War',
            meaning: 'Wao and Jabidah massacres, MNC expansion, and founding of the Moro National Liberation Front (MNLF).',
          },
          {
            word: 'Dec 23, 1976 · Tripoli Agreement',
            meaning: 'Marcos–MNLF accord outlining autonomy in 13 provinces and 9 cities of Southern Philippines.',
          },
          {
            word: '1977 · Divided Autonomy (PD 1618) & MILF Split',
            meaning: 'Proclamation 1628 & PD 1618 split 10 referendum provinces into separate Regions IX and XII; MNLF splintered to form MILF.',
          },
          {
            word: '1989 · RA 6734 (Organic Act for ARMM)',
            meaning: 'Enacted under Corazon Aquino; plebiscite ratified only 4 provinces (Lanao del Sur, Maguindanao, Sulu, Tawi-Tawi).',
          },
          {
            word: 'Sept 2, 1996 · Final Peace Agreement & SPCPD',
            meaning: 'Ramos–MNLF accord creating the Southern Philippines Council for Peace and Development (SPCPD) and expanding ARMM.',
          },
          {
            word: '2000 & 2008 · All-Out War & MOA-AD',
            meaning: 'Estrada declared All-Out War (2000); Arroyo’s 2008 Memorandum of Agreement on Ancestral Domain (MOA-AD) halted by Supreme Court TRO.',
          },
          {
            word: '2014 · Comprehensive Agreement on the Bangsamoro (CAB)',
            meaning: 'Final political and normalization accord signed under Benigno Aquino III between GPH and MILF.',
          },
          {
            word: '2018 · RA 11054 (BOL / BARMM) & Duterte 6-Point Agenda',
            meaning:
              'Bangsamoro Organic Law (formerly BBL) abolished ARMM to establish BARMM, alongside Duterte’s 6-Point Peace Agenda (CAB, MNLF, CPP/NPA/NDF, CPLA/RPA, catch-up dev, culture of peace).',
          },
        ],
      },
      {
        id: 'm3-violence-defs',
        word: 'Violence (WHO, Marx & Minimum Peace)',
        meaning:
          'Coexisting physical, structural, and systemic harms that block human self-realization.',
        subItems: [
          {
            word: 'WHO Definition',
            meaning:
              'Intentional use of physical force or power, threatened or actual, resulting in or likely to cause injury, death, psychological harm, mal-development, or deprivation.',
          },
          {
            word: 'Karl Marx on Violence',
            meaning:
              'Showed violence is not merely physical blows—it resides inside social conditions and institutions as a structural principle.',
          },
          {
            word: 'War & Minimum Peace',
            meaning: 'In minimal definitions, "war" is organized military aggression and "peace" is merely the absence of war.',
          },
        ],
      },
      {
        id: 'm3-galtung-triangle',
        word: 'Galtung’s Violence Triangle',
        meaning:
          'Three interdependent forms of violence—Direct, Structural, and Cultural—where harm can enter at any corner and spread.',
        subItems: [
          {
            word: '1. Direct / Personal Violence',
            meaning: 'Visible aggressive behavior where a clear subject (offender) inflicts physical or psychological harm on an object (victim).',
          },
          {
            word: '2. Indirect / Structural Violence',
            meaning:
              'Impersonal, avoidable restriction of basic human needs embedded in unjust social, political, or economic structures; synonymous with social injustice.',
          },
          {
            word: '3. Cultural Violence',
            meaning:
              'Aspects of culture (religion, ideology, law, flags, hymns, language, media) used to justify or legitimize direct/structural violence. Crucial rule: there are NO "violent cultures."',
          },
        ],
      },
      {
        id: 'm3-toh-matrix',
        word: 'Toh Swee-Hin Violence Matrix (4×4)',
        meaning:
          'Adapted by Navarro-Castro & Galace (2010), classifies four violence types across Personal, Interpersonal/Community, National, and Global levels.',
        subItems: [
          {
            word: 'Direct / Physical',
            meaning: 'Suicide/drug abuse (personal), domestic violence (local), human rights abuses/civil war (national), conventional/nuclear war (global).',
          },
          {
            word: 'Structural (Economic/Political)',
            meaning: 'Powerlessness, local inequalities/poverty/hunger, national and global economic injustice.',
          },
          {
            word: 'Socio-Cultural / Psychological',
            meaning: 'Alienation/anxiety, prejudice, enemy images, cultural domination, racism, sexism, religious intolerance.',
          },
          {
            word: 'Ecological Violence',
            meaning: 'Violence against nature and survival via overconsumption, pollution, chemical/biological warfare, and nuclear radiation.',
          },
        ],
      },
      {
        id: 'm3-extremism-terms',
        word: 'Extremism, Violent Extremism, Terrorism & Radicalization',
        meaning: 'Core distinctions used in preventing violent extremism (PVE) and legal framing.',
        subItems: [
          {
            word: 'Extremism',
            meaning: 'Belief in and support for ideas far outside mainstream norms; subjective and lawful if nonviolent.',
          },
          {
            word: 'Violent Extremism',
            meaning:
              'Beliefs and actions of people who support or use ideologically, religiously, or politically motivated violence while refusing differing views.',
          },
          {
            word: 'Terrorism (UNSC Res. 1566, 2004)',
            meaning:
              'Violent extremism deliberately creating and exploiting fear/terror; defined cumulatively by: (1) Intent (harm/hostages), (2) Purpose (terrorize public/coerce government), (3) Specific Conduct (treaty offences).',
          },
          {
            word: 'Radicalization (Leading to Violence)',
            meaning:
              'Process of adopting extreme views to the point of legitimizing violence (narrowed to protect lawful political dissent).',
          },
        ],
      },
      {
        id: 'm3-radical-drivers',
        word: 'Factors & Six Drivers of Radicalization',
        meaning: 'Converging pressures explaining why individuals join violent extremist groups.',
        subItems: [
          {
            word: 'Push Factors',
            meaning: 'Grievances driving individuals away from society (marginalization, discrimination, denied liberties, poor education).',
          },
          {
            word: 'Pull Factors',
            meaning: 'Rewards attracting recruits into extremist groups (income, services, adventure, belonging, purpose).',
          },
          {
            word: 'Contextual Factors',
            meaning: 'Background conditions enabling extremism (fragile states, weak rule of law, corruption, rampant crime).',
          },
          {
            word: '6 Converging Drivers',
            meaning: 'Ideological, Socio-economic, Political, Personal, Global/Geopolitical, and Technological (online propaganda/encrypted recruitment).',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-styles-comm',
    moduleId: 4,
    title: 'Module 4 · Conflict Modes, Communication, Dialogue & Active Listening',
    subtitle: 'Thomas-Kilmann 5 modes, Castro-Galace axis, 9 communication elements, Schilling’s rules, dialogue, and listening.',
    entries: [
      {
        id: 'm4-movement',
        word: 'Conflict Style Movements (Castro & Galace, 2010)',
        meaning:
          'Maps conflict responses by Concern for Issues/Goals vs. Concern for Relationships as movements away (Avoidance), toward (Accommodation/Collaboration), or against (Competition).',
      },
      {
        id: 'm4-tki',
        word: 'Thomas–Kilmann 5 Conflict Modes (1974)',
        meaning: 'Five conflict-handling responses plotted along Assertiveness (own concerns) and Cooperativeness (other’s concerns).',
        subItems: [
          {
            word: '1. Avoidance ("Do nothing")',
            meaning: 'Unassertive, uncooperative; withdraws or denies conflict. Useful for cooling down or trivial/dangerous issues; Lose–Lose if prolonged.',
          },
          {
            word: '2. Accommodation ("I lose, you win")',
            meaning: 'Unassertive, highly cooperative; yields own concern to preserve harmony, admit error, or build goodwill.',
          },
          {
            word: '3. Compromise ("Both win & lose some")',
            meaning: 'Moderately assertive and cooperative; finds quick, mutually acceptable middle ground under equal power or time limits.',
          },
          {
            word: '4. Competition / Domination ("I win, you lose")',
            meaning: 'Very assertive, uncooperative; power-oriented mode suited for emergencies, unpopular rules, or self-protection.',
          },
          {
            word: '5. Collaboration / Cooperation ("I win, you win")',
            meaning: 'Very assertive, very cooperative; integrative joint problem-solving satisfying both parties’ core goals and relationships.',
          },
        ],
      },
      {
        id: 'm4-communication',
        word: 'Communication (Latin: communicare)',
        meaning:
          'Literally "sharing"—conveying knowledge, feelings, values, and ideas across words, media, contexts, and cultures (McCormack, 2014).',
        subItems: [
          {
            word: '9 Elements of Communication',
            meaning: '(1) Speaker, (2) Message, (3) Encoding, (4) Channel/Medium, (5) Decoding, (6) Receiver, (7) Feedback, (8) Context, (9) Barrier.',
          },
          {
            word: '"I" Messages',
            meaning: 'First-person singular statements owning feelings, wishes, and needs authentically without blaming or generalizing about the listener.',
          },
          {
            word: 'Schilling’s 6 Communication Rules (2012)',
            meaning:
              '(1) Be explicit & clear; (2) Be concrete; (3) Convey "I" messages; (4) Show genuine respect; (5) Set context & proper timing; (6) State wishes rather than coercive demands.',
          },
        ],
      },
      {
        id: 'm4-dialogue',
        word: 'Dialogue',
        meaning:
          'Genuine conversation aimed at mutual understanding, trust-building, and seeing the whole system rather than scoring debate points.',
        subItems: [
          {
            word: '4 Causes of Dialogue Failure',
            meaning: 'Lack of right disposition, not the right time, not the right partner, lack of preparation.',
          },
          {
            word: '4 Core Dispositions',
            meaning: 'Openness, Respect, Wonder & Understanding, Humility & Love.',
          },
          {
            word: '4 Essential Qualities',
            meaning: 'Silence (to listen well), Position (knowing where you stand), Tension (to seek truth), Patience (for the long wait).',
          },
        ],
      },
      {
        id: 'm4-listening',
        word: 'Active Listening',
        meaning:
          'Whole-body empathetic listening to message content, feelings, and nonverbal cues without judging, then reflecting back for verification; the single most vital skill in mediation and dialogue.',
        subItems: [
          {
            word: '6 Listening Faculties',
            meaning: 'Ears, Eyes, Mind, Heart, Touch, and Imagination.',
          },
          {
            word: '4 Traits of an Active Listener',
            meaning:
              '(1) Focuses on understanding speaker; (2) Gives undivided time & space; (3) Uses intentional techniques; (4) Stays aware of own inner triggered reactions.',
          },
          {
            word: '7 Practical Listening Skills',
            meaning:
              '(1) Listen to message content precisely; (2) Listen to speaker’s feelings via delivery; (3) Respond showing feelings are understood; (4) Watch verbal & nonverbal cues; (5) Spot mixed/contradicting messages; (6) Reflect back & summarize; (7) Invite speaker feedback for clarification.',
          },
          {
            word: '4 Practical Cautions',
            meaning:
              '(1) Overuse can feel mechanical/irritating; (2) Cross-cultural cues differ; (3) Verbal & nonverbal cues occur constantly; (4) Do NOT fear silence—allow reflection.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m4-adr-mindanao',
    moduleId: 4,
    title: 'Module 4 · Conventional & Traditional Mindanao ADR',
    subtitle: 'Principled negotiation, mediation, Med-Arb, and Maranao/Bangsamoro Salsilah, Kandori, and Hiyas.',
    entries: [
      {
        id: 'm4-negotiation',
        word: 'Principled Negotiation (Fisher & Ury, 1983)',
        meaning: 'Cooperative procedure encouraging disputants to meet their underlying needs without damaging their relationship.',
        subItems: [
          {
            word: 'Distributive Negotiation',
            meaning: 'Dividing fixed, limited resources ("slicing a pie") where one side’s larger share leaves less for the other.',
          },
          {
            word: 'Integrative Negotiation',
            meaning: 'Exploring creative options beyond limited disputed resources ("expanding the pie") for mutual gain.',
          },
        ],
      },
      {
        id: 'm4-mediation',
        word: 'Mediation',
        meaning:
          'Voluntary, confidential conflict resolution where a neutral third party facilitates communication and agreement WITHOUT holding decision-making power.',
        subItems: [
          {
            word: '7 Merits of Mediation',
            meaning:
              '(1) Economical cost; (2) Rapid settlements; (3) Mutually satisfactory outcomes; (4) High compliance; (5) Customized agreements; (6) Greater control/predictability; (7) Personal empowerment.',
          },
          {
            word: 'Mediation Road Map (7 Table Steps)',
            meaning:
              '(1) Mediator’s Opening Remarks → (2) Parties Share Perspectives → (3) Mediator’s Summary of Issues → (4) Problem Solving → (5) Reaching Closure → (6) Writing & Signing Agreement → (7) Healing & Reconciliation.',
          },
          {
            word: 'Pre-Mediation & Post-Mediation',
            meaning: 'Pre-Mediation covers conciliation & conflict mapping before talks; Post-Mediation ensures monitoring and evaluation.',
          },
        ],
      },
      {
        id: 'm4-medarb',
        word: 'Med-Arb (Mediation–Arbitration)',
        meaning:
          'Hybrid ADR process where disputing parties agree beforehand to attempt mediation first, while authorizing the third party to issue a binding decision if mediation fails.',
      },
      {
        id: 'm4-mindanao-adr',
        word: 'Mindanao Customary ADR (Taritib & Ijmah)',
        meaning:
          'Community-rooted clan conflict settlement guided by Maranao customary rules (Taritib) and collective consensus (Ijmah) across steps c–h.',
        subItems: [
          {
            word: 'Rido',
            meaning: 'Protracted retaliatory feuding between families or clans over land, politics, killings, or wounded honor.',
          },
          {
            word: 'Maratabat',
            meaning: 'Deeply held Maranao sense of family honor, pride, and social esteem whose injury sparks Rido and whose restoration sustains peace.',
          },
          {
            word: 'Salsilah (Tarsila)',
            meaning:
              'Genealogical lineage tracing shared ancestral bloodlines in 3 steps: (1) assign respected common relative-mediator; (2) gather facts; (3) propose fair kinship-based settlement.',
          },
          {
            word: 'Katotonganaya',
            meaning: 'Being relatives by either affinity (marriage) or consanguinity (blood).',
          },
          {
            word: 'Kapakatotompoktompok',
            meaning: 'Close kinship and clan relationship ties.',
          },
          {
            word: 'Bangsa',
            meaning: 'Nationhood, shared peoplehood, and collective identity.',
          },
          {
            word: 'Kandori (Step g)',
            meaning:
              'Grand public thanksgiving celebration sealing conflict settlement, witnessed by LGU leaders, military officials, elders, and both families.',
          },
          {
            word: 'Hiyas (Blood Money / Diyat — Step h)',
            meaning:
              'Material indemnification and arranged intermarriage during healing in fatal Rido cases, transforming former enemies into kin.',
          },
          {
            word: 'Settlement Sequence (Steps c–h)',
            meaning:
              'Step c: Determination of Process → Step d: Counselling Procedures → Step e: Agreement Points → Step f: Schedule of Settlement → Step g: Kandori → Step h: Hiyas & Intermarriage.',
          },
        ],
      },
    ],
  },
  {
    id: 'qs-m5-transformation',
    moduleId: 5,
    title: 'Module 5 · Conflict Transformation, Healing, Humility & Closure',
    subtitle: 'Lederach’s journey & 6 principles, Hugh Miall’s 5 transformers, healing strategies, humility, and closure.',
    entries: [
      {
        id: 'm5-ct',
        word: 'Conflict Transformation (Lederach, 2003)',
        meaning:
          'Envisioning and responding to the ebb and flow of social conflict as life-giving opportunities to create constructive change processes that reduce violence, increase justice, and mend relationships.',
        subItems: [
          {
            word: 'Resolution vs. Transformation',
            meaning:
              'Resolution aims to contain conflict, end discomfort quickly, and restore status quo around the immediate episode; Transformation heals wounds, shifts perceptions, builds "right relationships," and fosters interdependence.',
          },
          {
            word: 'Head (Conceptual View)',
            meaning: 'How we think about and frame conflict—envisioning creative potential rather than mere destructive threat.',
          },
          {
            word: 'Heart (Relational Core)',
            meaning: 'Relationships (the invisible sea) and surface crises (individual waves); conflict as life-giving motor of change.',
          },
          {
            word: 'Hands (Practice)',
            meaning: 'Designing constructive change processes and creative dialogue platforms ("constructive" as both verb and adjective).',
          },
          {
            word: 'Legs & Feet (Action)',
            meaning: 'Grounded action reducing violence and increasing justice in both direct interactions and social structures.',
          },
          {
            word: 'Process-Structure',
            meaning:
              'New Sciences term viewing peace not as a static end-state, but as a continuously adaptive, purposeful quality of relationships.',
          },
        ],
      },
      {
        id: 'm5-principles',
        word: 'Six Principles of Conflict Transformation (CPCS)',
        meaning: 'Foundational rules guiding authentic long-term peace transformation.',
        subItems: [
          {
            word: '1. Integral to evolution',
            meaning: 'Conflict is a natural part of societal development, not an isolated anomaly.',
          },
          {
            word: '2. Strictly nonviolent',
            meaning: 'Transformation rejects violent means completely.',
          },
          {
            word: '3. Suited for intractable conflict',
            meaning: 'Designed for deep-rooted, protracted disputes that quick fixes fail to solve.',
          },
          {
            word: '4. Long-term & multi-level',
            meaning: 'Gradual, complex change across personal, relational, structural, and cultural levels.',
          },
          {
            word: '5. Consensus-driven',
            meaning: 'Helps actors see violence fails their interests and build shared agreement on change.',
          },
          {
            word: '6. No rigid blueprints',
            meaning: 'Avoids one-size-fits-all templates; adapts respectfully to local context.',
          },
        ],
      },
      {
        id: 'm5-miall',
        word: 'Hugh Miall’s Expanded Triangle & 5 Transformers (2004)',
        meaning:
          'Expands Galtung’s ABC triangle (Contradiction → Context, Attitude → Memory, Behavior → Relation) into five multi-level transformers.',
        subItems: [
          {
            word: '1. Context Transformations',
            meaning: 'Long-term global, regional, geopolitical, or economic environment shifts.',
          },
          {
            word: '2. Structure Transformations',
            meaning: 'Long-term state/society shift from asymmetric to symmetric power and dismantling "markets of violence."',
          },
          {
            word: '3. Actor Transformations',
            meaning: 'Changes in party leadership, goals, constituencies, or internal party dynamics.',
          },
          {
            word: '4. Issue Transformations',
            meaning: 'Transcending or reframing contested issues, constructive compromise, or de-linking/re-linking issues.',
          },
          {
            word: '5. Personal / Elite Transformations',
            meaning: 'Individual changes of perspective, heart, will, and gestures of conciliation.',
          },
        ],
      },
      {
        id: 'm5-healing',
        word: 'Healing & Reconciliation',
        meaning:
          'Deliberate recovery from trauma and bitterness via empathy, reflection, and meditation across two healing tracks and four strategies (20 practices).',
        subItems: [
          {
            word: 'Physical Healing',
            meaning: 'Restoring the body from exhaustion, trauma tension, and harm via rest, medical care, healthy habits, and meditation.',
          },
          {
            word: 'Spiritual Healing',
            meaning: 'Renewing the mind and spirit from grief and bitterness via empathy, prayer, releasing resentment, and moral purpose.',
          },
          {
            word: '1. Mind Yourself',
            meaning: '(a) Quiet time, (b) reflect, (c) learn from mistakes, (d) stay positive-beautiful-healthy-joyful, (e) know your needs.',
          },
          {
            word: '2. Mind Others',
            meaning: '(a) Sympathize, (b) talk to an encouraging confidant, (c) consult an expert, (d) value support groups/family, (e) read uplifting books, (f) watch joyful films.',
          },
          {
            word: '3. Talk to God',
            meaning: '(a) Constant prayer, (b) ask mercy, forgiveness, and guidance, (c) thank Him.',
          },
          {
            word: '4. Move On',
            meaning: '(a) Undo relationship-destroying habits, (b) value life’s vulnerability, (c) inspire others, (d) widen your perspective.',
          },
        ],
      },
      {
        id: 'm5-humility',
        word: 'Humility',
        meaning:
          'Moral virtue that neutralizes pride and arrogance, accepts mistakes, and takes responsibility to amend them—expressed in four steps leading to Closure.',
        subItems: [
          {
            word: '1. Recognize hurt',
            meaning: 'Acknowledge the pain or brokenness caused.',
          },
          {
            word: '2. Admit fault',
            meaning: 'Own one’s wrongdoing honestly without excuses.',
          },
          {
            word: '3. Say "I am sorry" & "I regret"',
            meaning: 'Communicate sincere remorse openly.',
          },
          {
            word: '4. Ask & grant forgiveness',
            meaning: 'Seek forgiveness and release resentment to reunite and restore.',
          },
        ],
      },
      {
        id: 'm5-closure',
        word: 'Closure',
        meaning:
          'Literally "the end" of conflict—signifying readiness to begin a more meaningful relationship and celebration of a brand new, better self.',
      },
    ],
  },
];
