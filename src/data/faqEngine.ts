import { GLOSSARY_TERMS } from './essaysGlossary';
import { LESSONS } from './lessons';
import { QUIZ_QUESTIONS } from './quizzes';
import { ModuleId } from '../types/study';

export interface FaqEntry {
  id: string;
  moduleId: ModuleId;
  lessonId: string;
  question: string;
  keywords: string[];
  answer: string;
  examTip?: string;
}

export interface ConversationContext {
  lastLessonId?: string;
  lastFaqId?: string;
  lastModuleId?: ModuleId;
  lastTopicTitle?: string;
}

export interface LocalAnswerResult {
  confidence: 'high' | 'medium';
  sourceType: 'extract' | 'summary' | 'faq' | 'glossary' | 'lesson' | 'followup';
  title: string;
  answer: string;
  examTip?: string;
  sourcePages?: string;
  lessonId: string;
  moduleId: ModuleId;
  faqId?: string;
  score: number;
}

export interface ConversationalLookupOutcome {
  match: LocalAnswerResult | null;
  suggestions: FaqEntry[];
}

export const FPE_FAQS: FaqEntry[] = [
  // =========================================================================
  // MODULE 3: UNDERSTANDING CONFLICT AND VIOLENCE
  // =========================================================================
  {
    id: 'faq-m3-conflict-etymology',
    moduleId: 3,
    lessonId: 'm3-l1',
    question: 'What is conflict (Latin root) and how do Coser, Deutsch, Pruitt & Rubin, and Glasl define it?',
    keywords: [
      'concept of conflict',
      'definition of conflict',
      'conflictus',
      'lewis coser',
      'morton deutsch',
      'pruitt rubin',
      'friedrich glasl',
      'what is conflict',
    ],
    answer:
      'Conflict comes from the Latin **conflictus** ("collision or clash") and is an inevitable human reality whenever interdependent people face incompatible goals, values, or scarce resources:\n- **Lewis Coser (1956):** Struggle between opponents over values and claims to scarce status, power, and resources.\n- **Morton Deutsch (1973):** Exists whenever incompatible activities occur (one action prevents, obstructs, or interferes with another).\n- **Pruitt & Rubin (1986):** Perceived divergence of interest or belief that current aspirations cannot be achieved simultaneously.\n- **Friedrich Glasl (1994):** Interaction involving at least one party perceiving impairment in thinking, feeling, or willing due to another actor.',
    examTip: 'Latin root = conflictus ("collision or clash"). Coser focuses on scarce status, power, and resources.',
  },
  {
    id: 'faq-m3-wall-factors',
    moduleId: 3,
    lessonId: 'm3-l1',
    question: 'What are James A. Wall’s (1985) three underlying drivers of conflict?',
    keywords: ['james wall', 'wall 1985', 'three factors', 'interdependence', 'differences in goals', 'perceptions'],
    answer:
      'According to **James A. Wall (1985)**, conflict emerges as two or more parties attempt to frustrate each other’s goals due to three intertwined factors:\n- **1. Interdependence:** Parties rely on or affect one another.\n- **2. Differences in Goals:** Parties pursue incompatible outcomes.\n- **3. Differences in Perceptions:** Parties interpret the same facts, motives, or fairness differently.',
    examTip: 'Memorize Wall’s triad: Interdependence + Goal Differences + Perception Differences.',
  },
  {
    id: 'faq-m3-conflict-vs-violence',
    moduleId: 3,
    lessonId: 'm3-l2',
    question: 'What is the difference between Conflict and Violence ("Creation With" vs. "Power Over")?',
    keywords: ['conflict vs violence', 'creation with', 'power over', 'christine 2016', 'nordien', 'difference between conflict and violence'],
    answer:
      '**Conflict** is neutral and inevitable—neither inherently good nor bad; how people respond determines whether it turns constructive or destructive. **Violence** (Nordien) is an extreme, destructive choice aimed at diminishing, dominating, or destroying others.\n- **Christine (2016):** Constructive conflict practices **"creation with"** (respecting sovereignty, sharing needs honestly, co-creating solutions), whereas violence exercises **"power over"** (coercion, domination, and broken trust).',
    examTip: 'Exam favorite: Conflict = neutral/inevitable ("creation with"); Violence = destructive response ("power over").',
  },
  {
    id: 'faq-m3-campbell-benefits',
    moduleId: 3,
    lessonId: 'm3-l2',
    question: 'What are Campbell’s positive benefits of constructive conflict and "differentiation"?',
    keywords: ['campbell', 'benefits of conflict', 'constructive conflict', 'differentiation', 'positive conflict'],
    answer:
      'When engaged constructively instead of suppressed or turned violent, conflict yields six benefits (**Campbell**):\n- Opens eyes to new ideas and perspectives.\n- Provides learning and personal growth opportunities.\n- Improves collective problem-solving.\n- Clarifies personal and group boundaries.\n- Strengthens active listening skills.\n- Promotes **differentiation**—standing firm on your own beliefs and identity without violating others.',
    examTip: 'Differentiation means standing up for your own beliefs respectfully without dominating others.',
  },
  {
    id: 'faq-m3-levels-conflict',
    moduleId: 3,
    lessonId: 'm3-l3',
    question: 'What are the four levels of conflict (Intrapersonal, Interpersonal, Intragroup, Intergroup)?',
    keywords: ['four levels of conflict', 'levels of conflict', 'intrapersonal', 'interpersonal', 'intragroup', 'intergroup'],
    answer:
      '- **Intrapersonal:** Conflict within a single individual (inner values, tough choices, stress).\n- **Interpersonal:** Conflict between two or more individuals.\n- **Intragroup:** Conflict inside one group, team, family, or organization.\n- **Intergroup:** Conflict between two or more distinct groups, clans, ethnic communities, or states.',
    examTip: 'Watch the spelling trap: Intragroup = WITHIN one group; Intergroup = BETWEEN separate groups.',
  },
  {
    id: 'faq-m3-motivational-dilemmas',
    moduleId: 3,
    lessonId: 'm3-l3',
    question: 'What are the three Intrapersonal Motivational Dilemmas (Approach vs. Avoidance)?',
    keywords: ['approach approach', 'avoidance avoidance', 'approach avoidance', 'motivational dilemma', 'intrapersonal dilemma'],
    answer:
      'Intrapersonal conflict often takes three psychological dilemma forms:\n- **Approach–Approach:** Choosing between two equally attractive/desirable goals (e.g., two great scholarships).\n- **Avoidance–Avoidance:** Choosing between two undesirable/unpleasant options ("caught between a rock and a hard place").\n- **Approach–Avoidance:** A single goal carries both appealing benefits and painful drawbacks.',
    examTip: 'Approach–Avoidance involves ONE goal with mixed pros and cons, not two separate goals.',
  },
  {
    id: 'faq-m3-french-raven-power',
    moduleId: 3,
    lessonId: 'm3-l3',
    question: 'What are French & Raven’s five bases of interpersonal power?',
    keywords: ['french raven', 'bases of power', 'legitimate', 'reward', 'coercive', 'expert', 'referent'],
    answer:
      'French & Raven identify five bases of interpersonal power:\n- **1. Legitimate Power:** Authority coming from formal rank, office, or role.\n- **2. Reward Power:** Ability to grant desired benefits (grades, pay, praise, promotions).\n- **3. Coercive Power:** Capacity to punish, threaten, or withhold safety.\n- **4. Expert Power:** Influence rooted in specialized knowledge, skill, or competence.\n- **5. Referent Power:** Influence earned through respect, charisma, trust, and personal admiration.',
    examTip: 'Referent power is about personal respect/charisma; Legitimate power is about formal position.',
  },
  {
    id: 'faq-m3-personal-structural-needs',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What is the difference between Personal vs. Structural Dimensions of conflict and Human Needs Theory?',
    keywords: ['personal dimension', 'structural dimension', 'human needs theory', 'danish centre', 'biological needs', 'psychological needs'],
    answer:
      'The **Danish Centre for Conflict Transformation** highlights two intertwined dimensions:\n- **Personal Dimension:** Emotions, fears of rejection, self-esteem, cultural values, and **unmet Human Needs**—both biological (food, water, shelter) and psychological (safety, belonging, identity, recognition, freedom, distributive justice).\n- **Structural Dimension:** External laws, ownership rules, unequal power/resources, poor governance, and geographic barriers.\n- **Emergence Sequence:** Underlying Conditions → Growing Tensions → Conflict Incident.',
    examTip: 'Even when people fight over material objects (like an office desk), personal needs for recognition and fairness often drive the heat.',
  },
  {
    id: 'faq-m3-cultural-values',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'Why are Cultural Value conflicts hard to solve, and how should they be handled?',
    keywords: ['cultural values', 'value conflict', 'compromise values', 'appreciative inquiry', 'nonviolent communication'],
    answer:
      'Cultural values (religious, moral, political, aesthetic beliefs) define right and wrong—so challenging someone’s values feels like attacking their identity. Unlike money, **values cannot simply be "compromised" or split in half**.\n- Value differences erupt into conflict when values are imposed on others or minorities are barred from practicing theirs.\n- Resolving value conflicts requires mutual acknowledgment, open dialogue, appreciative inquiry, and nonviolent communication.',
    examTip: 'You can compromise over budgets, NOT core moral/religious values—handle value clashes with mutual respect and dialogue.',
  },
  {
    id: 'faq-m3-stereotypes',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What is a Stereotype (Blum), what are Ramirez’s 8 types, and how did Pettigrew propose dismantling them?',
    keywords: ['stereotype', 'blum 2004', 'ramirez 2017', 'pettigrew 1997', 'intergroup contact', 'three harms of stereotype'],
    answer:
      'A **Stereotype** (Blum, 2004) is a negative, misleading generalization about a group based on incomplete knowledge and largely immune to counter-evidence.\n- **Ramirez’s 8 Types:** Religious, Political, Racial, Class, Country, Gender, Sex, and Physical stereotypes.\n- **Three Harms:** Blinds us to individuality, blinds us to internal group diversity, and creates moral distancing.\n- **Solution (Pettigrew, 1997):** Continual counter-evidence through **sustained, positive intergroup contact**.',
    examTip: 'Pettigrew proved sustained positive intergroup contact—not one-time lectures—best dismantles stereotypes.',
  },
  {
    id: 'faq-m3-prejudice-8-types',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What is Prejudice (Allport) and what are the eight types of prejudice in FPE 101?',
    keywords: ['prejudice', 'allport', 'eight types of prejudice', 'racism', 'sexism', 'heterosexism', 'classism', 'linguicism', 'ageism', 'looksism', 'religious intolerance'],
    answer:
      '**Prejudice** (Allport, 1958) is a negative feeling or attitude toward a group without basis in experience or reason.\n**Eight Types in FPE 101:**\n- **Racism** (belief one race/culture is innately superior)\n- **Sexism** (subordinating women based on sex — McGinnis & Oehlberg)\n- **Heterosexism** (negative attitudes toward lesbians/gay men)\n- **Classism** (distancing from and othering the poor — Lott, 1995)\n- **Linguicism** (prejudice against non-dominant language groups)\n- **Ageism** (against young or elderly)\n- **Looksism** (against those failing beauty standards — Nario-Galace, 2003)\n- **Religious Intolerance** (against other faiths).',
    examTip: 'Remember: Stereotype = cognitive belief; Prejudice = affective feeling/attitude.',
  },
  {
    id: 'faq-m3-discrimination-causes',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What is Discrimination (Franzoi/Prescott), key anti-discrimination laws, and the 8 everyday causes of conflict?',
    keywords: ['discrimination', 'franzoi', 'prescott', 'cedaw', 'discrimination act 1991', 'everyday causes of conflict', 'character assassination'],
    answer:
      '**Discrimination** (Franzoi, 1986; Prescott, 2017) turns stereotypes and prejudice into overt negative actions (avoidance, exclusion, or violence) denying equal opportunity across 18 forms—protected legally by the **Discrimination Act of 1991** and **CEDAW**.\n**8 Everyday Causes of Conflict:** Miscommunication, expectation-vs-result gaps, clashing ideas, clashing cultural values, competition for scarce resources, desire for revenge, unmet need for appreciation, and unacceptable behaviors (arrogance, intolerance, pride, meddling, lying, nagging, character assassination).',
    examTip: 'Discrimination = behavioral action/omission (unlike Prejudice = feeling).',
  },
  {
    id: 'faq-m3-young-oppression',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What are Iris Marion Young’s Five Faces (Types) of Oppression?',
    keywords: ['iris marion young', 'five faces of oppression', 'five types of oppression', 'exploitation', 'marginalization', 'powerlessness', 'cultural imperialism', 'xenophobia'],
    answer:
      'Oppression is systemic tyranny reducing people’s human potential through embedded norms and barriers. **Iris Marion Young** defines five faces:\n- **a. Exploitation:** Profiting from others’ labor without fair pay (e.g., sweatshops).\n- **b. Marginalization:** Pushing groups to society’s edges, excluding them even from labor—sometimes worse than exploitation.\n- **c. Powerlessness:** Dominated groups take orders, lack voice/decision-making, and feel voting changes nothing.\n- **d. Cultural Imperialism:** Treating the ruling class’s language, religion, and culture as the universal norm.\n- **e. Violence:** Living under threat of random unprovoked attacks or hate crimes (linked to **xenophobia**).',
    examTip: 'Marginalization is often called "worse than exploitation" because society won’t even use marginalized people’s labor.',
  },
  {
    id: 'faq-m3-gene-sharp',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'What are Gene Sharp’s 198 Nonviolent Methods, 3 categories, and 4 mechanisms of change?',
    keywords: ['gene sharp', '198 methods', 'nonviolent direct action', 'conversion', 'accommodation', 'nonviolent coercion', 'disintegration'],
    answer:
      '**Gene Sharp (2005)** cataloged **198 methods** of nonviolent direct action across three families:\n- **1. Protest & Persuasion:** Petitions, banners, posters, lobbying, vigils, prayer rallies.\n- **2. Noncooperation:** Consumer boycotts, strikes, civil disobedience.\n- **3. Nonviolent Intervention:** Direct actions disrupting oppressive normal operations.\n\n**Four Mechanisms of Change:** **Conversion** (opponent adopts your view), **Accommodation** (pragmatic agreement), **Nonviolent Coercion** (opponent’s power sources are cut off while still wanting to resist), and **Disintegration** (power apparatus collapses entirely).',
    examTip: 'Real historical cases in Module 3: Chile’s nonviolent mobilization and peaceful Indian protesters winning global moral support.',
  },
  {
    id: 'faq-m3-unesco-tolerance',
    moduleId: 3,
    lessonId: 'm3-l4',
    question: 'How does UNESCO (1995) define Tolerance, and what are the 6 classroom commitments?',
    keywords: ['unesco 1995', 'tolerance', 'fruit salad analogy', 'inclusive language', 'teaching tolerance'],
    answer:
      '**UNESCO (1995)** defines Tolerance as respect, acceptance, and appreciation of rich cultural diversity—the foundation of democracy and human rights.\n**Six Teaching Commitments:** (1) Examine personal biases; (2) Use inclusive, non-discriminating language (**"human" not "man"**, **"Blacks" not "Negroes"**, **"elderly" not "old"**, **"heavy" not "fat"**); (3) Treat students fairly regardless of status; (4) Celebrate diversity via the **"fruit salad" analogy** (distinct fruits enrich the whole); (5) Show diverse classroom visuals; (6) Teach that physical traits never determine character.',
    examTip: 'Know the "fruit salad" analogy and UNESCO’s inclusive word swaps.',
  },
  {
    id: 'faq-m3-abc-triangle',
    moduleId: 3,
    lessonId: 'm3-l5',
    question: 'What is Johan Galtung’s ABC Conflict Triangle (Attitude, Behavior, Context)?',
    keywords: ['abc triangle', 'abc of conflict', 'attitude behavior context', 'contradiction', 'latent conflict', 'manifest conflict'],
    answer:
      'Johan Galtung’s **ABC Triangle** maps three mutually reinforcing corners:\n- **A — Attitude (Inner/Cognitive-Affective):** Fear, anger, prejudice, stereotypes, or goodwill toward the other side.\n- **B — Behavior (Visible Actions):** Verbal abuse, threats, physical fighting, or dialogue and cooperation.\n- **C — Context / Contradiction (Situation):** Underlying clash of incompatible goals, scarce resources, or unfair structures.\n\nChanging only Behavior without transforming Attitude and Context leaves the conflict **latent** and likely to flare up again.',
    examTip: 'Context/Contradiction = structural incompatibility; Attitude = inner feelings/perceptions; Behavior = observable deeds.',
  },
  {
    id: 'faq-m3-conflict-tree',
    moduleId: 3,
    lessonId: 'm3-l6',
    question: 'How does Conflict Tree Analysis work (Roots, Trunk, Branches & Leaves)?',
    keywords: ['conflict tree', 'roots trunk branches', 'root causes', 'core problem', 'effects'],
    answer:
      'The **Conflict Tree** separates deep drivers from visible fallout:\n- **Roots:** Structural, historical, economic, or cultural causes feeding the conflict unseen.\n- **Trunk:** The **Core Problem**—the central dispute parties fight over.\n- **Branches & Leaves:** Visible **effects/consequences** (displacement, casualties, poverty, distrust).\n\nTrimming only branches treats symptoms temporarily; lasting peace transforms the roots.',
    examTip: 'Roots = Causes, Trunk = Core Problem, Branches/Leaves = Effects.',
  },
  {
    id: 'faq-m3-mindanao-paradox',
    moduleId: 3,
    lessonId: 'm3-l7',
    question: 'What is Mindanao’s "Land of Promise" paradox and who are the Tri-People?',
    keywords: ['mindanao conflict', 'land of promise', 'paradox', 'tri people', 'moro', 'lumad', 'migrant'],
    answer:
      'Mindanao is called the **"Land of Promise"** for its fertile land, agriculture, and mineral wealth, yet suffers from a **paradox**: despite producing huge national wealth, Bangsamoro and Lumad areas experience severe poverty, displacement, and underdevelopment.\n- Its population comprises the **Tri-People**: **Moro** (Islamized indigenous communities), **Lumad** (non-Islamized indigenous peoples), and **Christian migrants/settlers**.',
    examTip: 'Tri-People = Moro + Lumad + Christian settlers/migrants.',
  },
  {
    id: 'faq-m3-mindanao-timeline',
    moduleId: 3,
    lessonId: 'm3-l7',
    question: 'What are the key historical turning points and peace agreements in Mindanao (1972–2018)?',
    keywords: ['mindanao timeline', 'tripoli agreement', 'final peace agreement 1996', 'cab 2014', 'bangsamoro organic law', 'ra 11054', 'jabidah', 'barmm', 'armm'],
    answer:
      'Colonial and post-colonial resettlement policies marginalized Moros and Lumads in ancestral lands, escalating into armed conflict:\n- **1972 (Marcos Dictatorship):** Martial Law, massacres (Wao, Jabidah), MNC land-grabbing, founding of **MNLF**.\n- **1976 Tripoli Agreement:** First major autonomy framework between GRP and MNLF.\n- **1996 Final Peace Agreement (FPA):** Integrated MNLF leadership into **ARMM**.\n- **2014 Comprehensive Agreement on the Bangsamoro (CAB):** Landmark peace agreement with **MILF**.\n- **2018 Bangsamoro Organic Law (RA 11054):** Replaced ARMM with the **BARMM** (stronger political and fiscal autonomy).',
    examTip: 'Exact order: 1976 Tripoli (MNLF) → 1996 FPA → 2014 CAB (MILF) → 2018 BOL / RA 11054 (BARMM).',
  },
  {
    id: 'faq-m3-violence-triangle',
    moduleId: 3,
    lessonId: 'm3-l8',
    question: 'What is Galtung’s Triangle of Violence (Direct, Structural, Cultural) and the "no violent cultures" rule?',
    keywords: ['violence triangle', 'direct violence', 'structural violence', 'cultural violence', 'social injustice', 'no violent cultures', 'ethnic cleansing'],
    answer:
      'Johan Galtung maps three interdependent corners of violence:\n- **Direct / Personal Violence:** Visible physical/verbal harm by an identifiable perpetrator (war, domestic battery, rape, riots).\n- **Indirect / Structural Violence:** Invisible, impersonal **avoidable restriction of basic human needs** embedded in unfair economic/political structures—synonymous with **social injustice**.\n- **Cultural Violence (1990s):** Symbols, flags, speeches, laws, or customs justifying direct or structural violence. Galtung stresses **there are NO "violent cultures"**—only cultural elements used to legitimize harm.',
    examTip: 'Ethnic cleansing triad: Massacre = Direct; Starvation/malnutrition = Structural; Indifference/approval = Cultural.',
  },
  {
    id: 'faq-m3-negative-positive-peace',
    moduleId: 3,
    lessonId: 'm3-l8',
    question: 'What is the difference between Negative Peace, Positive Peace, Peacekeeping, Peacemaking, and Peacebuilding?',
    keywords: ['negative peace', 'positive peace', 'peacekeeping', 'peacemaking', 'peacebuilding', 'absence of war'],
    answer:
      '- **Negative Peace:** Merely the absence of direct violence or active war (e.g., ceasefire while injustice persists).\n- **Positive Peace:** Presence of social justice, human rights, equity, and harmonious relationships—removing structural and cultural violence.\n- **Peacekeeping:** Stopping direct fighting and monitoring ceasefires.\n- **Peacemaking:** Diplomatic negotiation/mediation to sign a peace settlement.\n- **Peacebuilding:** Long-term institutional, cultural, and relational transformation.',
    examTip: 'Positive Peace = No direct violence + Presence of social justice.',
  },
  {
    id: 'faq-m3-typology-matrix',
    moduleId: 3,
    lessonId: 'm3-l8',
    question: 'What is the Toh Swee-Hin & Virginia Cawagas Typology of Violence?',
    keywords: ['toh swee hin', 'cawagas', 'typology of violence', 'ecological violence', 'socio cultural violence', 'karl marx violence', 'who violence'],
    answer:
      'Adapted by Navarro-Castro & Galace (2010), this matrix classifies **4 forms of violence** across **4 concentric levels** (Interpersonal, Community, National, Global):\n- **Direct / Physical:** Suicide/drug abuse → domestic/street crime → civil war/abuses → nuclear/conventional war.\n- **Structural:** Powerlessness → local, national, and global poverty & hunger.\n- **Socio-Cultural / Psychological:** Alienation/low self-esteem → prejudice, racism, sexism, religious intolerance.\n- **Ecological:** Overconsumption & pollution at all 4 levels, plus chemical/biological/nuclear radiation nationally and globally.',
    examTip: 'Remember that Ecological violence spans ALL four levels (Interpersonal up to Global).',
  },
  {
    id: 'faq-m3-extremism-terms',
    moduleId: 3,
    lessonId: 'm3-l9',
    question: 'How do Extremism, Violent Extremism, Terrorism (UNSC Res. 1566), and Radicalization differ?',
    keywords: ['extremism', 'violent extremism', 'terrorism', 'radicalization', 'unsc 1566', 'intent purpose specific conduct'],
    answer:
      '- **Extremism:** Belief in ideas very far outside mainstream norms (subjective; nonviolent radicalism can stay lawful).\n- **Violent Extremism:** Supporting or using ideologically, religiously, or politically motivated violence while refusing differing viewpoints and demonizing an enemy.\n- **Terrorism (UNSC Res. 1566 [2004]):** Exploiting deliberate fear/terror; requires 3 cumulative criteria: **(1) Intent** (criminal harm to civilians), **(2) Purpose** (provoking terror or coercing governments), **(3) Specific Conduct** (treaty offences).\n- **Radicalization:** Process of adopting extreme views to the point of legitimizing violence.',
    examTip: 'Terrorism = specifically weaponizing fear against civilians (UNSC Res. 1566). Education level does NOT predict vulnerability.',
  },
  {
    id: 'faq-m3-radicalization-drivers',
    moduleId: 3,
    lessonId: 'm3-l9',
    question: 'What are the Push, Pull, Contextual factors, 6 drivers, and 8 indoctrination signs?',
    keywords: ['push factors', 'pull factors', 'contextual factors', 'six drivers', 'eight signs', 'indoctrination'],
    answer:
      '- **Push Factors:** Marginalization, inequality, discrimination, persecution, weak education, denied liberties, historical grievances.\n- **Pull Factors:** Recruiter networks offering belonging, money/jobs, grievance outlets, adventure, spiritual comfort.\n- **Contextual Factors:** Fragile states, corruption, weak rule of law, criminality.\n- **Six Drivers:** Ideological, Socio-economic, Political, Personal, Global/Geopolitical, and Technological (online propaganda).\n- **8 Signs:** Simultaneous behavioral shifts, withdrawing from family, constant ideological clashes, advocating violence, dehumanizing an enemy, sharing extremist media, online threats/nervousness around police, downloading violent propaganda.',
    examTip: 'No single indoctrination sign proves radicalization by itself—multiple indicators converge.',
  },

  // =========================================================================
  // MODULE 4: RESOLVING CONFLICT
  // =========================================================================
  {
    id: 'faq-m4-thomas-kilmann-grid',
    moduleId: 4,
    lessonId: 'm4-l1',
    question: 'What are the 5 Thomas-Kilmann Conflict Styles (Assertiveness vs. Cooperativeness)?',
    keywords: ['thomas kilmann', 'conflict styles', 'avoiding', 'accommodating', 'competing', 'compromising', 'collaborating', 'assertiveness cooperativeness'],
    answer:
      'Thomas-Kilmann maps five conflict styles along **Assertiveness** (own needs) and **Cooperativeness** (others’ needs):\n- **Avoiding** *(Low/Low — Lose-Lose)*: Withdrawing or postponing.\n- **Accommodating** *(Low Assertive / High Cooperative — Lose-Win)*: Yielding to keep harmony.\n- **Competing** *(High Assertive / Low Cooperative — Win-Lose)*: Pushing own position firmly.\n- **Compromising** *(Moderate/Moderate — Split-the-Difference)*: Quick mutual concessions.\n- **Collaborating** *(High/High — Win-Win)*: Digging for creative solutions satisfying both sides fully.',
    examTip: 'Only Collaborating reaches true High Assertiveness + High Cooperativeness (Win-Win).',
  },
  {
    id: 'faq-m4-when-to-use-styles',
    moduleId: 4,
    lessonId: 'm4-l1',
    question: 'When should you use Competing vs. Collaborating vs. Compromising vs. Avoiding vs. Accommodating?',
    keywords: ['when to use', 'castro galace', 'competing emergency', 'avoiding trivial', 'collaborating important'],
    answer:
      'Decision guide from **Castro & Galace**:\n- **Use Competing:** Emergencies requiring fast decisive action, enforcing vital safety/discipline rules, or protecting yourself against exploitation.\n- **Use Avoiding:** Trivial issues, when potential harm outweighs resolution, or when parties need a cooling-off period.\n- **Use Accommodating:** When you realize you are wrong, when the issue matters far more to the other person, or to build goodwill.\n- **Use Compromising:** Equally powerful parties facing time pressure needing a temporary workable fix.\n- **Use Collaborating:** When both sides’ concerns are too important to compromise and long-term trust matters.',
    examTip: 'Situational exam questions test "emergency/safety" (Competing) vs. "both goals too important to compromise" (Collaborating).',
  },
  {
    id: 'faq-m4-communication-elements',
    moduleId: 4,
    lessonId: 'm4-l2',
    question: 'What is the Latin root of Communication, its 9 elements, and Schilling’s 6 effective rules?',
    keywords: ['communicare', 'nine elements of communication', 'schilling', 'i messages', 'wishes vs demands', 'effective communication'],
    answer:
      'Communication stems from Latin **communicare** ("sharing") and operates through **9 elements**: Speaker, Message, Encoding, Channel/Medium, Decoding, Receiver, Feedback, Context, and Barrier.\n**Schilling’s 6 Rules (2012):**\n- 1. Be explicit and clear.\n- 2. Be concrete.\n- 3. Convey **"I" messages** (owning feelings without blaming "You always...").\n- 4. Respect others in tone and posture.\n- 5. Set context and purpose (postpone heated talks).\n- 6. **State wishes rather than coercive demands**.',
    examTip: 'Wishes preserve freedom; Demands coerce and trigger defensiveness.',
  },
  {
    id: 'faq-m4-dialogue-mechanics',
    moduleId: 4,
    lessonId: 'm4-l2',
    question: 'What are the 3 Features, Debate vs. Dialogue differences, 3 Steps to Dialogue, Dispositions, and 4 Qualities?',
    keywords: ['dialogue', 'why dialogue fails', 'dispositions of dialogue', 'qualities of dialogue', 'silence position tension patience', 'debate vs dialogue', 'three steps to dialogue', 'process of dialogue in peacebuilding'],
    answer:
      'Dialogue seeks whole-systems understanding and trust beyond adversarial debate.\n- **3 Features of a Dialogue (p. 158):** (1) Equality & absence of coercion; (2) Listen with empathy; (3) Bringing assumptions into the open.\n- **Debate vs. Dialogue:** Debate assumes one right answer, listens to find flaws, defends assumptions, and seeks a vote/ratification; Dialogue works collaboratively toward common ground, reveals assumptions, searches for strengths, and discovers options.\n- **3 Steps to Dialogue:** **1. Know Where You Stand** (Vision, Goals, Values, Analyze situation) → **2. Meet the Other** (Dialogue, Interests, Break stereotypes, Joint action) → **3. See What We Can Do Together** (Explore options, Problem-solving, Joint action), guided by **7 Peacebuilding Steps** (safe place, agreed objective, capacity, relationship focus, true disposition, openness to change, no hidden agenda).\n- **4 Failures / 6 Dispositions / 4 Qualities:** Fails from wrong disposition, time, partner, or preparation. Dispositions: Openness, Respect, Wonder, Understanding, Humility, Love. Qualities: **Silence**, **Position**, **Tension**, and **Patience**.',
    examTip: 'Exam trap: Dialogue requires BOTH Silence (listening) AND Position (knowing where you stand)—not weak submission.',
  },
  {
    id: 'faq-m4-active-listening-skills',
    moduleId: 4,
    lessonId: 'm4-l3',
    question: 'What are the 6 faculties, 7 skills, and 4 cautions of Empathetic Active Listening?',
    keywords: ['active listening', 'seven skills', 'four cautions', 'six faculties', 'silence', 'mixed messages', 'healing effect'],
    answer:
      'Empathetic active listening (Schilling, 2012) engages **6 faculties**: ears, eyes, mind, heart, touch, and imagination.\n- **7 Skills:** Listen to content precisely; listen to feelings; respond recognizing feelings; observe verbal & nonverbal cues; catch mixed messages; reflect back/summarize; allow speaker clarification.\n- **4 Cautions:** Mechanical overuse irritates; cross-cultural cues differ; nonverbal signaling happens constantly even in silence; **never fear silence**.\n- **Impact:** Simplest, most direct way to heal interpersonal conflict and reaffirm self-worth.',
    examTip: 'Reflecting/restating confirms accurate understanding—it does NOT mean you agree with the speaker.',
  },
  {
    id: 'faq-m4-negotiation-types',
    moduleId: 4,
    lessonId: 'm4-l4',
    question: 'What is Principled Negotiation (Fisher & Ury), and how do Distributive and Integrative Negotiation differ?',
    keywords: ['principled negotiation', 'fisher and ury', 'distributive', 'integrative', 'slicing a pie', 'expanding the pie'],
    answer:
      '**Principled Negotiation** (Fisher & Ury, 1983; Gotanes & Brilharet, 1997) seeks win-win agreements without harming relationships.\n- **1. Distributive Negotiation:** Dividing fixed, scarce resources—like **"slicing a pie"** where one party’s gain leaves less for the other.\n- **2. Integrative Negotiation:** Expanding opportunities beyond the fixed dispute through creative trade-offs and shared interests—**"expanding the pie"** for mutual gain.',
    examTip: 'Distributive = fixed pie (win-lose); Integrative = expanding the pie (win-win).',
  },
  {
    id: 'faq-m4-mediation-medarb',
    moduleId: 4,
    lessonId: 'm4-l4',
    question: 'What is Mediation, its 7 merits, and how does Med-Arb differ from Arbitration?',
    keywords: ['mediation', 'seven merits of mediation', 'med arb', 'arbitration', 'litigation', 'decision making power'],
    answer:
      '- **Mediation:** Voluntary, confidential process where an impartial facilitator helps parties negotiate—crucially, the mediator holds **NO decision-making authority**.\n- **7 Merits of Mediation:** Economical decisions, rapid settlements, mutually satisfactory outcomes, high compliance, customized agreements, greater control/predictability, and personal empowerment.\n- **Med-Arb (Mediation–Arbitration):** Hybrid where parties try mediation first, pre-agreeing the neutral may issue a **binding arbitration decision** if mediation fails.\n- **Arbitration / Litigation:** Neutral third-party issues a binding ruling (arbitration) or formal state court verdict (litigation).',
    examTip: 'Pure Mediator = zero binding power; Med-Arb neutral gains binding power only if mediation fails.',
  },
  {
    id: 'faq-m4-mediation-roadmap',
    moduleId: 4,
    lessonId: 'm4-l4',
    question: 'What are the three phases and 7 table steps of the Mediator’s Intervention Process?',
    keywords: ['mediation roadmap', 'mediator intervention', 'pre mediation', 'post mediation', 'seven steps of mediation'],
    answer:
      '- **Phase 1 — Pre-Mediation:** Conciliation & Conflict Mapping (cooling hostility, mapping issues).\n- **Phase 2 — Mediation Road Map (7 Steps):**\n  1. Mediator’s Opening Remarks\n  2. Parties’ Sharing of Perspectives on the Problem\n  3. Mediator’s Summary of Issues\n  4. Problem Solving on Each Issue\n  5. Reaching Closure (Summarizing & Packaging Agreements)\n  6. Writing and Signing of Agreement\n  7. Healing and Reconciliation\n- **Phase 3 — Post-Mediation:** Monitoring & Evaluation.',
    examTip: 'Sequence trap: Mediator’s Summary of Issues comes AFTER Parties share perspectives and BEFORE Problem Solving.',
  },
  {
    id: 'faq-m4-mindanao-rido',
    moduleId: 4,
    lessonId: 'm4-l5',
    question: 'What is Rido, Taritib & Ijmah, Panorogonan, and Steps a–h in Traditional Mindanao Conflict Resolution?',
    keywords: ['rido', 'kandori', 'hiyas', 'diyat', 'blood money', 'intermarriage', 'taritib', 'ijmah', 'ulama', 'panorogonan', 'sultan datu', 'settlement steps'],
    answer:
      '**Rido** refers to protracted retaliatory clan feuds over land, politics, killings, or wounded **maratabat** (honor). Guided by customary law—**Taritib** (Arabic: *Order* or rulings) and **Ijmah** (Arabic: *Custom* or tradition)—the full resolution sequence runs **Steps a–h**:\n- **a. Conflict Mapping.**\n- **b. Appointing a Mediator:** Respected common close relative, **Ulama** (religious scholar), or **Panorogonan** (traditional leaders: *Sultan*, *Datu*, or *Bai-a labi*).\n- **c.** Determination of process (negotiation/mediation/arbitration/conciliation).\n- **d.** Counseling procedures.\n- **e.** Agreement points.\n- **f.** Schedule of settlement.\n- **g. Kandori:** Grand public thanksgiving feast witnessed by LGU leaders, military/Philippine Army, elders, and both clans.\n- **h. Healing & Transformation:** Paying **Hiyas** (blood money / Diyat) and arranged intermarriages turning enemies into kin.',
    examTip: 'Remember Steps a (Conflict Mapping) and b (Ulama / Panorogonan mediator) come BEFORE Step c! Do NOT confuse Kandori (feast) with Hiyas (blood money).',
  },
  {
    id: 'faq-m4-salsilah-terms',
    moduleId: 4,
    lessonId: 'm4-l5',
    question: 'What are Salsilah, Katotonganaya, Kapakatotompoktompok, Bangsa, and the 3 Salsilah steps?',
    keywords: ['salsilah', 'tarsila', 'katotonganaya', 'kapakatotompoktompok', 'bangsa', 'lineage tracing'],
    answer:
      '- **Salsilah (Tarsila):** Genealogical lineage tracing shared ancestral bloodlines.\n- **Katotonganaya:** Being relatives by **either affinity (marriage) OR consanguinity (blood)**.\n- **Kapakatotompoktompok:** Close clan/kinship ties.\n- **Bangsa:** Nationhood and collective peoplehood.\n\n**Three Steps of Salsilah Resolution:** (1) Identify a mutually respected shared relative to trace lineage via Salsilah → (2) Relative-mediator gathers facts and analyzes circumstances → (3) Mediator crafts fair settlement propositions grounded in shared kinship and honor.',
    examTip: 'Katotonganaya covers BOTH marriage (affinity) AND blood (consanguinity)—not blood alone!',
  },

  // =========================================================================
  // MODULE 5: CONFLICT TRANSFORMATION AS TRANSCENDENCE
  // =========================================================================
  {
    id: 'faq-m5-resolution-vs-transformation',
    moduleId: 5,
    lessonId: 'm5-l1',
    question: 'How does Conflict Transformation (Lederach) differ from Conflict Resolution?',
    keywords: ['conflict transformation vs conflict resolution', 'lederach', 'status quo', 'right relationships', 'transcendence'],
    answer:
      'John Paul **Lederach (2003)** contrasts them clearly:\n- **Conflict Resolution:** Aims to contain the episode, end immediate discomfort quickly, find a solution to the presenting issue, and **re-establish the status quo**.\n- **Conflict Transformation:** Addresses deeper cultural and long-term relational roots, heals wounds, shifts perceptions, creates **"right relationships"**, and empowers structural justice.\n\nRe-establishing the status quo is dangerous whenever the pre-conflict status quo was unjust or oppressive.',
    examTip: 'Key exam distinction: Resolution restores the status quo; Transformation transforms unjust structures and relationships.',
  },
  {
    id: 'faq-m5-lederach-journey',
    moduleId: 5,
    lessonId: 'm5-l1',
    question: 'What is Lederach’s formal definition, "process-structure", and Journey Metaphor (Head, Heart, Hands, Legs & Feet)?',
    keywords: ['journey metaphor', 'head heart hands legs feet', 'process structure', 'sea and waves', 'motor of change', 'lederach definition'],
    answer:
      'Lederach defines conflict transformation as envisioning and responding to social conflict as life-giving opportunities for constructive change reducing violence and increasing justice across direct interaction and social structures:\n- **Head (Conceptual):** Envisioning conflict’s creative potential.\n- **Heart (Relational Core):** Surface crises are ocean waves while invisible relationships are the **sea**; conflict acts as the **"motor of change."**\n- **Hands (Practice):** Designing constructive change platforms.\n- **Legs & Feet (Grounded Action):** Reducing violence & increasing justice in direct interaction AND structures—viewing peace as a dynamic **"process-structure"** (from the New Sciences).',
    examTip: 'Waves = immediate surface issues; Sea = deep long-term relationships (Heart).',
  },
  {
    id: 'faq-m5-six-principles',
    moduleId: 5,
    lessonId: 'm5-l1',
    question: 'What are the Six Principles of Conflict Transformation?',
    keywords: ['six principles', 'principles of conflict transformation', 'intractable conflicts', 'non violent'],
    answer:
      '1. Conflict is an integral part of society’s evolution, not an isolated anomaly.\n2. Conflict transformation is strictly a **non-violent** process.\n3. It is especially suited for **intractable, protracted conflicts**.\n4. It is long-term and multi-dimensional (personal, relational, structural, cultural).\n5. Tensions are overcome by showing actors violence fails their interests and building consensus on transformation.\n6. It rejects one-size-fits-all blueprints, adapting to local context.',
    examTip: 'Conflict transformation is ALWAYS strictly non-violent and locally adapted.',
  },
  {
    id: 'faq-m5-hugh-miall',
    moduleId: 5,
    lessonId: 'm5-l1',
    question: 'What are Hugh Miall’s Expanded Triangle, Figure 1 (Triggers & Tracks I–III), and Five Transformers?',
    keywords: ['hugh miall', 'five transformers', 'context structure actor issue personal', 'expanded triangle', 'memory relation', 'arms sales diasporas', 'track i track ii track iii'],
    answer:
      '**Hugh Miall (2004)** expands Galtung’s ABC triangle (Contradiction → **Context**, Attitude → **Memory**, Behavior → **Relation**) inside nested **Global → Regional → State/Society → Context** (*development, governance, institutions, culture, communities*) rings (Figure 1, p. 179), acted on by **Transformers (Track I, II, III initiatives)** vs. **Triggers (arms sales, diasporas, overspill of regional conflicts)**:\n- **1. Context Transformations** *(Global/Regional · Long-term)*: International/regional political-economic shifts.\n- **2. Structure Transformations** *(State/Society · Long-term)*: Asymmetric to symmetric power; ending "markets of violence."\n- **3. Actor Transformations** *(Parties/Elites · Rapid)*: Leadership, goal, constituency, or changing-actor shifts.\n- **4. Issue Transformations** *(Parties/Elites · Rapid)*: Transcending, de-linking, or re-linking issues.\n- **5. Personal / Elite Transformations** *(Individual · Rapid)*: Changes of heart, perspective, will, and gestures of conciliation.',
    examTip: 'Long-term = Context & Structure; Rapid/Sequential = Actor, Issue, and Personal/Elite. Destabilizing Triggers in Figure 1 = arms sales, diasporas, and regional overspill.',
  },
  {
    id: 'faq-m5-healing-tracks',
    moduleId: 5,
    lessonId: 'm5-l2',
    question: 'What is the difference between Physical Healing and Spiritual Healing?',
    keywords: ['physical healing', 'spiritual healing', 'healing after conflict', 'transcendence'],
    answer:
      'Module 5 views healing as profound transcendence across two intertwined tracks:\n- **Physical Healing (Body):** Recovering from bodily exhaustion, trauma tension, and physical harm via rest, medical care, healthy habits, and calming meditation.\n- **Spiritual Healing (Mind & Spirit):** Healing inner grief, bitterness, and broken trust through empathy, reflection, prayer, releasing resentment, and restoring moral purpose.',
    examTip: 'Both tracks are needed—physical calm supports spiritual/inner release from bitterness.',
  },
  {
    id: 'faq-m5-four-healing-strategies',
    moduleId: 5,
    lessonId: 'm5-l2',
    question: 'What are the Four Practical Healing Strategies (Mind Yourself, Mind Others, Talk to God, Move On)?',
    keywords: ['four healing strategies', 'mind yourself', 'mind others', 'talk to god', 'move on', 'talk to an expert'],
    answer:
      'Module 5 organizes 20 recovery habits into four pillars:\n- **1. Mind Yourself:** Quiet time, reflect, learn from mistakes, cultivate joy/health, know your needs.\n- **2. Mind Others:** Sympathize with others, talk to an encouraging confidant, **discuss your condition with an expert**, rely on family support groups, read inspiring books, watch joyful movies.\n- **3. Talk to God:** Constant prayer, ask mercy/forgiveness/guidance, give thanks.\n- **4. Move On:** Actively **undo things that destroy a relationship**, value life, inspire others, widen perspective.',
    examTip: 'Exam trap: Discussing with an expert/counselor belongs under "Mind Others", NOT "Mind Yourself"!',
  },
  {
    id: 'faq-m5-humility-4-expressions',
    moduleId: 5,
    lessonId: 'm5-l3',
    question: 'What is Humility, its four sequential expressions, and what does Closure mean?',
    keywords: ['humility', 'four expressions of humility', 'closure', 'brand new self', 'forgiveness letter', 'tao te ching', 'peace songs'],
    answer:
      '**Humility** is the moral virtue neutralizing pride and arrogance, inclining a person to admit their share of fault and take responsibility to mend relationships.\n**Four Expressions (in exact sequence):**\n- 1. Recognizing the hurt or brokenness.\n- 2. Admitting your fault.\n- 3. Sending the message "I am sorry" and "I regret."\n- 4. Asking for, and granting of, forgiveness.\n\n**Closure:** Literally **"the end"** of conflict—emotional readiness for a more meaningful relationship and celebrating a **brand new, better self** (paired with forgiveness letters, Tao Te Ching Ch. 22, and classic peace songs like "Ebony and Ivory" and "What a Wonderful World").',
    examTip: 'Humility is NOT self-hatred; Closure is NOT cold silence—it celebrates a renewed, better self.',
  },
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'what', 'whats', 'which', 'who', 'whom', 'whose', 'when', 'where', 'why', 'how',
  'can', 'could', 'would', 'should', 'do', 'does', 'did', 'will', 'shall',
  'to', 'of', 'in', 'on', 'at', 'for', 'from', 'by', 'with', 'about', 'into', 'through',
  'and', 'or', 'but', 'if', 'then', 'than', 'as', 'vs', 'versus',
  'between', 'difference', 'compare', 'contrast', 'explain', 'define', 'meaning', 'definition',
  'describe', 'tell', 'me', 'give', 'list', 'enumerate', 'summarize', 'summary', 'extract',
  'please', 'help', 'fpe', '101', 'notes', 'reviewer', 'book', 'textbook',
  'question', 'answer', 'mean', 'means', 'this', 'that', 'these', 'those',
  'their', 'there', 'they', 'you', 'your', 'i', 'my', 'we', 'our', 'it', 'its', 'just',
]);

