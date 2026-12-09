import { Lesson } from '../types/study';

export const MODULE_3_LESSONS: Lesson[] = [
  {
    id: 'm3-l1',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 1,
    title: 'Concept of Conflict',
    sourcePages: 'Pages 109–111',
    readMinutes: 9,
    objectives: [
      'Define orally what conflict is from classical and contemporary peace-studies perspectives.',
      'Understand and explain the inescapable, dynamic, and potentially creative nature of conflict.',
    ],
    summaryLead:
      'Conflict originates from the Latin conflictus ("collision or clash") and is an inescapable fact of social life arising wherever interdependent people hold diverse beliefs, attitudes, interests, and competing claims to scarce goals.',
    diagramId: 'conflict-emergence',
    diagramCaption:
      'Etymology and scholarly dimensions of conflict: from social interdependence to perceived incompatibility.',
    sections: [
      {
        heading: 'Human Interaction and the Inevitability of Conflict',
        paragraphs: [
          'To be human is to interact with—to affect and be affected by—other human beings every day of our lives. And to interact with others is, to some extent at least, to be in conflict with them. Although all people are alike in certain respects, no person is exactly like any other in every respect (Ranney, 2001). Humans have diverse beliefs, attitudes, behaviors, and interests owing to dissimilarities in experiences and context, and these differences periodically create tensions that lead to conflict.',
          'Conflict is an inescapable fact of life, inevitable, and often creative (CPCS Lectures, 2018). Yet if improperly handled, it produces grave harm. In the larger societal setting, unmanaged conflicts turn violent—causing loss of lives, destruction of property, disruption of economic and cultural activities, disruption in the delivery of socio-economic services, exploitation of civilians (especially women and children), and severe economic losses. On the interpersonal level, unmanaged conflicts cause anguish and stress among disputants and cause relationships to break down (Castro & Galace, 2010).',
        ],
      },
      {
        heading: 'Why Conflict Is Essential in Society (Austin Ranney, 2001)',
        paragraphs: [
          'As we live our daily lives—trying to enter the college of our choice, study what interests us, and find a good job—we discover that others want those same goods and that not everyone attains equal success in getting them. This holds true even for our loftiest ideals: everyone wants a better, more just world, yet people disagree on the best way to achieve it.',
          'People strive to reach their goals in countless ways—working and resting, studying and practicing, speaking and demonstrating, voting and not voting, telling the truth and lying, obeying rules and breaking them—in constant competition with others pursuing different goals or the same goals through different paths. Conflict is therefore an essential and inescapable consequence of living together in societies rather than in isolation.',
        ],
      },
      {
        heading: 'Seven Scholarly Definitions of Conflict (Adapted from Gregg Walker)',
        paragraphs: [
          'The word "conflict" derives from the Latin conflictus, meaning "collision or clash" (Marsh et al., 2015). Gregg Walker’s synthesis compiles seven foundational academic definitions, each highlighting distinct analytical keywords:',
        ],
        table: {
          title: 'Most Recognized Definitions of Conflict',
          headers: ['Theorist(s) & Year', 'Full Definition', 'Key Analytical Concepts'],
          rows: [
            [
              'Lewis Coser (1956)',
              '“...it is a struggle between opponents over values and claims to scarce status, power, and resources.”',
              'Struggle · Opposition · Scarcity',
            ],
            [
              'Johan Galtung (1969)',
              '“...is a dynamic process in which structure, attitudes, and behaviors are constantly changing and influencing one another.”',
              'Structure · Attitude · Behavior',
            ],
            [
              'Morton Deutsch (1973)',
              '“...takes place whenever incompatible activities occur. One party is interfering, disrupting, obstructing, or in some other way making another party’s actions less effective.”',
              'Incompatibility · Interference · Effectiveness',
            ],
            [
              'James A. Wall (1985)',
              '“...is a process in which two or more parties attempt to frustrate the attainment of the other’s goals. The factors underlying conflict are threefold: interdependence, differences in goals, and differences in perceptions.”',
              'Goals · Interdependence · Perceptions',
            ],
            [
              'Dean Pruitt & Jeffrey Rubin (1986)',
              '“...is a perceived divergence of interest, or a belief that the parties’ current aspirations cannot be achieved simultaneously.”',
              'Interests · Aspirations · Beliefs',
            ],
            [
              'Charles Conrad (1991)',
              '“...are communicative interactions amongst people who are interdependent and who perceive that their interests are incompatible, inconsistent, or in tension.”',
              'Communication · Interdependence · Tension',
            ],
            [
              'Friedrich Glasl (1994)',
              '“...is an interaction between actors (individuals, groups, organisations, etc.) where at least one actor senses incompatibilities between their thinking, imagination, perception, and/or feeling, and those of the others.”',
              'Interaction · Incompatibility · Impairment',
            ],
          ],
        },
      },
    ],
    concreteExamples: [
      'Scarce Goods (Coser & Ranney): Two qualified applicants competing for a single scholarship slot—neither is malicious, yet scarcity places their goals in opposition.',
      'Method Disagreement (Ranney): Two civic organizations both want poverty eradicated, but clash over whether to lobby lawmakers quietly or organize street protests.',
      'Perceived Incompatibility (Glasl / Pruitt & Rubin): A student assumes a roommate’s late-night study lamp means deliberate disrespect, even before discussing schedules.',
    ],
    examTraps: [
      'Do not confuse Coser (1956)—who highlights struggle over scarce status, power, and resources—with Pruitt & Rubin (1986), who emphasize perceived divergence of interest and simultaneous non-attainment of aspirations.',
      'Notice that Glasl (1994) requires at least ONE actor to sense incompatibility/impairment—both sides do not have to feel it equally for conflict to exist.',
      'Conflict is NOT inherently evil or synonymous with fighting; it is neutral and inevitable wherever humans live in interdependence.',
    ],
    examFocus: [
      'Latin root: conflictus ("collision or clash" — Marsh et al., 2015).',
      'Memorize Wall’s (1985) three underlying factors: interdependence, differences in goals, and differences in perceptions.',
      'Memorize all 7 theorists and their keyword triads from Gregg Walker’s table.',
    ],
    keyTakeaways: [
      'Conflict comes from Latin conflictus and reflects perceived incompatibilities among interdependent actors.',
      'Improperly handled conflict harms societies (war, exploitation of women/children, service breakdown) and relationships (stress, breakup).',
      'Gregg Walker’s table synthesizes seven definitions spanning scarcity, structure/attitude/behavior, interference, goals, interests, communication, and perception.',
    ],
    references: [
      'Castro & Galace (2010). Peace Education: A Pathway to a Culture of Peace. Miriam College.',
      'Coser (1956); Galtung (1969/1996); Deutsch (1973); Wall (1985); Pruitt & Rubin (1986); Conrad (1991); Glasl (1994).',
      'Marsh et al. (2015); Ranney, A. (2001/2003). Governing: An Introduction to Political Science; CPCS Lectures (2018).',
    ],
  },
  {
    id: 'm3-l2',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 2,
    title: 'Conflict vs. Violence',
    sourcePages: 'Pages 112–115',
    readMinutes: 10,
    objectives: [
      'Differentiate conflict from violence across intent, power dynamic, and relational consequences.',
      'Understand that conflict does not always resort to violence.',
      'Realize that conflict is not always bad and explain all ten benefits of constructive conflict.',
    ],
    summaryLead:
      'Conflict is a neutral expression of diversity or suppressed needs that invites "creation with" others, whereas violence is an extreme, destructive response exercising "power over" another person’s sovereignty.',
    diagramId: 'conflict-vs-violence',
    diagramCaption:
      'Branching outcomes of conflict: destructive "Power Over" (violence) versus constructive "Creation With" (co-created resolution).',
    sections: [
      {
        heading: 'Core Distinction: Conflict vs. Violence',
        paragraphs: [
          'On one hand, conflict is an expression of our difference, of diversity, or a manifestation that our needs or rights have been suppressed. Conflict is neither good nor bad; how we respond or deal with conflict (our attitude and behavior) colors the consequences as either constructive or destructive.',
          'On the other hand, violence is a response to conflict—an extreme response. Jasmin Nordien defines violence as any physical, emotional, verbal, institutional, or structural action, behavior, attitude, policy, or condition that aims to diminish, dominate, or destroy ourselves and others. While conflict can be both positive and negative, a violent act is intended to be negative and destructive (Shah, 2017).',
          'Christine (2016) deepens this contrast: violence is "control over" and "power over" another person ("do this or else"). It demeans others’ individual sovereignty—their right to govern themselves and make choices. Even if superficial compliance or understanding follows a violent incident, trust is broken and disconnection arises. Conversely, constructive conflict invites "creation with" rather than "power over." It requires both self-confidence and unconditional respect for the other person’s intrinsic worth and autonomy.',
        ],
        table: {
          title: 'Side-by-Side Comparison: Constructive Conflict vs. Violence',
          headers: ['Analytical Dimension', 'Conflict (Constructive Potential)', 'Violence (Extreme Response)'],
          rows: [
            ['Origin', 'Expression of difference, diversity, or suppressed needs/rights', 'Extreme, hostile reaction to a conflict situation'],
            ['Moral Value', 'Neutral; neither inherently good nor bad', 'Always destructive; intended to be negative and harmful'],
            ['Power Relation', '"Creation with" — shared problem-solving', '"Control over" / "Power over" ("do this or else")'],
            ['View of Other Person', 'Unconditional respect and acceptance of intrinsic worth', 'Unconditional rejection of the other’s being and autonomy'],
            ['Relational Aftermath', 'Trust, clarity, and co-created new solutions', 'Broken trust, disconnection, and diminished sovereignty'],
          ],
        },
      },
      {
        heading: 'Sherrie Campbell’s Ten (10) Benefits of Conflict',
        paragraphs: [
          'Psychologist Sherrie Campbell emphasizes that the most innovative solutions often arise out of conflict—whose ultimate goal is resolution:',
        ],
        bullets: [
          '1. Opens our eyes to new ideas — Back-and-forth exchange acts as a creative fine-tuning instrument for truth: either deepening commitment to our view or opening new perspectives, building trust, bonding, and networking.',
          '2. Opportunity to verbalize needs — Most people fail to get what they want because they never ask; speaking up during conflict builds resilience and removes fear of voicing needs.',
          '3. Teaches flexibility — Conflict demands humility and mutual adjustment. Obsessing over "always having to be right" makes one controlling, fragile, and egotistical ("spoiled brat or bigot"), whereas flexibility earns a reputation for fairness and intelligence.',
          '4. Teaches us to listen — Many people focus solely on "litigation" and winning, with zero listening. Active (not passive) listening requires patience and impulse control, unlocking the information needed for smart, lucrative decisions.',
          '5. Teaches us patterns of behavior — Engaging conflict reveals how others think, communicate, and operate—providing predictability so we respect limits and know when/where to push without offending.',
          '6. Leads to solutions — Change is uncomfortable, tempting us to cling to outdated arrangements; staying "in development" makes conflict the backdoor to reinvention and innovation.',
          '7. Practice communication skills — Avoiding conflict out of fear breeds disingenuousness; engaging it develops self-control, patience, intelligence, authenticity, and readiness for surprise.',
          '8. Helps us to set limits — Conflict clarifies "where we start and they stop," teaching us when to back off and when to ask others to respect our boundaries and mutuality.',
          '9. Practice emotional control — Remaining calm and using the fewest, clearest words—while staying firm and flexible—proves self-control so others can trust our intentions.',
          '10. Allows us to differentiate ourselves — Differentiation is the capacity to speak our truth and perspective clearly while remaining engaged with those who disagree—the foundation of emotional health and successful communication.',
        ],
      },
    ],
    concreteExamples: [
      'Constructive Conflict ("Creation With"): Two co-founders clash over product pricing; by actively listening and sharing data, they invent a tiered pricing plan neither had thought of alone.',
      'Violence ("Power Over"): A parent or boss silences disagreement with insults or threats ("Because I said so, or else"); compliance occurs outwardly, but trust is fractured.',
    ],
    examTraps: [
      'Violence is NOT only physical hitting—Nordien explicitly includes emotional, verbal, institutional, and structural actions/policies that diminish or dominate.',
      'Differentiation (Benefit #10) does NOT mean cutting off people who disagree; it means stating your truth clearly WHILE remaining engaged with them.',
    ],
    examFocus: [
      'Memorize Christine (2016): Violence = "power over" / unconditional rejection vs. Constructive conflict = "creation with" / unconditional respect.',
      'Memorize Nordien’s multi-domain definition of violence and Shah’s (2017) "co-creation of new solutions."',
      'Know all 10 of Sherrie Campbell’s benefits and the closing line: "The ultimate goal of conflict is resolution."',
    ],
    keyTakeaways: [
      'Conflict is an inevitable expression of diversity and unmet needs; violence is a destructive "power over" response.',
      'Constructive conflict relies on "creation with" and unconditional respect for autonomy.',
      'Engaging conflict constructively teaches listening, boundaries, flexibility, emotional control, innovation, and differentiation.',
    ],
    references: [
      'Campbell, S. "The 10 benefits of conflict" (Entrepreneur).',
      'Castro & Galace (2010); Christine (2016); Divya Shah (2017); Jasmin Nordien.',
    ],
  },
  {
    id: 'm3-l3',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 3,
    title: 'Levels of Conflict & Interpersonal Power',
    sourcePages: 'Page 116',
    readMinutes: 7,
    objectives: [
      'Identify and differentiate the four primary levels of conflict.',
      'Distinguish the three basic types of intrapersonal conflict.',
      'Classify the five sources of interpersonal power (Hellriegel & Slocum, 2010).',
    ],
    summaryLead:
      'Conflict manifests across four social levels—intrapersonal, interpersonal, intragroup, and intergroup—driven internally by motivational dilemmas and interpersonally by five distinct bases of power.',
    diagramId: 'levels-and-power',
    diagramCaption:
      'Four nested levels of conflict paired with the three intrapersonal dilemmas and five bases of interpersonal power.',
    sections: [
      {
        heading: 'The Four Levels of Conflict',
        paragraphs: [
          'Peace practitioners classify conflicts by scale to diagnose whether an issue requires inner self-clarity, one-on-one dialogue, team facilitation, or inter-community diplomacy:',
        ],
        table: {
          title: 'Four Levels of Conflict',
          headers: ['Level', 'Arena of Conflict', 'Typical Peacebuilding Focus'],
          rows: [
            ['1. Intrapersonal', 'Within an individual', 'Clarifying personal values, weighing competing goals, managing inner stress or cognitive dissonance.'],
            ['2. Interpersonal', 'Between two or more individuals', 'Direct communication, "I" messages, active listening, and managing interpersonal power dynamics.'],
            ['3. Intragroup', 'Within a group (family, team, organization)', 'Clarifying group roles, leadership fairness, resource allocation, and internal consensus.'],
            ['4. Intergroup', 'Between distinct groups (clans, factions, nations)', 'Structured mediation, addressing historical grievances, structural equity, and multi-track diplomacy.'],
          ],
        },
      },
      {
        heading: 'A. Three Basic Types of Intrapersonal Conflict',
        paragraphs: [
          'Drawing from Hellriegel & Slocum (2010), internal decision-making conflict takes three classic forms depending on whether the options carry positive or negative expected outcomes:',
        ],
        table: {
          title: 'Intrapersonal Motivational Dilemmas',
          headers: ['Type', 'Textbook Definition', 'Concrete Example'],
          rows: [
            [
              'a. Approach–Approach Conflict',
              'An individual must choose among alternatives, each of which is expected to have a positive outcome.',
              'Choosing between two dream university scholarships or two exciting job offers.',
            ],
            [
              'b. Avoidance–Avoidance Conflict',
              'An individual must choose among alternatives, each of which is expected to have a negative outcome.',
              'Being forced to accept either a 30% salary cut or immediate layoff; choosing between two painful medical procedures.',
            ],
            [
              'c. Approach–Avoidance Conflict',
              'An individual must decide whether to do something that has both positive and negative outcomes.',
              'Taking a lucrative overseas promotion (positive) that separates you from your family for years (negative).',
            ],
          ],
        },
      },
      {
        heading: 'B. Five Sources of Interpersonal Power (Hellriegel & Slocum, 2010)',
        paragraphs: [
          'Whenever individuals interact, asymmetries in influence shape how conflict unfolds. Organizational behavior identifies five distinct sources of interpersonal power:',
        ],
        table: {
          title: 'Five Bases of Interpersonal Power',
          headers: ['Source of Power', 'Textbook Definition', 'Effect on Conflict Dynamics'],
          rows: [
            [
              'a. Reward Power',
              'An individual’s ability to influence others’ behaviors by rewarding them.',
              'Motivates short-term compliance via incentives (grades, bonuses, favors), but may breed transactional dependency.',
            ],
            [
              'b. Coercive Power',
              'An individual’s ability to influence others’ behaviors by punishing them.',
              'Relies on fear, threats, or sanctions ("power over"); frequently provokes resentment, hidden resistance, or retaliation.',
            ],
            [
              'c. Legitimate Power',
              'A manager’s ability to influence subordinates’ behavior because of the manager’s formal position in the organization.',
              'Effective for enforcing clear institutional rules, though formal rank alone rarely heals relational distrust.',
            ],
            [
              'd. Expert Power',
              'An individual’s ability to influence others’ behaviors because of recognized competencies, talents, or specialized knowledge.',
              'Earns high credibility in technical or mediation disputes regardless of formal rank.',
            ],
            [
              'e. Referent Power',
              'An individual’s ability to influence others’ behaviors as a result of being respected, admired, or liked.',
              'Central to moral leadership and traditional elders in peacebuilding—persuades through trust and character.',
            ],
          ],
        },
      },
    ],
    concreteExamples: [
      'Intragroup vs. Intergroup: A disagreement between two committees inside the same student council is intragroup; a clash between two rival fraternities or two barangays is intergroup.',
      'Expert vs. Legitimate Power: A newly hired IT specialist has low Legitimate Power but high Expert Power during a cybersecurity crisis.',
    ],
    examTraps: [
      'Avoidance–Avoidance involves TWO negative alternatives; Approach–Avoidance involves ONE alternative that mixes positive and negative outcomes.',
      'Do not confuse Legitimate Power (formal title/position) with Expert Power (specialized skill/knowledge) or Referent Power (admiration/liking).',
    ],
    examFocus: [
      'Memorize all 4 levels in order: Intrapersonal, Interpersonal, Intragroup, Intergroup.',
      'Know the exact wording for Approach–Approach, Avoidance–Avoidance, and Approach–Avoidance.',
      'Memorize all 5 interpersonal power sources from Hellriegel & Slocum (2010): Reward, Coercive, Legitimate, Expert, Referent.',
    ],
    keyTakeaways: [
      'Conflict scales across four nested levels from internal dilemmas up to intergroup clashes.',
      'Intrapersonal conflict depends on positive vs. negative outcome combinations across choices.',
      'Interpersonal power operates through Reward, Coercive, Legitimate, Expert, and Referent bases.',
    ],
    references: [
      'Hellriegel, D. & Slocum, J. (2010). Organizational Behavior (13th ed.). Cengage Learning, Inc.',
    ],
  },
  {
    id: 'm3-l4',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 4,
    title: 'Causes of Conflict & Nonviolent Action',
    sourcePages: 'Pages 117–126',
    readMinutes: 14,
    objectives: [
      'Discuss conflict through personal dimensions (human needs & cultural values) and structural dimensions.',
      'Enumerate and classify stereotypes, prejudices, discrimination, laws on discrimination, and Iris Young’s five types of oppression.',
      'Explain nonviolent direct action (Gene Sharp’s 198 methods & 4 mechanisms) and tolerance education (UNESCO, 1995).',
    ],
    summaryLead:
      'Studying the root causes of conflict shows where intervention must begin: personal dimensions (emotions, unmet biological/psychological needs, sacred cultural values) intertwined with structural dimensions (laws, ownership, power inequality), compounded by stereotypes, prejudice, discrimination, and oppression.',
    diagramId: 'oppression-and-nonviolence',
    diagramCaption:
      'Escalation chain from cognitive Stereotype to affective Prejudice, behavioral Discrimination, systemic Oppression—countered by Nonviolent Direct Action.',
    extraDiagrams: [
      {
        diagramId: 'causes-emergence-spiral',
        caption:
          'Illustration of the Causes and Emergence of Conflicts: Sequence of events (p. 119) — concentric progression from Causes & Conditions favourable to conflict through Tensions, Incident, and Conflict.',
      },
    ],
    sections: [
      {
        heading: 'Personal Dimension: Emotions, Human Needs & Cultural Values',
        paragraphs: [
          'The Danish Centre for Conflict Transformation explains that most conflicts are embedded within personal and structural dimensions. The Personal Dimension is the root cause of many conflicts: people are driven by strong emotions and fears around identity, loyalties, rejection, and self-esteem ("Do people recognize my worth?", "Am I being left out?"). Psychological conflicts over power, belonging, friendship, methods, or unmet personal needs are often fought out symbolically over material things, making them hard to untangle.',
          'Human Needs Theory stresses that basic needs are universal across time, race, and culture: biological needs (food, water, shelter) and complex psychological/growth needs (safety, security, self-esteem, personal fulfillment, freedom of choice, cultural recognition, civil participation, and distributive justice). When immediate human needs go unmet, deep frustration builds, driving instability and conflict.',
          'Personal causes also intertwine with Cultural Values—ideology, religion, moral, aesthetic, and political beliefs defining right and wrong. Because challenges to our values feel like challenges to our very selves, we react with deep-seated defensiveness. Values cannot simply be "compromised" like money, though they evolve over time; actual value differences only erupt into conflict when values are imposed on others or people are barred from practicing their own beliefs. Dealing with value conflicts requires mutual acknowledgment, open dialogue, appreciative inquiry, and non-violent communication.',
        ],
      },
      {
        heading: 'Structural Dimension & Sequence of Emergence',
        paragraphs: [
          'The Structural Dimension is the external framework surrounding us—legislation, ownership rules, and organizational structures—caused by unequal distribution of power and resources, time constraints, destructive interaction patterns, and unfavorable geographic/environmental conditions (e.g., illegitimate government, lack of political participation, unequal economic opportunities, poor governance, unequal access to natural resources).',
          'Because disputing individuals cannot rewrite national structures alone, resolving localized conflicts illuminates structural flaws that citizens must address through grassroots movements and democratic participation. Conflicts emerge along a clear sequence: Underlying Conditions → Growing Tensions → Conflict Incident.',
        ],
      },
      {
        heading: '1. Stereotype & 2. Prejudice',
        paragraphs: [
          'A Stereotype is a negative opinion about a person or group based on incomplete knowledge—a false or misleading generalization held largely immune to counter-evidence (Blum, 2004). Emily Ramirez (2017) identifies 8 types: Religious, Political, Racial, Class, Country, Gender, Sex, and Physical stereotypes. All stereotypes are harmful because they cause: (1) Not seeing group members as individuals, (2) Blindness to internal variety within the group, and (3) Moral distancing; their severity also depends on explicit content, historical associations, and cultural meaning. Pettigrew (1997) proved that the best way to dismantle stereotypes is continual counter-evidence through sustained, positive intergroup contact.',
          'Prejudice is a negative feeling or attitude toward a person or group lacking basis in experience or reason (Allport, 1958). Once equated solely with racism, prejudice now encompasses eight recognized forms:',
        ],
        table: {
          title: 'Eight Types of Prejudice in FPE 101',
          headers: ['Type of Prejudice', 'Module Definition & Citation'],
          rows: [
            ['Racism', 'Belief that one’s own cultural or racial heritage is innately superior to others, lacking respect for "different" races.'],
            ['Sexism', 'A system of attitudes, actions, and institutional structures subordinating women based on sex (McGinnis & Oehlberg, 1991).'],
            ['Heterosexism', 'Negative attitudes directed toward lesbians and gay men.'],
            ['Classism', 'Distancing from and perceiving the poor as "the other" (Lott, 1995).'],
            ['Linguicism', 'Negative attitudes members of dominant language groups hold against non-dominant language groups (Chen-Hayes, Chen & Athar).'],
            ['Ageism', 'Negative attitudes held against the young or the elderly.'],
            ['"Looksism"', 'Prejudice against those who do not measure up to set standards of beauty—usually harming the overweight, undersized, and dark-skinned (Nario-Galace, 2003).'],
            ['Religious Intolerance', 'Prejudice against followers of religions other than one’s own.'],
          ],
        },
      },
      {
        heading: '3. Discrimination & 4. Iris Marion Young’s Five Types of Oppression',
        paragraphs: [
          'Discrimination refers to negative actions toward a social group manifested in avoidance, aversion, or violence (Franzoi, 1986)—converting stereotypical beliefs and prejudicial feelings into harmful deeds. Prescott (2017) defines it as making derogatory or exclusive distinctions that produce inequality of opportunity, listing 18 common types: racism, xenophobia, homophobia, machismo, nationality/ethnic origin, sexual orientation, gender, age, culture, social class, wage, religious, linguistic, ideological, workplace discrimination against women, maternity discrimination, school/educational discrimination, economic distribution discrimination, and disability/illness discrimination. Key legal protections cited in the module include the Discrimination Act of 1991 and CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women).',
          'Oppression is the exercise of tyranny by a ruling group—reducing others’ potential to be fully human by denying language, education, and opportunity through embedded unquestioned norms, habits, and restrictive barriers. Iris Marion Young classifies five faces of oppression:',
        ],
        table: {
          title: 'Iris Marion Young’s Five Types of Oppression',
          headers: ['Type of Oppression', 'Definition & Module Illustration'],
          rows: [
            ['a. Exploitation', 'Using people’s labor to produce profit while failing to compensate them fairly (e.g., sweatshop workers; African miners forced to rent tools daily and ending up in debt if nothing is found).'],
            ['b. Marginalization', 'Confining a group to a lower social standing or outer edge of society—exclusion even from labor (e.g., Australian Aboriginal communities pushed off homelands as white cities expanded).'],
            ['c. Powerlessness', 'Linked to Marx’s socialism ("haves" vs. "have-nots"): dominated groups take orders, rarely give them, lack capacity development and decision-making power, and abstain from voting believing participation means nothing.'],
            ['d. Cultural Imperialism', 'Establishing the ruling class’s culture, religion, and language as the society-wide norm (e.g., dominant Anglo/Judeo-Christian norms and English superiority looking down on minority languages).'],
            ['e. Violence', 'The most visible form of oppression: living under threat of random, unprovoked attacks, hate crimes, or sexual violence meant to damage or humiliate—rooted heavily in xenophobia (irrational fear of the foreign/strange).'],
          ],
        },
      },
      {
        heading: 'Other Everyday Causes of Conflict',
        paragraphs: [
          'Beyond structural oppression, interpersonal and community disputes frequently stem from eight direct behavioral and perceptual triggers:',
        ],
        bullets: [
          '1. Misunderstanding, misperception, and miscommunication (mistaking intentions or failing to transmit ideas clearly).',
          '2. Gaps between expectations and results (promised outcomes failing to materialize).',
          '3. Incompatibility of ideas, opinions, and beliefs.',
          '4. Incompatibility of values and cultural practices.',
          '5. Competition over scarce material resources.',
          '6. Desire for revenge ("getting back" at another).',
          '7. Need for attention and appreciation (withdrawn or denied recognition).',
          '8. Unacceptable Attitudes & Behaviours: arrogance and coercion, intolerance, self-centeredness and pride, meddling, lying and cheating, nagging, and defamation / "character assassination."',
        ],
      },
      {
        heading: 'Dealing with Dimensions of Conflict: Nonviolent Action & Tolerance',
        paragraphs: [
          'Nonviolent direct action persuades through protest, noncooperation, and intervention without physical violence. It liberates victims from silence and helplessness (as when men, women, and children in Chile mobilized nonviolently to topple dictatorship) and wins global moral support (as when worldwide outrage over British troops whipping peaceful Indian protesters hastened India’s independence). Gene Sharp (2005) documented 198 methods across three tactical families and four mechanisms of change.',
          'UNESCO (1995) defines Tolerance as the respect, acceptance, and appreciation of rich cultural diversity—the foundation of democracy and human rights. Teaching tolerance requires six daily commitments: (1) examine your own biases (avoid favoring wealthier/attractive students); (2) use inclusive, non-discriminating language ("human" not "man", "Blacks" not "Negroes", "elderly" not "old", "heavy" not "fat"); (3) treat all students fairly regardless of sex or status; (4) celebrate diversity as enriching ("fruit salad" analogy where distinct fruits create a delicious whole); (5) display diverse racial/physical traits in classroom visuals; and (6) guide student reflection (Stern-LaRosa & Betmann, 2000; Teaching Tolerance Project, 1991) that skin color or hair texture never determines heart or friendship, people are individuals not group stereotypes, and healthy self-concept never grows from devaluing others.',
        ],
        bullets: [
          'Sharp’s 3 Method Categories: (1) Nonviolent Protest & Persuasion (petitions, banners, posters, lobbying, prayer rallies, vigils); (2) Nonviolent Noncooperation (consumer boycotts, general strikes, civil disobedience); (3) Nonviolent Intervention (direct challenges disrupting opponent’s normal operations).',
          'Sharp’s 4 Mechanisms of Change: Conversion (opponent genuinely adopts actionists’ view) · Accommodation (opponent agrees to demands pragmatically) · Nonviolent Coercion (opponent’s power sources are removed) · Disintegration (opponent’s power structure collapses completely).',
        ],
      },
    ],
    concreteExamples: [
      'Office Space Dispute (Personal vs. Instrumental): Two colleagues arguing over a desk appear to fight over square footage, yet the deeper driver is perceived justice, recognition, or power.',
      'India & Chile Nonviolent Struggle: Disciplined refusal to retaliate physically exposed state brutality and mobilized international and domestic pressure.',
    ],
    examTraps: [
      'Distinguish Stereotype (cognitive belief/generalization — Blum), Prejudice (negative feeling/attitude — Allport), and Discrimination (overt action/omission — Franzoi/Prescott).',
      'In Young’s 5 Faces, Marginalization is described as "in some ways worse than exploitation" because society refuses to use marginalized people even for labor.',
      'In Sharp’s mechanisms, Nonviolent Coercion removes the ruler’s power sources even while the ruler still wishes to resist; Disintegration dissolves their power altogether.',
    ],
    examFocus: [
      'Know Danish Centre’s Personal vs. Structural dimensions + Human Needs (food/water/shelter vs. safety/self-esteem/identity/justice).',
      'Memorize all 8 Prejudice types, Young’s 5 Oppression types, Pettigrew’s Intergroup Contact, Sharp’s 198 methods/4 mechanisms, and UNESCO’s inclusive language examples.',
    ],
    keyTakeaways: [
      'Personal needs, non-negotiable values, and unfair structures intertwine in nearly every conflict.',
      'Stereotype → Prejudice → Discrimination → Oppression form an escalating chain of harm.',
      'Gene Sharp’s nonviolent direct action transforms oppressive structures while UNESCO tolerance education reforms personal attitudes.',
    ],
    references: [
      'Blum (2004); Ramirez (2017); Pettigrew (1997); Allport (1958); Franzoi (1986); Prescott (2017); Iris Young; Gene Sharp (2005); UNESCO (1995); Castro & Galace (2010).',
    ],
  },
  {
    id: 'm3-l5',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 5,
    title: 'ABC of Conflict',
    sourcePages: 'Pages 127–128',
    readMinutes: 6,
    objectives: [
      'Define conflict analysis and explain why it is the cornerstone of a conflict-sensitive approach.',
      'Discuss the Attitude, Behavior, and Context components of the ABC Conflict Triangle.',
      'Analyze a conflict from each major group’s perspective using the three ABC diagnostic questions.',
    ],
    summaryLead:
      'Conflict analysis systematically studies a conflict’s profile, causes, actors, and dynamics; Galtung’s ABC Triangle reveals how visible violent Behavior (B) grows out of hidden Attitudes (A) and political-economic Context (C).',
    diagramId: 'abc-triangle',
    diagramCaption:
      'Galtung’s ABC Conflict Triangle showing bidirectional interaction among Attitude (A), Behavior (B), and Context/Contradiction (C).',
    sections: [
      {
        heading: 'What Is Conflict Analysis & the ABC Triangle?',
        paragraphs: [
          'Conflict analysis is the process of examining and understanding the reality of a conflict from multiple perspectives through systematic study of its profile, causes, actors, and dynamics. Without sound analysis, peace workers cannot practice conflict sensitivity and risk unintentionally worsening tensions.',
          'The ABC of Conflict (Schilling, 2012; Rychar & Mason, 2005, based on Johan Galtung) is a triangular assessment tool mapping Attitude, Behavior, and Context. Violent behaviors we observe visibly always have roots in internal attitudes and surrounding political-economic structures. Crucially, practitioners must complete ONE separate triangle for EACH major group involved in the conflict so every side’s fears, tactics, and structural pressures are captured.',
        ],
        table: {
          title: 'The Three Corners of the ABC Conflict Triangle',
          headers: ['Corner', 'Definition', 'Module Examples'],
          rows: [
            [
              'A — Attitude',
              'Internal psychological states, beliefs, fears, and perceptions held toward the conflict and other parties.',
              'Fear of losing power, resentment about historical wrongs, negative stereotypes, ethnic or religious hatred.',
            ],
            [
              'B — Behavior',
              'Visible actions, tactics, and conduct displayed by conflicting parties.',
              'Riots, bombings, imprisonment, denial of human rights (or constructive dialogue and cooperation).',
            ],
            [
              'C — Context (Contradiction)',
              'Political, economic, legal, and environmental conditions creating incompatible interests.',
              'Unjust land ownership, lack of jobs/opportunities, scarce natural resources, unequal distribution.',
            ],
          ],
        },
      },
      {
        heading: 'Three Diagnostic Questions for Field Practitioners',
        paragraphs: [
          'After completing an ABC triangle for each party, practitioners apply three conflict-sensitive evaluation questions:',
        ],
        bullets: [
          '1. Behavior Impact: How will our work be affected by the behaviors we have identified? Will our activities affect any of the contextual factors driving the conflict?',
          '2. Attitude Perception: How will our staff and our work be perceived by each group, given the attitudes we have identified? How can our work restore relationships by addressing negative attitudes?',
          '3. Context Improvement: How can our work actively improve the contextual factors that are driving the conflict?',
        ],
      },
    ],
    concreteExamples: [
      'Completing two triangles in an irrigation dispute: Farmers’ triangle highlights Context (water shortage) + Attitude (fear of corporate takeover) + Behavior (canal blockade); Corporation’s triangle highlights Context (contracted quotas) + Attitude (distrust of community leaders) + Behavior (hiring armed guards).',
    ],
    examTraps: [
      'Do NOT complete just one single triangle for an entire war—the module explicitly instructs completing ONE triangle for EACH major group involved.',
      'Historical resentment and fear of losing power belong to Attitude (A), NOT Context (C); unjust land laws and job scarcity belong to Context (C).',
    ],
    examFocus: [
      'A = Attitude, B = Behavior, C = Context/Contradiction.',
      'Remember all 3 diagnostic questions linking our staff/work to Behavior, Attitude, and Context.',
    ],
    keyTakeaways: [
      'Visible violent behavior (B) is rooted in attitudes (A) and political-economic context (C).',
      'Analysts build separate ABC triangles for every major conflict party.',
      'Conflict-sensitive interventions ask how projects affect behaviors, perceptions/attitudes, and contextual drivers.',
    ],
    references: [
      'Schilling, K. (2012). Peacebuilding and Conflict Transformation: A Resource Book.',
      'Rychar, S. & Mason, S. (2005). Conflict Analysis Tools: Tip Sheet (SDC).',
    ],
  },
  {
    id: 'm3-l6',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 6,
    title: 'Conflict Tree Analysis',
    sourcePages: 'Pages 129–131',
    readMinutes: 7,
    objectives: [
      'Discuss the importance and goals of analyzing conflict causes and effects.',
      'Distinguish Structural Factors (Roots), Manifest Issues (Trunk), and Dynamic Factors (Branches/Leaves).',
      'Follow the six step-by-step instructions to construct a Conflict Tree (such as for Mindanao challenges).',
    ],
    summaryLead:
      'The Conflict Tree is a participatory visualizing and sorting tool using roots (structural causes), trunk (manifest core problem), and branches/leaves (dynamic factors and effects) to help groups agree on core priorities.',
    diagramId: 'conflict-tree',
    diagramCaption:
      'Conflict Tree anatomy mapping Structural Factors (Roots), Manifest Core Issue (Trunk), and Dynamic Effects (Branches & Leaves).',
    sections: [
      {
        heading: 'Visualizing Structural, Manifest, and Dynamic Factors',
        paragraphs: [
          'The Conflict Tree sorts issues into Causes (Roots), Core Problem (Trunk), and Effects (Branches/Leaves). Its goals are fourfold: (1) stimulate group discussion about causes and effects; (2) help teams reach consensus on the core problem; (3) assist decisions on intervention priorities; and (4) connect root causes directly to surface effects.',
          'It is especially suited for teams struggling to agree on what the central issue actually is, or needing to prioritize which aspect of a complex crisis to tackle first:',
        ],
        table: {
          title: 'Three Layers of the Conflict Tree',
          headers: ['Part of Tree', 'Factor Category', 'Time Horizon & Intervention Logic'],
          rows: [
            [
              'Roots',
              'Structural / "Static" Factors (Root Causes)',
              'The basic underlying "reasons" for conflict (e.g., unjust laws, structural poverty, Human Needs deficits). Slow to shift—yet if ignored, the conflict pops up again later. Domain of long-term development cooperation.',
            ],
            [
              'Trunk',
              'Manifest Issues (Core Problem)',
              'The central "topic" that conflict parties openly talk about and contest—linking deep structural roots to moving dynamic branches.',
            ],
            [
              'Branches & Leaves (moving in the wind)',
              'Dynamic Factors & Effects',
              'Communication style, escalation level, fear, unfair reactions, and relationship breakdown. Short time horizon with quick, unpredictable reactions; handled by diplomatic or multi-track interventions where "quick money is often more important than big money."',
            ],
          ],
        },
      },
      {
        heading: 'Step-by-Step Instructions (6 Participatory Steps)',
        paragraphs: [
          'Because placement of cards is partly subjective and evolves over time, facilitators emphasize dialogue rather than rigid "right/wrong" grading:',
        ],
        bullets: [
          'Step 1: Draw a picture of a large tree—showing roots, trunk, and branches—on a flipchart or poster sheet.',
          'Step 2: Distribute index cards so each participant writes a word/phrase or draws a symbol representing an important conflict factor.',
          'Step 3: Invite participants to attach cards to the Roots (root cause), Trunk (manifest core issue/topic), or Branches (dynamic factor/effect).',
          'Step 4: Facilitate group discussion on card placements to reach a shared snapshot of the conflict.',
          'Step 5: Have participants visualize their own conflict transformation efforts (e.g., drawing a bird or a worm) and place it on the tree next to the specific factors they are working on.',
          'Step 6: Discuss causal links between root causes and dynamic factors and agree on concrete priorities.',
        ],
      },
    ],
    concreteExamples: [
      'Module Sample Tree (p. 130 — Ethnic Alienation): Core Problem (Trunk) = "ETHNIC ALIENATION"; Causes (Roots) = "Corrupt political leaders", "Freedom & Equity", "Current constituencies", "Unequal development", and "Unjust Law"; Effects (Branches/Leaves) = "fear", "unfair representation", "looting", "hatred & suspicion", and "killing".',
      'Mindanao Conflict Tree: Roots = historical land dispossession & inequality; Trunk = contested autonomy & ancestral domain; Branches = displacement, trauma, & violent skirmishes.',
    ],
    examTraps: [
      'Do NOT confuse "static" Roots (slow-changing structural causes) with "moving" Leaves/Branches (fast-changing dynamic factors like escalation & communication).',
      'In Step 5, the bird or worm does NOT represent the enemy—it symbolizes YOUR OWN organization’s conflict transformation efforts on the tree!',
    ],
    examFocus: [
      'Roots = Structural/static causes (Human Needs Theory); Trunk = Manifest issue/topic; Leaves/Branches = Dynamic factors/effects.',
      'Know the exact 6 steps and why "quick money" matters for dynamic factors.',
    ],
    keyTakeaways: [
      'The Conflict Tree separates Structural Roots, Manifest Trunk, and Dynamic Branches.',
      'Ignoring structural roots guarantees conflicts will reappear after temporary branch-level fixes.',
      'Participatory card sorting builds consensus and locates where peacebuilders are intervening (bird/worm).',
    ],
    references: [
      'Schilling, K. (2012). Peacebuilding and Conflict Transformation: A Resource Book.',
      'Rychar, S. & Mason, S. (2005). Conflict Analysis Tools: Tip Sheet (SDC).',
    ],
  },
  {
    id: 'm3-l7',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 7,
    title: 'Navigating the Sea of Mindanao Conflict to Find Peace',
    sourcePages: 'Pages 132–136',
    readMinutes: 12,
    objectives: [
      'Analyze Mindanao’s "Land of Promise" economic paradox and tri-people diversity.',
      'Trace the complete historical conflict and peace timeline from 1450 through 2018 (RA 11054).',
      'Evaluate major peace agreements across administrations and ongoing challenges to lasting peace.',
    ],
    summaryLead:
      'Mindanao—home to 13 Moro, 18 Lumad, and 9+ migrant groups—combines extraordinary natural wealth with deep poverty rooted in colonial divide-and-rule and land resettlement, driving peace accords from the 1976 Tripoli Agreement to the 2014 CAB and 2018 Bangsamoro Organic Law.',
    diagramId: 'mindanao-timeline',
    diagramCaption:
      'Chronological arc of the Mindanao conflict and peace process from 1450 Sultanates to RA 11054 (2018).',
    sections: [
      {
        heading: 'A. Why "The Land of Promise"? Demographics, Wealth & Paradox',
        paragraphs: [
          'Covering approximately 10.2 million hectares with roughly 20 million inhabitants, Mindanao is home to the "tri-people": (a) 13 Islamized ethnic groups known as the Moro people; (b) 18 indigenous ethnic groups known as the Lumad; and (c) at least 9 migrant ethnic groups from Luzon and Visayas. Analysts view Mindanao through overlapping lenses—as a political/security insurgency or secessionist movement, a product of political greed, relative deprivation, and exclusionary political economy, and a religious identity tension between Islamic self-rule and Christian assimilation (Lara & Champain, 2009).',
        ],
        table: {
          title: 'Mindanao’s Economic Contribution vs. Poverty Paradox',
          headers: ['Philippine National Share Supplied by Mindanao', 'Socio-Economic & Conflict Reality'],
          rows: [
            ['100% of pineapple, rubber, and banana exports', 'Yet 13 of the 20 poorest provinces in the Philippines (MBN index)—including all former ARMM provinces—are in Mindanao.'],
            ['90% of plywood and lumber · 38.5% (2.6M ha) of forest', 'Decades of resource extraction benefited external elites/MNCs while local communities remained marginalized.'],
            ['63% (1 billion MT) of nickel · 48.3% (50.3M MT) of gold', 'Rich mineral reserves coexist with displacement, militarization, and weak local service delivery.'],
            ['65% of cattle & tuna · >50% of corn, fish, chicken · 25% of rice · 38% (3.73M ha) of farmlands', 'Agricultural abundance contrasts with land-grabbing grievances and unstable peace and order.'],
          ],
        },
      },
      {
        heading: 'B. Historical Conflict & Peace Timeline in Mindanao (1450–2008)',
        paragraphs: [
          'The module’s historical timeline traces how pre-colonial sovereignty gave way to centuries of division, resettlement, and armed resistance:',
        ],
        table: {
          title: 'Mindanao Historical Conflict Timeline (Complete Module Table, pp. 133–134)',
          headers: ['Time Period', 'Key Events & Turning Points'],
          rows: [
            ['1280 AD (Pre-Colonial)', 'Advent of Islam in the Philippines.'],
            ['1450', 'Sultanate in Sulu established.'],
            ['1619', 'Sultanate in Maguindanao established from the principalities of Maguindanao and Buayan.'],
            ['1521–1898 (Spanish Era)', 'Advent of Christianity; "divide and conquer" using Christianized natives versus the Moro; beginning of mutual prejudices and political/economic control.'],
            ['1636, 1645 & 1876', '1636: Simuay Treaty between Maguindanao Sultan Kudarat and Spain. 1645: Sulu–Spanish Treaty. 1876: Destruction of the Sulu fleet by the Spaniards.'],
            ['1898', 'Treaty of Paris (ceding the Philippines, including unconquered Moro areas, from Spain to the United States).'],
            ['1889–1945 (American Regime)', 'War vs. the Moro; Public School System; Public Land Act; Settlement Projects & Agricultural Colonies. July 1, 1902 Philippine Bill recognized distinctions among Moro, "pagan," and Christian Filipinos and adapted governance; 1903: Moro province recognized; 1907: Agusan province recognized; 1913: Act No. 2254 passed creating the Philippine Commission establishing agricultural colonies.'],
            ['1946–1971 (Philippine Republic)', 'Accelerated resettlement programs; land grabbing; Moro and Lumad pushed further away; politics control of settlers; subdivision of political territories.'],
            ['1972 (Marcos Dictatorship)', 'Martial Law; massacres (Wao, Jabidah, etc.); more settlements & MNCs/land grabbing; established the MNLF.'],
            ['1972–1977', '1972–1975 Moro–Filipino war; 1976 Tripoli Agreement (GPH and MNLF); 1977 splinters of MNLF and birth of the MILF.'],
            ['1986 Onwards', 'Continued elite/capitalist exploitation; marginalization of poor farmers/fisherfolk; persistent stereotyping & militarization; presence of other armed groups; Moro demands for right to self-determination; Lumad ancestral domain claims; volatile MILF–GRP talks; culture of poverty, illiteracy, and unstable peace & order.'],
            ['1989 · 1992 · 1996 · 1997', '1989: Organic Act for ARMM (RA 6734). 1992: National Unification Commission (NUC). 1996: Jakarta Agreement (GPH–MNLF peace accord). 1997: Creation of SPCPD.'],
            ['2000 & 2008', '2000: President Estrada declared All-out-war (ousted in 2001). 2008: MOA-AD Agreement with MILF not signed due to Supreme Court TRO → selected war in Lanao provinces.'],
          ],
        },
      },
      {
        heading: 'C. Highlights of Peacebuilding & Administration Accords (1976–2018)',
        paragraphs: [
          'Each Philippine administration pursued distinct legislative and diplomatic frameworks:',
        ],
        bullets: [
          '1976 Marcos — Tripoli Agreement (Dec 23, 1976) with MNLF: Envisioned autonomy in 13 provinces and 9 cities (Shari’ah courts, schools, administrative systems, Special Regional Security Force, Legislative Assembly, Executive Council). Followed by Proclamation 1628 (Mar 25, 1977) & PD 1618 creating a provisional government; April 1977 referendum approved 10 provinces divided into Regions IX and XII ("Divided Autonomy").',
          '1987–1989 Corazon Aquino — 1987 Constitution & RA 6734 (Aug 1, 1989): Reopened MNLF talks; enacted RA 6734 (Organic Act for ARMM). Plebiscite yielded ONLY 4 provinces: Lanao del Sur, Maguindanao, Sulu, and Tawi-Tawi.',
          '1992–1996 Fidel V. Ramos — Final Peace Agreement (Sept 2, 1996) with MNLF: Created Southern Philippines Council for Peace and Development (SPCPD), expanded ARMM (vision of 14 provinces & 9 cities), attracted UN/World Bank/USAID/JICA aid, and opened exploratory talks with MILF (General Cessation of Hostilities).',
          '1998–2010 Estrada & Arroyo: Estrada’s 2000 All-Out War halted talks until Gloria Macapagal Arroyo resumed negotiations, crafting the 2008 Memorandum of Agreement on Ancestral Domain (MOA-AD)—which failed after a Supreme Court TRO.',
          '2010–2016 Benigno Aquino III — Comprehensive Agreement on the Bangsamoro (CAB, 2014): Signed final political & normalization accord with the MILF, awaiting congressional enactment.',
          '2016–2018 Rodrigo Duterte — 6-Point Peace & Development Agenda + RA 11054 (2018): Enacted the Bangsamoro Organic Law (BOL, formerly BBL) establishing BARMM. Duterte’s 6 Points: (1) Meaningful CAB implementation with MILF; (2) Completion of remaining GPH–MNLF commitments; (3) Accelerated peace agreement with CPP/NPA/NDF; (4) Conclusion of peace processes with CPLA and RPMP-RPA-ABB; (5) Catch-up socio-economic development in conflict-affected areas; (6) Building a culture of peace and conflict sensitivity.',
        ],
      },
      {
        heading: 'Closing Reflection: Enduring Challenges',
        paragraphs: [
          'The lesson closes with four guiding questions: Is lasting peace possible? How can we truly coexist harmoniously with respect and tolerance? How do we overcome social and development barriers (injustice, poverty, health)? And how do we counter stereotypes, prejudices, discrimination, and oppression?',
        ],
      },
    ],
    concreteExamples: [
      'Divided Autonomy (1977): Instead of one unified 13-province autonomous region envisioned in Tripoli, PD 1618 / Proc. 1628 split 10 approving provinces into Regions IX and XII.',
      'From CAB to BARMM: The 2014 CAB (Aquino) laid the political and decommissioning roadmap, while RA 11054 (2018, Duterte) provided the statutory organic law.',
    ],
    examTraps: [
      'Tripoli Agreement (1976) = MNLF under Marcos; Final Peace Agreement (1996) = MNLF under Ramos; MOA-AD (2008) & CAB (2014) = MILF.',
      'RA 6734 (1989) created ARMM with only 4 provinces (Lanao del Sur, Maguindanao, Sulu, Tawi-Tawi) after the plebiscite.',
      'Do not confuse the Tri-People counts: 13 Moro groups, 18 Lumad groups, 9+ migrant groups.',
    ],
    examFocus: [
      'Memorize Mindanao’s key stats: 10.2M ha, ~20M pop, 13 Moro / 18 Lumad / 9+ migrant, 13 of 20 poorest provinces.',
      'Memorize exact dates & laws: 1450 Sulu Sultanate, 1902 Philippine Bill, 1976 Tripoli, 1989 RA 6734 (ARMM), 1996 FPA (SPCPD), 2000 All-out War, 2008 MOA-AD TRO, 2014 CAB, 2018 RA 11054 (BOL).',
      'Know all 6 points of Duterte’s Peace and Development Agenda.',
    ],
    keyTakeaways: [
      'Mindanao’s natural abundance coexists with deep structural poverty rooted in colonial and post-war land policies.',
      'Both the MNLF and MILF tracks shaped modern autonomy from Tripoli (1976) and ARMM (1989) to the CAB (2014) and BOL (2018).',
      'Lasting peace requires pairing political autonomy with socio-economic catch-up and anti-prejudice transformation.',
    ],
    references: [
      'Lara, Jr. & Champain (2009); Panagtagbo sa Kalinaw Manual; UP CIDS & British Embassy (2003).',
    ],
  },
  {
    id: 'm3-l8',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 8,
    title: 'Dimensions of Violence',
    sourcePages: 'Pages 137–144',
    readMinutes: 11,
    objectives: [
      'Define violence across behavioral, psychological, Marxist structural, and WHO perspectives.',
      'Explain Johan Galtung’s Triangle of Violence (Direct, Structural, and Cultural) and academic debates on structural violence.',
      'Examine the Toh Swee-Hin & Virginia Cawagas Typology of Violence across interpersonal, community, national, and global levels.',
    ],
    summaryLead:
      'Violence is a multi-level process—not a static entity—spanning Galtung’s interconnected triangle of Direct/Personal acts, Structural social injustice, and Cultural justifications, alongside Ecological harm.',
    diagramId: 'violence-triangle',
    diagramCaption:
      'Galtung’s Triangle of Violence connecting Direct/Personal, Indirect/Structural, and Cultural Violence.',
    sections: [
      {
        heading: 'Sixteen Key Perspectives on the Nature of Violence',
        paragraphs: [
          'Understanding violence as a dynamic, coexisting process requires looking beyond simple physical blows. The module synthesizes 16 foundational statements:',
        ],
        bullets: [
          '1–3: Intentional physically aggressive behavior; physical/verbal force compelling action against one’s will; destructive power that belittles dignity out of greed to exploit and overpower.',
          '4 (WHO): Intentional use of physical force or power, threatened or actual, against oneself, another, or a group/community resulting in (or likely to result in) injury, death, psychological harm, mal-development, or deprivation.',
          '5–8: Deliberate injury (assault, legal intervention, self-harm); linked to perceived aggressor–victim framing (defensive force is often not perceived as "violent"); used worldwide as a tool of manipulation; varies across human perception.',
          '9–10 (Karl Marx): Violence is unskillful while nonviolence is virtuous; unlike narrow physical definitions, Karl Marx showed violence can reside in social conditions and institutions pervading political/social life—turning violence into a structural principle.',
          '11–12: Action, words, attitudes, structures, or systems causing physical, psychological, social, or environmental damage; "anything avoidable that hinders human self-realization."',
          '13–16: Racism fabricates devaluing traits to legitimize violence; every attempt to legitimize violence denies equal human dignity; often pursued as an antidote to shame or defense of manhood/honor; in minimum definitions, "war" is organized military aggression and "peace" is merely the absence of war.',
        ],
      },
      {
        heading: 'Johan Galtung’s Triangle of Violence',
        paragraphs: [
          'Galtung’s three dimensions—Direct (Personal), Indirect (Structural), and Cultural—are dependent on one another and appear together. Violence can enter at any corner and transfer to the other two, as illustrated in ethnic cleansing: (1) Direct violence = direct attack/massacre; (2) Structural violence = death by avoidable causes like starvation/malnutrition; (3) Cultural violence = treating the killing of a group as good or remaining indifferent to their homelessness.',
        ],
        table: {
          title: 'Detailed Breakdown of Galtung’s Three Forms of Violence',
          headers: ['Dimension', 'Core Mechanism & Characteristics', 'Textbook Examples & Notes'],
          rows: [
            [
              '1. Direct / Personal Violence',
              'Visible aggressive behavior with a clear subject (offender) and object (victim); physically injures people or damages property.',
              '(a) Domestic violence (used by men to maintain domination and block women’s education/work—reproducing structural violence); (b) Rape (maintains male supremacy inequalities); (c) War and civil riots.',
            ],
            [
              '2. Indirect / Structural Violence',
              'Avoidable restriction of basic human needs below what is potentially possible. Impersonal, embedded in social/political structures and unequal power; synonymous with social injustice. (Note: Critics argue this broad definition inflates the word "violence.")',
              'Contrast: "When one husband beats his wife there is personal violence, but when one million husbands keep one million wives in ignorance there is structural violence." Examples: (a) global trade inequality/starvation; (b) G7/GATT/IMF policies; (c) US racial inequality rooted in slavery; (d) industrial pollution flooding small islands; (e) marginalizing laws; (f) imbalanced health systems; (g) poor roads blocking clinics/schools.',
            ],
            [
              '3. Cultural Violence',
              'Introduced by Galtung in the 1990s: aspects of culture (religion, law, ideology, science, flags, Stars & Stripes, Hammer & Sickle, hymns, military parades, speeches) used to justify or legitimate direct or structural violence. Crucially: there are NO "violent cultures."',
              'Global: Culturally accepted denial of women’s voting/inheritance/equal wages; media glorification of violence; Female Genital Mutilation. Cameroon examples: witchcraft post-mortems on corpses; keeping mortal remains inside homes; women forbidden to stand before the Fon, eat gizzard, or become heir apparent.',
            ],
          ],
        },
      },
      {
        heading: 'Toh Swee-Hin & Virginia Cawagas Typology Matrix',
        paragraphs: [
          'Adapted by Navarro-Castro & Galace (2010), this matrix classifies four forms of violence across four concentric levels:',
        ],
        table: {
          title: 'Typology of Violence Across Levels',
          headers: ['Form of Violence', 'Interpersonal', 'Community', 'National', 'Global'],
          rows: [
            ['Direct / Physical', 'Suicide, drug abuse', 'Domestic violence, violent crimes', 'Human rights abuses, civil war', 'Conventional war, nuclear war'],
            ['Structural (Economic / Political)', 'Powerlessness', 'Local inequalities, poverty, hunger', 'National inequalities, poverty, hunger', 'Global inequalities, poverty, hunger'],
            ['Socio-Cultural / Psychological', 'Alienation, low self-esteem, anxiety', 'Prejudice/enemy images, cultural domination, racism, sexism, religious intolerance', 'Prejudice/enemy images, cultural domination, racism, sexism, religious intolerance', 'Prejudice/enemy images, cultural domination, racism, sexism, religious intolerance'],
            ['Ecological', 'Overconsumption, pollution', 'Overconsumption, pollution', 'Overconsumption, pollution, chemical/biological warfare, nuclear radiation', 'Overconsumption, pollution, chemical/biological warfare, nuclear radiation'],
          ],
        },
      },
    ],
    concreteExamples: [
      'Industrial Climate Violence: High-energy industrial nations drive global warming, melting polar ice and flooding small islands—threatening residents’ survival without firing a single gun (Structural Violence).',
      'Domestic Violence Cycle: Direct physical battery enforces women’s exclusion from work and education, thereby reproducing Structural Violence.',
    ],
    examTraps: [
      'Galtung explicitly warns there are NO "violent cultures"—only aspects of culture (flags, speeches, discriminatory customs) used to legitimize violence.',
      'Be aware of the academic critique noted in the module: Galtung’s structural violence concept is widely praised for exposing global injustice, yet criticized by some scholars for inflating the definition of violence.',
    ],
    examFocus: [
      'Memorize Galtung’s structural violence definition ("avoidable restriction of basic human needs") and its synonym ("social injustice").',
      'Know the Ethnic Cleansing triad (massacre = direct, malnutrition = structural, indifference/approval = cultural).',
      'Remember Ecological violence spans all 4 levels in Toh Swee-Hin & Cawagas’s conceptual map.',
    ],
    keyTakeaways: [
      'Violence operates across Direct (visible actor), Structural (impersonal injustice), and Cultural (legitimizing norms) corners.',
      'Cultural violence does not physically kill, but persuades societies to tolerate or celebrate direct and structural harm.',
      'Toh Swee-Hin & Cawagas integrate Ecological harm alongside physical, structural, and socio-cultural violence.',
    ],
    references: [
      'Navarro-Castro, L. & Galace, J. (2010). Peace Education: A Pathway to Peace.',
      'Schilling, K. (2012). Peacebuilding and Conflict Transformation: A Resource Book.',
    ],
  },
  {
    id: 'm3-l9',
    moduleId: 3,
    moduleTitle: 'Module 3: Understanding Conflict and Violence',
    lessonNumber: 9,
    title: 'Violent Extremism & Radicalization',
    sourcePages: 'Pages 145–149',
    readMinutes: 9,
    objectives: [
      'Define extremism, violent extremism, terrorism (UNSC Res. 1566), and radicalization.',
      'Explain why Push Factors, Pull Factors, and Contextual Factors combine across six drivers of radicalization.',
      'Identify the eight behavioral signs and symptoms of indoctrination toward extreme violence.',
    ],
    summaryLead:
      'Violent extremism refers to ideologically, religiously, or politically motivated violence that refuses pluralism and targets a demonized enemy—fueled by Push, Pull, and Contextual factors across six systemic drivers.',
    diagramId: 'extremism-drivers',
    diagramCaption:
      'Converging Push, Pull, and Contextual factors fueling the six drivers of radicalization toward violent extremism.',
    sections: [
      {
        heading: 'Terminology & UN Practical Approach',
        paragraphs: [
          'Because defining "terrorism" and "violent extremism" legally remains the prerogative of UN Member States—and translation across languages introduces cross-cultural nuances—both the UN Global Counter-Terrorism Strategy and the UN Secretary-General’s Plan of Action to Prevent Violent Extremism adopt a practical operational approach grounded in human rights law.',
        ],
        table: {
          title: 'Key Terms: Extremism, Violent Extremism, Terrorism, and Radicalization',
          headers: ['Concept', 'Textbook Definition & Key Nuances'],
          rows: [
            [
              'Extremism',
              'Literally, "belief in and support for ideas very far from what most people consider correct or reasonable." Inherently subjective depending on who defines the norm; radical thought that stays lawful and nonviolent may be acceptable.',
            ],
            [
              'Violent Extremism',
              'Beliefs and actions supporting or using ideologically, religiously, or politically motivated violence to impose exclusive views ("when you do not allow for a different point of view... and want to impose this view using violence if necessary"). Identifies an enemy as an object of hatred (e.g., Neo-Nazis, Ku Klux Klan, eco-terrorism, ISIL, Boko Haram).',
            ],
            [
              'Terrorism (UNGA A/RES/64/297 & UNSC Res. 1566 [2004])',
              'A form of violent extremism distinguished by the deliberate creation and exploitation of fear/terror as a means to an end. UNSC Res. 1566 sets 3 cumulative criteria: (1) Intent — criminal acts against civilians to cause death, serious injury, or hostages; (2) Purpose — provoking terror in the public or coercing a government/international body; (3) Specific Conduct — offences defined under international terrorism conventions.',
            ],
            [
              'Radicalization',
              'The process by which a person adopts extreme views or practices to the point of legitimizing violence. Specialists prefer "radicalization leading to violence" to protect lawful political dissent and free speech.',
            ],
          ],
        },
      },
      {
        heading: 'Push, Pull & Contextual Factors + Six Drivers of Radicalization',
        paragraphs: [
          'No single personal profile, speed of recruitment, or level of education reliably predicts vulnerability to radicalization. Instead, socio-economic, psychological, and institutional pressures converge across three factor groups and six drivers:',
        ],
        bullets: [
          'Push Factors: Marginalization, inequality, discrimination, persecution (or perception thereof), limited access to quality/relevant education, denial of civil liberties, and historical/environmental grievances.',
          'Pull Factors: Well-organized extremist groups with compelling narratives offering services, revenue/employment, grievance outlets, adventure/freedom, spiritual comfort, "a place to belong," and supportive networks.',
          'Contextual Factors: Fragile states, lack of rule of law, corruption, and rampant criminality.',
          'Driver 1 — Ideological: Selective misreading of religious or political texts (e.g., Salafi-Jihadi claims by Al-Qaeda, Daesh/ISIS, Al-Shabaab claiming victimization to build a global caliphate—claims strongly rejected by Islamic scholars worldwide as authoritarian power-seeking comparable to Stalinism or Nazism).',
          'Driver 2 — Socio-economic: Adverse economic conditions breeding frustration and powerlessness.',
          'Driver 3 — Political: Exclusion from representation, discrimination, misgovernance, and historical injustice narratives.',
          'Driver 4 — Personal: Search for status, meaning, identity, belonging, or a single theory explaining personal crises amid alienation, boredom, or low self-esteem.',
          'Driver 5 — Global / Geopolitical: Spillover of international interventions and foreign extremist financing (e.g., local backlash in Kenya over Middle East policies and AMISOM intervention against Al-Shabaab in Somalia).',
          'Driver 6 — Technological: Social media, blogs, chat rooms, affordable smartphones/data, borderless connectivity, and encrypted messaging enabling online propaganda, clandestine recruitment, and self-radicalization.',
        ],
      },
      {
        heading: 'Eight Signs & Symptoms of Indoctrination Toward Extreme Violence',
        paragraphs: [
          'Teachers, families, and communities watch for eight behavioral indicators (remembering no single sign is conclusive proof on its own):',
        ],
        bullets: [
          '1. Significant simultaneous behavioral change across ideology, social relations, and criminal activity.',
          '2. Keeping away from normal activities, family, and friends.',
          '3. Constant disagreement with friends and family over ideological views.',
          '4. Advocating violence or unlawful acts to advance particular ideologies or beliefs.',
          '5. Using discriminatory language while identifying and dehumanizing a blamed "enemy."',
          '6. Using the internet to view, download, and spread violent extremist materials among like-minded contacts.',
          '7. Making threats and promoting violence/crime on social platforms (Facebook, Twitter) while showing nervousness about security or law enforcement agencies.',
          '8. Downloading and sharing violent extremist literature, images, or video clips advocating illegal behavior.',
        ],
      },
    ],
    concreteExamples: [
      'Distinguishing Radicalism from Violent Extremism: Youth demanding peaceful constitutional reform may hold "radical" political views lawfully; they only cross into violent extremism when they reject pluralism and endorse violence to impose their view.',
    ],
    examTraps: [
      'Education level is NOT a reliable predictor of vulnerability—educated professionals can also be radicalized.',
      'Terrorism and Violent Extremism are NOT interchangeable: Terrorism is specifically distinguished by creating and exploiting fear/terror (UNSC Res. 1566).',
    ],
    examFocus: [
      'Memorize UNSC Resolution 1566 (2004) three cumulative criteria: Intent, Purpose, Specific Conduct.',
      'Know Push vs. Pull vs. Contextual factors, all 6 drivers, and all 8 indoctrination signs.',
    ],
    keyTakeaways: [
      'Violent extremism rejects differing views and legitimizes violence; terrorism weaponizes fear.',
      'Push grievances, Pull group rewards, and Contextual state fragility drive radicalization across six domains.',
      'Prevention combines human-rights governance, inclusive education, and attentive community monitoring.',
    ],
    references: [
      'UNESCO (2017). Preventing Violent Extremism Through Education: A Guide for Policy-Makers.',
      'ADEA. Prevention and Management of Emerging Forms of Violence: A Teacher’s Training Manual.',
    ],
  },
];
