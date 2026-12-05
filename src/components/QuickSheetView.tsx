import React from 'react';
import { Printer } from 'lucide-react';

export const QuickSheetView: React.FC = () => {
  return (
    <div className="space-y-5 sm:space-y-6">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100">
            FPE 101 One-Page Quick Sheet (Modules 3–5)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            High-yield definitions, core theorists, timelines, analytical frameworks, and Mindanao customary terms for rapid pre-exam review.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print min-h-[44px] px-4 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Print Cheat Sheet</span>
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {/* Module 3 Core Frameworks */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
            Module 3 · Conflict &amp; Violence Rules
          </h2>

          <div className="space-y-3 text-sm">
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Roots &amp; 7 Core Theorists (Gregg Walker)
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Conflictus</strong> (Latin: collision/clash). <strong>Coser (1956):</strong> struggle over scarce status/power/resources. <strong>Galtung (1969):</strong> dynamic Structure–Attitude–Behavior. <strong>Deutsch (1973):</strong> incompatible/interfering activities. <strong>Wall (1985):</strong> interdependence + goal/perception differences. <strong>Pruitt &amp; Rubin (1986):</strong> perceived divergence of interest. <strong>Conrad (1991):</strong> communicative tension. <strong>Glasl (1994):</strong> sensed incompatibility/impairment.
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Conflict vs. Violence, Levels &amp; 10 Benefits
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Conflict = neutral, constructive (<strong>"Creation With"</strong>); Violence = destructive (<strong>"Power Over"</strong>). Levels: Intrapersonal (Approach–Approach, Avoidance–Avoidance, Approach–Avoidance), Interpersonal (5 Powers: Reward, Coercive, Legitimate, Expert, Referent), Intragroup, Intergroup. <strong>Campbell’s 10 Benefits:</strong> new ideas, verbalize needs, flexibility, listen, patterns, solutions, communication, limits, emotional control, differentiation.
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Prejudice, Discrimination, Oppression &amp; Nonviolence
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>8 Prejudices:</strong> Racism, Sexism, Heterosexism, Classism, Linguicism, Ageism, Looksism, Religious Intolerance. <strong>Laws:</strong> Discrimination Act of 1991 &amp; CEDAW. <strong>Iris Young’s 5 Faces:</strong> Exploitation, Marginalization, Powerlessness, Cultural Imperialism, Violence. <strong>Gene Sharp (198 methods):</strong> Protest/Persuasion, Noncooperation, Intervention → 4 Mechanisms (Conversion, Accommodation, Nonviolent Coercion, Disintegration). <strong>ABC Triangle:</strong> Attitude · Behavior · Context. <strong>Conflict Tree:</strong> Roots (structural) · Trunk (core issue) · Branches (dynamic effects) · Bird/Worm (your intervention).
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Violence Triangle, Toh Swee-Hin &amp; Violent Extremism
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Galtung Triangle:</strong> Direct (subject→object) + Structural (social injustice) + Cultural (flags/norms justifying harm; NO "violent cultures"). <strong>Toh Swee-Hin Matrix (4×4):</strong> Physical, Structural, Socio-Cultural, Ecological across Interpersonal–Global. <strong>Terrorism (UNSC Res 1566):</strong> Intent + Purpose (provoke terror/coerce) + Treaty Offences. <strong>6 Radicalization Drivers:</strong> Ideological, Socio-economic, Political, Personal, Geopolitical, Technological + Push/Pull/Contextual factors.
              </p>
            </div>
          </div>
        </section>

        {/* Mindanao Timeline */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
            Mindanao Facts &amp; Peace Timeline (Mod 3 Lesson 7)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>Demographics &amp; Stats:</strong> 10.2M ha · ~20M people · Tri-people (13 Moro, 18 Lumad, 9+ migrant) · 100% pineapple/rubber/banana exports, 90% lumber, 63% nickel, 48.3% gold · Yet 13 of 20 poorest PH provinces.
          </p>
          <div className="grid grid-cols-1 gap-2 text-xs font-mono-tabular">
            {[
              ['1450', 'Sultanate of Sulu established (followed by Maguindanao & Buayan)'],
              ['1521–1898', 'Spanish Era: divide-and-conquer, 1645 Treaty, 1876 Sulu fleet destruction'],
              ['1889–1945', 'American Regime: 1902 Phil. Bill, Public Land Act, Agricultural Colonies'],
              ['1946–1971', 'Philippine Republic: resettlement, land grabbing, settler political control'],
              ['1972–1975', 'Martial Law, Jabidah/Wao massacres, MNLF founded, Moro–Filipino War'],
              ['1976 / 1977', 'Dec 23, 1976 Tripoli (13 prov/9 cities) · PD 1618 "Divided Autonomy" · MILF split'],
              ['1989', 'RA 6734 Organic Act for ARMM → 4 provinces ratified (LDS, Maguindanao, Sulu, Tawi-Tawi)'],
              ['1996', 'Sept 2 Final Peace Agreement (Ramos–MNLF) · SPCPD & ARMM expansion'],
              ['2000 / 2008', 'Estrada All-out War (2000) · Arroyo MOA-AD halted by SC TRO (2008)'],
              ['2014 / 2018', '2014 CAB (Aquino–MILF) → 2018 RA 11054 (BOL/BARMM) & Duterte 6-Point Agenda'],
            ].map(([yr, desc]) => (
              <div
                key={yr}
                className="flex items-start gap-2.5 sm:gap-3 py-1.5 border-b border-slate-100 dark:border-slate-800/80 last:border-b-0"
              >
                <span className="w-20 sm:w-24 shrink-0 font-semibold text-teal-700 dark:text-teal-400">
                  {yr}
                </span>
                <span className="font-sans text-slate-700 dark:text-slate-300 leading-snug">
                  {desc}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Module 4 Cheat Sheet */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
            Module 4 · Resolving Conflict
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Thomas-Kilmann 5 Modes (Assertive × Cooperative)
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Avoidance</strong> (Low/Low · "Do nothing" · road safety/cooling off) · <strong>Accommodation</strong> (Low/High · "I lose, you win" · when wrong/social credits) · <strong>Compromise</strong> (Med/Med · "Both win &amp; lose some" · equal-power/time deadline) · <strong>Competition</strong> (High/Low · "I win, you lose" · emergencies/unpopular rules) · <strong>Collaboration</strong> (High/High · "I win, you win" · high-stakes goals &amp; relationships).
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Communication, Dialogue &amp; Active Listening
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Communicare</strong> (Latin: sharing). 9 Elements: Speaker, Message, Encoding, Channel, Decoding, Receiver, Feedback, Context, Barrier. <strong>Schilling’s 6 Rules:</strong> Clear, Concrete, "I" messages, Respect, Context/Time, Wishes over demands. <strong>Dialogue Failures (4):</strong> disposition, timing, partner, preparation. <strong>Qualities (4):</strong> Silence, Position, Tension, Patience. <strong>Listening Faculties (6):</strong> Ears, eyes, mind, heart, touch, imagination + 4 cautions (do not fear silence).
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Conventional &amp; Indigenous Mindanao ADR
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Distributive</strong> ("slicing a pie") vs. <strong>Integrative</strong> (mutual gain). <strong>Mediation:</strong> voluntary, neutral has NO decision power; 7 Merits + 7-step Road Map. <strong>Med-Arb:</strong> mediation first, binding decision if failed. <strong>Mindanao Rido ADR (Taritib &amp; Ijmah):</strong> <strong>Salsilah</strong> (lineage tracing), <strong>Katotonganaya</strong> (affinity/consanguinity relatives), <strong>Kapakatotompoktompok</strong> (clan ties), <strong>Bangsa</strong> (nationhood), <strong>Kandori</strong> (thanksgiving feast), <strong>Hiyas/Diyat</strong> (blood money + intermarriage).
              </p>
            </div>
          </div>
        </section>

        {/* Module 5 Cheat Sheet */}
        <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">
            Module 5 · Conflict Transformation as Transcendence
          </h2>
          <div className="space-y-3 text-sm">
            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Lederach’s Journey Metaphor &amp; 6 Principles (2003)
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Peace = dynamic <strong>"process-structure."</strong> <strong>Head:</strong> Envision &amp; respond positively. <strong>Heart:</strong> Relationships (sea) &amp; life-giving ebb/flow (waves). <strong>Hands:</strong> Constructive change processes. <strong>Legs &amp; Feet:</strong> Reduce violence, increase justice in direct interaction &amp; social structures. <strong>6 Principles:</strong> conflict is integral to evolution, strictly non-violent, suited for intractable conflict, gradual/long-term, consensus-driven, no rigid blueprints.
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Hugh Miall’s Expanded Triangle &amp; 5 Transformers (2004)
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Triangle Expansion:</strong> Contradiction → Context · Attitude → Memory · Behavior → Relation. <strong>5 Transformers:</strong> (1) Context (global/regional), (2) Structure (asymmetric→symmetric power), (3) Actor (leadership/goals), (4) Issue (reframing/de-linking), (5) Personal/Elite (change of heart/conciliation).
              </p>
            </div>

            <div>
              <div className="font-semibold text-slate-900 dark:text-slate-100">
                Healing, Humility &amp; Closure
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Healing Tracks:</strong> Physical (body) + Spiritual (mind &amp; spirit). <strong>4 Strategies (20 practices):</strong> Mind Yourself · Mind Others (support group/expert) · Talk to God · Move On (undo destructive habits). <strong>4 Expressions of Humility:</strong> (1) Recognize hurt, (2) Admit fault, (3) Say "I am sorry / I regret," (4) Ask &amp; grant forgiveness → <strong>Closure</strong> ("the end" of conflict; brand new self).
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