interface ExtractedChunk {
  id: string;
  kind: 'glossary' | 'table' | 'bullet' | 'sentence' | 'takeaway';
  moduleId: ModuleId;
  lessonId: string;
  lessonTitle: string;
  sourcePages: string;
  heading: string;
  text: string;
  normText: string;
  tokens: string[];
  examTip?: string;
}

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeContent(input: string): string[] {
  const norm = normalizeText(input);
  if (!norm) return [];
  const raw = norm.split(' ');
  const filtered = raw.filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
  return Array.from(new Set(filtered));
}

function splitSentences(paragraph: string): string[] {
  const marked = paragraph.replace(/([.!?])\s+(?=[A-Z"(])/g, '$1\u0000');
  const parts = marked
    .split('\u0000')
    .map((s) => s.trim())
    .filter((s) => s.length >= 20);
  return parts.length > 0 ? parts : [paragraph];
}

// Build an in-memory extractive index once across all 17 lessons & glossary items
const REVIEWER_INDEX: ExtractedChunk[] = (() => {
  const chunks: ExtractedChunk[] = [];

  for (const term of GLOSSARY_TERMS) {
    const lesson = LESSONS.find((l) => l.id === term.lessonId);
    const fullText = term.contextNote
      ? `**${term.term}** (${term.category}): ${term.definition} (${term.contextNote})`
      : `**${term.term}** (${term.category}): ${term.definition}`;
    chunks.push({
      id: `gl-${term.id}`,
      kind: 'glossary',
      moduleId: term.moduleId,
      lessonId: term.lessonId,
      lessonTitle: lesson?.title || term.category,
      sourcePages: lesson?.sourcePages || `Module ${term.moduleId}`,
      heading: term.term,
      text: fullText,
      normText: normalizeText(`${term.term} ${term.category} ${term.definition} ${term.contextNote || ''}`),
      tokens: tokenizeContent(`${term.term} ${term.category} ${term.definition} ${term.contextNote || ''}`),
      examTip: lesson?.examTraps[0],
    });
  }

  for (const lesson of LESSONS) {
    for (const sec of lesson.sections) {
      if (sec.table) {
        const headers = sec.table.headers;
        sec.table.rows.forEach((row, rIdx) => {
          const label = row[0]?.trim() || sec.table!.title;
          const details = row
            .slice(1)
            .map((cell, cIdx) => {
              const colName = headers[cIdx + 1];
              return colName && headers.length > 2 ? `${colName}: ${cell}` : cell;
            })
            .filter(Boolean)
            .join(' · ');
          const rowText = details ? `**${label}** — ${details}` : label;
          chunks.push({
            id: `tbl-${lesson.id}-${sec.heading}-${rIdx}`,
            kind: 'table',
            moduleId: lesson.moduleId,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            sourcePages: lesson.sourcePages,
            heading: `${sec.table!.title} · ${label}`,
            text: rowText,
            normText: normalizeText(`${sec.table!.title} ${label} ${details}`),
            tokens: tokenizeContent(`${sec.table!.title} ${label} ${details} ${lesson.title}`),
            examTip: lesson.examTraps[0] || lesson.examFocus[0],
          });
        });
      }

      (sec.bullets || []).forEach((bullet, bIdx) => {
        chunks.push({
          id: `bul-${lesson.id}-${sec.heading}-${bIdx}`,
          kind: 'bullet',
          moduleId: lesson.moduleId,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          sourcePages: lesson.sourcePages,
          heading: sec.heading,
          text: bullet,
          normText: normalizeText(`${sec.heading} ${bullet}`),
          tokens: tokenizeContent(`${lesson.title} ${sec.heading} ${bullet}`),
          examTip: lesson.examTraps[0] || lesson.examFocus[0],
        });
      });

      sec.paragraphs.forEach((para, pIdx) => {
        const sentences = splitSentences(para);
        sentences.forEach((sent, sIdx) => {
          chunks.push({
            id: `sen-${lesson.id}-${sec.heading}-${pIdx}-${sIdx}`,
            kind: 'sentence',
            moduleId: lesson.moduleId,
            lessonId: lesson.id,
            lessonTitle: lesson.title,
            sourcePages: lesson.sourcePages,
            heading: sec.heading,
            text: sent,
            normText: normalizeText(`${sec.heading} ${sent}`),
            tokens: tokenizeContent(`${lesson.title} ${sec.heading} ${sent}`),
            examTip: lesson.examTraps[0] || lesson.examFocus[0],
          });
        });
      });
    }

    lesson.keyTakeaways.forEach((takeaway, kIdx) => {
      chunks.push({
        id: `tk-${lesson.id}-${kIdx}`,
        kind: 'takeaway',
        moduleId: lesson.moduleId,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        sourcePages: lesson.sourcePages,
        heading: 'Key Takeaway',
        text: takeaway,
        normText: normalizeText(`${lesson.title} ${takeaway}`),
        tokens: tokenizeContent(`${lesson.title} ${takeaway}`),
        examTip: lesson.examFocus[0],
      });
    });
  }

  return chunks;
})();

function summarizeModule(moduleId: ModuleId): LocalAnswerResult | null {
  const modLessons = LESSONS.filter((l) => l.moduleId === moduleId);
  if (modLessons.length === 0) return null;

  const moduleTitle = modLessons[0].moduleTitle;
  const lines = modLessons.map(
    (l) => `- **Lesson ${l.lessonNumber} — ${l.title}** *(${l.sourcePages})*: ${l.summaryLead}`
  );

  return {
    confidence: 'high',
    sourceType: 'summary',
    title: `${moduleTitle} — Full Module Summary (${modLessons.length} Lessons)`,
    answer:
      `Synthesized overview extracted across all **${modLessons.length} lessons** in **${moduleTitle}**:\n` +
      lines.join('\n'),
    examTip: `Try asking "summarize ${modLessons[0].title}" or tap "Give an example" to drill deeper into any lesson.`,
    sourcePages: `${modLessons[0].sourcePages.split('–')[0]} onward`,
    lessonId: modLessons[0].id,
    moduleId,
    score: 25,
  };
}

function summarizeLesson(lesson: (typeof LESSONS)[number]): LocalAnswerResult {
  const keySectionLines = lesson.sections.slice(0, 3).map((sec) => {
    const firstSentence = sec.paragraphs[0] ? splitSentences(sec.paragraphs[0])[0] : '';
    const firstBullet = sec.bullets?.[0] || '';
    const detail = firstSentence || firstBullet;
    return `- **${sec.heading}:** ${detail}`;
  });

  const takeawayLines = lesson.keyTakeaways.map((tk) => `- ${tk}`);

  const body = [
    `**Overview (${lesson.sourcePages}):** ${lesson.summaryLead}`,
    keySectionLines.length > 0 ? `**Core Concepts:**\n${keySectionLines.join('\n')}` : '',
    takeawayLines.length > 0 ? `**Key Takeaways:**\n${takeawayLines.join('\n')}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    confidence: 'high',
    sourceType: 'summary',
    title: `Summary: Module ${lesson.moduleId} · Lesson ${lesson.lessonNumber} — ${lesson.title}`,
    answer: body,
    examTip: lesson.examFocus[0] || lesson.examTraps[0],
    sourcePages: lesson.sourcePages,
    lessonId: lesson.id,
    moduleId: lesson.moduleId,
    score: 24,
  };
}

function handleSummaryIntent(
  normQuery: string,
  context: ConversationContext
): LocalAnswerResult | null {
  const wantsSummary =
    /\b(summarize|summary|overview|recap|outline|highlights|brief)\b/.test(normQuery);

  const modMatch = normQuery.match(/\bmodule\s*([345])\b/);
  if (modMatch && (wantsSummary || normQuery.split(' ').length <= 4)) {
    const modId = Number(modMatch[1]) as ModuleId;
    return summarizeModule(modId);
  }

  const modLessonMatch = normQuery.match(/\bmodule\s*([345])\s*lesson\s*(\d+)\b/);
  if (modLessonMatch) {
    const modId = Number(modLessonMatch[1]) as ModuleId;
    const lessonNum = Number(modLessonMatch[2]);
    const found = LESSONS.find((l) => l.moduleId === modId && l.lessonNumber === lessonNum);
    if (found) return summarizeLesson(found);
  }

  const lessonOnlyMatch = normQuery.match(/\blesson\s*(\d+)\b/);
  if (lessonOnlyMatch && wantsSummary) {
    const lessonNum = Number(lessonOnlyMatch[1]);
    const activeMod = context.lastModuleId || 3;
    const found =
      LESSONS.find((l) => l.moduleId === activeMod && l.lessonNumber === lessonNum) ||
      LESSONS.find((l) => l.lessonNumber === lessonNum);
    if (found) return summarizeLesson(found);
  }

  if (wantsSummary) {
    const queryTokens = tokenizeContent(normQuery);
    if (queryTokens.length === 0 && context.lastLessonId) {
      const currentLesson = LESSONS.find((l) => l.id === context.lastLessonId);
      if (currentLesson) return summarizeLesson(currentLesson);
    }

    let bestLesson: { lesson: (typeof LESSONS)[number]; score: number } | null = null;
    for (const lesson of LESSONS) {
      const titleNorm = normalizeText(lesson.title);
      const titleTokens = new Set(tokenizeContent(`${lesson.title} ${lesson.summaryLead}`));
      let score = 0;
      for (const qt of queryTokens) {
        if (titleNorm.includes(qt)) score += 5;
        else if (titleTokens.has(qt)) score += 2.5;
      }
      if (!bestLesson || score > bestLesson.score) {
        bestLesson = { lesson, score };
      }
    }
    if (bestLesson && bestLesson.score >= 5) {
      return summarizeLesson(bestLesson.lesson);
    }
  }

  return null;
}

function handleFollowUpIntent(
  rawQuery: string,
  normQuery: string,
  context: ConversationContext
): LocalAnswerResult | null {
  if (!context.lastLessonId) return null;
  const lesson = LESSONS.find((l) => l.id === context.lastLessonId);
  if (!lesson) return null;

  const isExampleFollowUp =
    /\b(example|examples|sample|scenario|case|real life|situation|illustrate)\b/.test(normQuery);
  const isTrapFollowUp =
    /\b(trap|traps|pitfall|mistake|mistakes|confuse|trick|tricks|watch out)\b/.test(normQuery);
  const isFocusFollowUp =
    /\b(exam focus|memorize|takeaway|takeaways|key point|key points|review notes)\b/.test(
      normQuery
    );
  const isQuizFollowUp = /\b(quiz|practice|test me|sample question|drill|mcq)\b/.test(normQuery);
  const isMoreFollowUp =
    /^(more|more details|elaborate|tell me more|explain more|continue|what else|anything else|go on|details|deeper)$/i.test(
      normQuery
    ) || /\b(tell me more|more details|elaborate|explain more|what else)\b/.test(normQuery);

  if (isExampleFollowUp && lesson.concreteExamples.length > 0) {
    return {
      confidence: 'high',
      sourceType: 'followup',
      title: `Concrete Examples — ${lesson.title}`,
      answer:
        `Extracted examples from **${lesson.title}** (${lesson.sourcePages}):\n` +
        lesson.concreteExamples.map((ex) => `- ${ex}`).join('\n'),
      examTip: lesson.examTraps[0],
      sourcePages: lesson.sourcePages,
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      faqId: context.lastFaqId,
      score: 20,
    };
  }

  if (isTrapFollowUp && lesson.examTraps.length > 0) {
    return {
      confidence: 'high',
      sourceType: 'followup',
      title: `Common Exam Traps — ${lesson.title}`,
      answer:
        `Exam traps noted in **${lesson.title}** (${lesson.sourcePages}):\n` +
        lesson.examTraps.map((t) => `- ${t}`).join('\n'),
      sourcePages: lesson.sourcePages,
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      faqId: context.lastFaqId,
      score: 20,
    };
  }

  if (isFocusFollowUp) {
    const items = [
      ...lesson.examFocus.map((f) => `- **Exam Focus:** ${f}`),
      ...lesson.keyTakeaways.map((k) => `- **Takeaway:** ${k}`),
    ];
    return {
      confidence: 'high',
      sourceType: 'followup',
      title: `Exam Focus & Takeaways — ${lesson.title}`,
      answer:
        `Key points extracted from **${lesson.title}** (${lesson.sourcePages}):\n` +
        items.join('\n'),
      sourcePages: lesson.sourcePages,
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      faqId: context.lastFaqId,
      score: 20,
    };
  }

  if (isQuizFollowUp) {
    const lessonQuizzes = QUIZ_QUESTIONS.filter((q) => q.lessonId === lesson.id);
    const pool =
      lessonQuizzes.length > 0
        ? lessonQuizzes
        : QUIZ_QUESTIONS.filter((q) => q.moduleId === lesson.moduleId);
    if (pool.length > 0) {
      const sample = pool[Math.floor(Math.random() * Math.min(pool.length, 4))];
      const optionsText =
        sample.type === 'mcq' && sample.options
          ? '\n' +
            sample.options.map((opt, idx) => `- ${String.fromCharCode(65 + idx)}. ${opt}`).join('\n')
          : '';
      const answerReveal =
        sample.type === 'mcq' && sample.options && typeof sample.correctIndex === 'number'
          ? `**Correct Answer:** ${String.fromCharCode(65 + sample.correctIndex)}. ${sample.options[sample.correctIndex]}`
          : `**Answer:** ${sample.canonicalAnswer || (sample.acceptedAnswers || [])[0] || ''}`;

      return {
        confidence: 'high',
        sourceType: 'followup',
        title: `Practice Drill — ${lesson.title}`,
        answer: `${sample.prompt}${optionsText}\n\n${answerReveal}\n\n**Why:** ${sample.explanation}`,
        sourcePages: lesson.sourcePages,
        lessonId: lesson.id,
        moduleId: lesson.moduleId,
        faqId: context.lastFaqId,
        score: 20,
      };
    }
  }

  if (isMoreFollowUp) {
    const detailBlocks = lesson.sections.slice(0, 3).map((sec) => {
      const p = sec.paragraphs.slice(0, 2).join(' ');
      const b = (sec.bullets || []).slice(0, 3).map((item) => `- ${item}`).join('\n');
      return [`**${sec.heading}**`, p, b].filter(Boolean).join('\n');
    });
    return {
      confidence: 'high',
      sourceType: 'followup',
      title: `Deeper Textbook Extract — ${lesson.title}`,
      answer: detailBlocks.join('\n\n'),
      examTip: lesson.examFocus[0],
      sourcePages: lesson.sourcePages,
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      faqId: context.lastFaqId,
      score: 18,
    };
  }

  const hasPronounRef = /\b(it|its|this|that|they|them|those|these)\b/.test(normQuery);
  if (hasPronounRef && rawQuery.trim().length < 70) {
    const queryTokens = tokenizeContent(rawQuery);
    for (const sec of lesson.sections) {
      const secText = normalizeText(
        `${sec.heading} ${sec.paragraphs.join(' ')} ${(sec.bullets || []).join(' ')}`
      );
      if (queryTokens.some((qt) => secText.includes(qt))) {
        const snippet = [
          `**${sec.heading}** (${lesson.title} · ${lesson.sourcePages})`,
          sec.paragraphs[0] || '',
          ...(sec.bullets || []).slice(0, 4).map((b) => `- ${b}`),
        ]
          .filter(Boolean)
          .join('\n');
        return {
          confidence: 'medium',
          sourceType: 'followup',
          title: `${sec.heading} — ${lesson.title}`,
          answer: snippet,
          sourcePages: lesson.sourcePages,
          lessonId: lesson.id,
          moduleId: lesson.moduleId,
          faqId: context.lastFaqId,
          score: 12,
        };
      }
    }
  }

  return null;
}

function extractFromReviewer(
  normQuery: string,
  queryTokens: string[],
  context: ConversationContext
): LocalAnswerResult | null {
  const isWhatIsQuery =
    /^(what is|what are|define|who is|who are|meaning of|explain)\b/.test(normQuery) ||
    queryTokens.length <= 2;

  const subjectPhrase = normQuery
    .replace(/^(what is|what are|define|who is|who are|meaning of|explain|the|a|an)\s+/g, '')
    .trim();

  const scored: { chunk: ExtractedChunk; score: number }[] = [];

  for (const chunk of REVIEWER_INDEX) {
    let score = 0;
    const normHeading = normalizeText(chunk.heading);

    if (subjectPhrase && normHeading === subjectPhrase) {
      score += 18;
    } else if (subjectPhrase && normHeading.includes(subjectPhrase)) {
      score += 11;
    } else if (subjectPhrase && subjectPhrase.length >= 4 && chunk.normText.includes(subjectPhrase)) {
      score += 8;
    }

    const chunkTokenSet = new Set(chunk.tokens);
    let hits = 0;
    for (const qt of queryTokens) {
      if (normHeading.split(' ').includes(qt)) {
        score += 5;
        hits += 1;
      } else if (chunkTokenSet.has(qt)) {
        score += 2.5;
        hits += 1;
      } else if (qt.length >= 4) {
        const stem = qt.slice(0, 5);
        for (const ct of chunkTokenSet) {
          if (ct.startsWith(stem) || (ct.length >= 5 && qt.startsWith(ct.slice(0, 5)))) {
            score += 1.5;
            hits += 1;
            break;
          }
        }
      }
    }

    if (hits === 0) continue;

    const coverage = hits / queryTokens.length;
    if (coverage >= 0.8 && queryTokens.length >= 2) {
      score += 4.5;
    }

    if (isWhatIsQuery && (chunk.kind === 'glossary' || chunk.kind === 'table')) {
      score += 3;
    }

    if (context.lastLessonId && chunk.lessonId === context.lastLessonId && hits >= 1) {
      score += 1.5;
    }

    scored.push({ chunk, score });
  }

  if (scored.length === 0) return null;

  scored.sort((a, b) => b.score - a.score);
  const top = scored[0];

  if (top.score < 6.5) return null;

  const primaryLessonId = top.chunk.lessonId;
  const selectedTexts: string[] = [];
  const seenPrefixes = new Set<string>();

  const pushUnique = (txt: string) => {
    const key = normalizeText(txt).slice(0, 48);
    if (!seenPrefixes.has(key)) {
      seenPrefixes.add(key);
      selectedTexts.push(txt);
    }
  };

  pushUnique(top.chunk.text);

  for (let i = 1; i < scored.length && selectedTexts.length < 4; i += 1) {
    const candidate = scored[i];
    if (candidate.score < Math.max(4.5, top.score * 0.48)) break;
    if (
      candidate.chunk.lessonId === primaryLessonId ||
      candidate.chunk.kind === 'glossary' ||
      candidate.chunk.kind === 'table'
    ) {
      pushUnique(candidate.chunk.text);
    }
  }

  const lesson = LESSONS.find((l) => l.id === primaryLessonId);
  const headerLine = `**From Module ${top.chunk.moduleId} · ${top.chunk.lessonTitle}** *(${top.chunk.sourcePages})*`;
  const formattedPoints =
    selectedTexts.length === 1
      ? selectedTexts[0]
      : selectedTexts.map((t) => `- ${t}`).join('\n');

  return {
    confidence: top.score >= 10 ? 'high' : 'medium',
    sourceType: 'extract',
    title: `${top.chunk.heading} (${top.chunk.lessonTitle})`,
    answer: `${headerLine}\n\n${formattedPoints}`,
    examTip: top.chunk.examTip || lesson?.examFocus[0],
    sourcePages: top.chunk.sourcePages,
    lessonId: top.chunk.lessonId,
    moduleId: top.chunk.moduleId,
    score: top.score,
  };
}

export function findConversationalLocalAnswer(
  rawQuery: string,
  context: ConversationContext = {}
): ConversationalLookupOutcome {
  const normQuery = normalizeText(rawQuery);
  if (!normQuery || normQuery.length < 2) {
    return { match: null, suggestions: [] };
  }

  const summaryMatch = handleSummaryIntent(normQuery, context);
  if (summaryMatch) {
    return { match: summaryMatch, suggestions: [] };
  }

  const followUpMatch = handleFollowUpIntent(rawQuery, normQuery, context);
  if (followUpMatch) {
    return { match: followUpMatch, suggestions: [] };
  }

  const queryTokens = tokenizeContent(rawQuery);
  if (queryTokens.length === 0) {
    return { match: null, suggestions: [] };
  }

  const extracted = extractFromReviewer(normQuery, queryTokens, context);

  const scoredFaqs: { entry: FaqEntry; score: number }[] = [];
  for (const faq of FPE_FAQS) {
    let score = 0;
    const normFaqQ = normalizeText(faq.question);
    if (normQuery === normFaqQ) {
      score += 25;
    }
    const faqTokens = new Set(tokenizeContent(`${faq.question} ${faq.keywords.join(' ')}`));
    for (const kw of faq.keywords) {
      const normKw = normalizeText(kw);
      if (normKw && normKw.includes(' ') && normQuery.includes(normKw)) {
        score += 10;
      }
    }
    let hits = 0;
    for (const qt of queryTokens) {
      if (faqTokens.has(qt)) {
        score += 3.5;
        hits += 1;
      }
    }
    if (hits >= 2 && hits / queryTokens.length >= 0.75) score += 3;
    scoredFaqs.push({ entry: faq, score });
  }
  scoredFaqs.sort((a, b) => b.score - a.score);
  const bestFaq = scoredFaqs[0];

  if (bestFaq && bestFaq.score >= 22) {
    const lesson = LESSONS.find((l) => l.id === bestFaq.entry.lessonId);
    return {
      match: {
        confidence: 'high',
        sourceType: 'faq',
        title: bestFaq.entry.question,
        answer: bestFaq.entry.answer,
        examTip: bestFaq.entry.examTip,
        sourcePages: lesson?.sourcePages,
        lessonId: bestFaq.entry.lessonId,
        moduleId: bestFaq.entry.moduleId,
        faqId: bestFaq.entry.id,
        score: bestFaq.score,
      },
      suggestions: [],
    };
  }

  if (extracted && (!bestFaq || extracted.score >= bestFaq.score * 0.85)) {
    return { match: extracted, suggestions: [] };
  }

  if (bestFaq && bestFaq.score >= 8) {
    const lesson = LESSONS.find((l) => l.id === bestFaq.entry.lessonId);
    return {
      match: {
        confidence: bestFaq.score >= 11 ? 'high' : 'medium',
        sourceType: 'faq',
        title: bestFaq.entry.question,
        answer: bestFaq.entry.answer,
        examTip: bestFaq.entry.examTip,
        sourcePages: lesson?.sourcePages,
        lessonId: bestFaq.entry.lessonId,
        moduleId: bestFaq.entry.moduleId,
        faqId: bestFaq.entry.id,
        score: bestFaq.score,
      },
      suggestions: [],
    };
  }

  if (extracted) {
    return { match: extracted, suggestions: [] };
  }

  const suggestions = scoredFaqs
    .filter((f) => f.score >= 3)
    .slice(0, 4)
    .map((f) => f.entry);

  return { match: null, suggestions };
}

export function findInstantLocalAnswer(rawQuery: string): LocalAnswerResult | null {
  return findConversationalLocalAnswer(rawQuery).match;
}
