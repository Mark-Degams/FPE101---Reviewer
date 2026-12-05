import React from 'react';
import { DiagramId } from '../types/study';

interface LessonDiagramProps {
  diagramId: DiagramId;
}

export const LessonDiagram: React.FC<LessonDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'conflict-emergence':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Conflict Emergence Sequence">
          <rect x="20" y="34" width="195" height="96" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="117" y="64" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold uppercase tracking-wider">Stage 1</text>
          <text x="117" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Underlying Conditions</text>
          <text x="117" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Scarcity · Unmet needs · Structure</text>

          <path d="M 222 82 L 268 82" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" markerEnd="url(#arrow-teal)" />

          <rect x="276" y="34" width="205" height="96" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="378" y="64" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-semibold uppercase tracking-wider">Stage 2</text>
          <text x="378" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Growing Tensions</text>
          <text x="378" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Perceived divergence · Distrust</text>

          <path d="M 488 82 L 534 82" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />

          <rect x="542" y="34" width="198" height="96" rx="10" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500 dark:stroke-teal-500" strokeWidth="1.5" />
          <text x="641" y="64" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold uppercase tracking-wider">Stage 3</text>
          <text x="641" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Conflict Incident</text>
          <text x="641" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">Latin: conflictus (clash)</text>

          <line x1="20" y1="160" x2="740" y2="160" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <text x="380" y="185" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Key Synthesis: Interdependence + Perceived Incompatibility + Scarce Goals + Attitudes/Behavior Dynamics
          </text>
          <defs>
            <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
          </defs>
        </svg>
      );

    case 'conflict-vs-violence':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Constructive Conflict vs Violence">
          <rect x="20" y="74" width="180" height="82" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="110" y="107" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Conflict Situation</text>
          <text x="110" y="128" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Neutral · Diversity · Unmet Needs</text>

          <path d="M 200 100 L 295 58" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <path d="M 200 130 L 295 172" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2" />

          <rect x="298" y="18" width="440" height="84" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="320" y="45" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Constructive Conflict — "Creation With"</text>
          <text x="320" y="66" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Unconditional respect for autonomy · Active listening · Sets boundaries</text>
          <text x="320" y="84" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Outcome: Innovation, deeper trust, differentiation, sustainable resolution</text>

          <rect x="298" y="128" width="440" height="84" rx="10" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400 dark:stroke-rose-600" strokeWidth="1.5" />
          <text x="320" y="155" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-semibold">Violence (Extreme Response) — "Power Over"</text>
          <text x="320" y="176" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Physical, verbal, emotional, or structural domination ("Do this or else")</text>
          <text x="320" y="194" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Outcome: Broken trust, disconnection, rejection of individual sovereignty</text>
        </svg>
      );

    case 'levels-and-power':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Four Levels of Conflict and Power Bases">
          <rect x="20" y="18" width="350" height="194" rx="12" className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="195" y="42" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">4 Nested Levels of Conflict</text>
          <rect x="44" y="54" width="302" height="142" rx="10" className="fill-slate-100 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700" />
          <text x="195" y="73" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-medium">Intergroup (between clans / organizations)</text>
          <rect x="68" y="83" width="254" height="100" rx="9" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
          <text x="195" y="101" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-medium">Intragroup (within a team or family)</text>
          <rect x="92" y="110" width="206" height="62" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-400" />
          <text x="195" y="128" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11px] font-medium">Interpersonal (between individuals)</text>
          <rect x="120" y="136" width="150" height="28" rx="6" className="fill-teal-600 dark:fill-teal-500" />
          <text x="195" y="154" textAnchor="middle" className="fill-white text-[11px] font-semibold">Intrapersonal (Self)</text>

          <rect x="394" y="18" width="346" height="90" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="414" y="42" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Intrapersonal Dilemmas</text>
          <text x="414" y="63" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Approach–Approach (+ vs +)</text>
          <text x="414" y="80" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Avoidance–Avoidance (− vs −)</text>
          <text x="414" y="97" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Approach–Avoidance (+ and − in 1 choice)</text>

          <rect x="394" y="122" width="346" height="90" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="414" y="146" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">5 Bases of Interpersonal Power</text>
          <text x="414" y="168" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">1. Reward  ·  2. Coercive  ·  3. Legitimate</text>
          <text x="414" y="187" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">4. Expert (skill)  ·  5. Referent (admired/respected)</text>
        </svg>
      );

    case 'oppression-and-nonviolence':
      return (
        <svg viewBox="0 0 760 225" className="w-full h-auto" role="img" aria-label="Escalation from Stereotype to Oppression and Nonviolent Counter-Action">
          <rect x="18" y="22" width="165" height="76" rx="9" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="100" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">1. Stereotype</text>
          <text x="100" y="66" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Cognitive belief</text>
          <text x="100" y="82" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">(Blum · Ramirez)</text>

          <path d="M 185 60 L 208 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="210" y="22" width="165" height="76" rx="9" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="292" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">2. Prejudice</text>
          <text x="292" y="66" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Negative feeling</text>
          <text x="292" y="82" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">(Allport · 8 forms)</text>

          <path d="M 377 60 L 400 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="402" y="22" width="165" height="76" rx="9" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-400 dark:stroke-amber-700" />
          <text x="484" y="48" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[13px] font-semibold">3. Discrimination</text>
          <text x="484" y="66" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Harmful action</text>
          <text x="484" y="82" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">(Franzoi · Prescott)</text>

          <path d="M 569 60 L 592 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="594" y="22" width="148" height="76" rx="9" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400 dark:stroke-rose-700" />
          <text x="668" y="48" textAnchor="middle" className="fill-rose-900 dark:fill-rose-300 text-[13px] font-semibold">4. Oppression</text>
          <text x="668" y="66" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Systemic tyranny</text>
          <text x="668" y="82" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">(Young’s 5 Faces)</text>

          <rect x="18" y="124" width="724" height="82" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="149" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Counter-Mechanisms: Nonviolent Direct Action (Gene Sharp) & Tolerance (UNESCO)</text>
          <text x="380" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">198 Methods: Protest & Persuasion · Noncooperation · Direct Intervention</text>
          <text x="380" y="190" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">4 Change Outcomes: Conversion · Accommodation · Nonviolent Coercion · Disintegration | + Positive Intergroup Contact (Pettigrew)</text>
        </svg>
      );

    case 'abc-triangle':
      return (
        <svg viewBox="0 0 760 260" className="w-full h-auto" role="img" aria-label="Galtung ABC Conflict Triangle">
          <polygon points="380,44 185,205 575,205" className="fill-teal-50/70 dark:fill-teal-950/30 stroke-teal-600 dark:stroke-teal-400" strokeWidth="2.5" />
          <rect x="265" y="12" width="230" height="58" rx="10" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="34" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[13px] font-semibold">A — Attitude (Internal)</text>
          <text x="380" y="54" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Fear of losing power · Resentment · Stereotypes</text>

          <rect x="35" y="176" width="245" height="68" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="157" y="199" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">B — Behavior (Visible)</text>
          <text x="157" y="218" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Riots · Bombings · Imprisonment</text>
          <text x="157" y="233" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">or Dialogue & Negotiation</text>

          <rect x="480" y="176" width="245" height="68" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="602" y="199" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">C — Context / Contradiction</text>
          <text x="602" y="218" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Unjust land ownership · Job scarcity</text>
          <text x="602" y="233" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Unequal resource distribution</text>

          <text x="380" y="148" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12px] font-medium">All three corners reinforce</text>
          <text x="380" y="165" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12px] font-medium">each other dynamically</text>
        </svg>
      );

    case 'conflict-tree':
      return (
        <svg viewBox="0 0 760 265" className="w-full h-auto" role="img" aria-label="Conflict Tree Analysis Model">
          {/* Canopy / Branches */}
          <ellipse cx="235" cy="68" rx="150" ry="52" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="2" />
          <text x="235" y="56" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Branches & Leaves</text>
          <text x="235" y="76" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Dynamic Factors & Visible Effects</text>
          <text x="235" y="92" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">(Fear, escalation, displacement)</text>

          {/* Trunk */}
          <rect x="200" y="116" width="70" height="72" rx="4" className="fill-amber-100 dark:fill-amber-900/50 stroke-amber-600 dark:stroke-amber-500" strokeWidth="1.5" />
          <text x="235" y="148" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[12px] font-semibold">TRUNK</text>
          <text x="235" y="164" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10px]">Core Issue</text>

          {/* Ground */}
          <line x1="55" y1="188" x2="415" y2="188" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" strokeDasharray="5 4" />

          {/* Roots */}
          <path d="M 215 188 Q 175 220 120 242 M 235 188 L 235 245 M 255 188 Q 295 220 350 242" className="stroke-slate-600 dark:stroke-slate-400 fill-none" strokeWidth="3" />
          <text x="235" y="258" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-semibold">Roots — Structural / Static Root Causes</text>

          {/* Explanatory Legend */}
          <rect x="435" y="22" width="305" height="68" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="452" y="45" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-semibold">1. Dynamic Factors (Short Horizon)</text>
          <text x="452" y="64" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Communication & escalation; respond quickly to</text>
          <text x="452" y="79" className="fill-slate-600 dark:fill-slate-400 text-[11px]">agile diplomacy ("quick money" interventions).</text>

          <rect x="435" y="102" width="305" height="62" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="452" y="124" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-semibold">2. Manifest Core Problem</text>
          <text x="452" y="144" className="fill-slate-600 dark:fill-slate-400 text-[11px]">The explicit topic disputing groups argue over.</text>

          <rect x="435" y="176" width="305" height="72" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="452" y="198" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">3. Structural Factors (Long Horizon)</text>
          <text x="452" y="217" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Deep injustice & Human Needs; if ignored,</text>
          <text x="452" y="232" className="fill-slate-600 dark:fill-slate-400 text-[11px]">the conflict inevitably regrows later.</text>
        </svg>
      );

    case 'mindanao-timeline':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Mindanao Conflict and Peace Timeline 1450 to 2018">
          <line x1="35" y1="110" x2="725" y2="110" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          {[
            { x: 55, yr: '1450', lbl: 'Sulu Sultanate', top: true },
            { x: 145, yr: '1521–1945', lbl: 'Spanish/US Land Acts', top: false },
            { x: 245, yr: '1972', lbl: 'Martial Law & MNLF', top: true },
            { x: 345, yr: '1976–77', lbl: 'Tripoli · MILF Split', top: false },
            { x: 445, yr: '1989 / 96', lbl: 'ARMM · FPA', top: true },
            { x: 545, yr: '2000 / 08', lbl: 'All-Out War · MOA-AD', top: false },
            { x: 635, yr: '2014', lbl: 'CAB Signed', top: true },
            { x: 710, yr: '2018', lbl: 'RA 11054 BOL', top: false },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.x} cy="110" r="7" className="fill-teal-600 dark:fill-teal-400 stroke-white dark:stroke-slate-900" strokeWidth="2" />
              <line x1={node.x} y1="110" x2={node.x} y2={node.top ? 65 : 155} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={node.x} y={node.top ? 42 : 173} textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold font-mono">{node.yr}</text>
              <text x={node.x} y={node.top ? 57 : 189} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-medium">{node.lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'violence-triangle':
      return (
        <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="Johan Galtung Violence Triangle">
          <polygon points="380,45 180,195 580,195" className="fill-rose-50/50 dark:fill-rose-950/25 stroke-rose-500 dark:stroke-rose-500" strokeWidth="2.5" />
          <rect x="255" y="14" width="250" height="58" rx="10" className="fill-white dark:fill-slate-900 stroke-rose-500" strokeWidth="1.5" />
          <text x="380" y="36" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[13px] font-semibold">Direct / Personal Violence</text>
          <text x="380" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Visible event · Identifiable offender & victim</text>

          <rect x="40" y="168" width="265" height="66" rx="10" className="fill-white dark:fill-slate-900 stroke-amber-500" strokeWidth="1.5" />
          <text x="172" y="191" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[13px] font-semibold">Indirect / Structural Violence</text>
          <text x="172" y="210" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Systemic social injustice · Impersonal</text>
          <text x="172" y="225" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">Poverty, unequal healthcare, pollution</text>

          <rect x="455" y="168" width="265" height="66" rx="10" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="587" y="191" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[13px] font-semibold">Cultural Violence</text>
          <text x="587" y="210" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Norms, symbols & ideologies legitimizing</text>
          <text x="587" y="225" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">Direct and Structural violence</text>

          <text x="380" y="146" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11.5px] font-medium">All three forms breed each other</text>
        </svg>
      );

    case 'extremism-drivers':
      return (
        <svg viewBox="0 0 760 225" className="w-full h-auto" role="img" aria-label="Violent Extremism Push Pull and Contextual Factors">
          <rect x="20" y="20" width="210" height="185" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="125" y="45" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[13px] font-semibold">Push Factors</text>
          <text x="36" y="72" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Marginalization & inequality</text>
          <text x="36" y="94" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Persecution & discrimination</text>
          <text x="36" y="116" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Poor access to education</text>
          <text x="36" y="138" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Denial of civil liberties</text>
          <text x="36" y="160" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Historical grievances</text>

          <rect x="255" y="20" width="220" height="185" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="365" y="45" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[13px] font-semibold">Pull Factors</text>
          <text x="272" y="72" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Compelling group narrative</text>
          <text x="272" y="94" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Jobs, revenue, services</text>
          <text x="272" y="116" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Sense of belonging & identity</text>
          <text x="272" y="138" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Promise of adventure/comfort</text>
          <text x="272" y="160" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Online propaganda & encryption</text>

          <rect x="500" y="20" width="240" height="86" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="620" y="44" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Contextual Terrain</text>
          <text x="516" y="66" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Fragile states · Weak rule of law</text>
          <text x="516" y="85" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Corruption & systemic criminality</text>

          <rect x="500" y="120" width="240" height="85" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="620" y="144" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Terrorism (UNSC Res 1566)</text>
          <text x="516" y="166" className="fill-slate-700 dark:fill-slate-300 text-[11px]">1. Intent (harm/hostages)</text>
          <text x="516" y="183" className="fill-slate-700 dark:fill-slate-300 text-[11px]">2. Purpose (deliberate fear/terror)</text>
          <text x="516" y="199" className="fill-slate-700 dark:fill-slate-300 text-[11px]">3. Specific treaty offences</text>
        </svg>
      );

    case 'thomas-kilmann':
      return (
        <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="Thomas-Kilmann 5 Conflict Response Modes">
          {/* Axes */}
          <line x1="150" y1="225" x2="660" y2="225" className="stroke-slate-500" strokeWidth="2" />
          <line x1="150" y1="225" x2="150" y2="25" className="stroke-slate-500" strokeWidth="2" />
          <text x="405" y="255" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">COOPERATIVENESS (Concern for Relationships) →</text>
          <text x="72" y="125" textAnchor="middle" transform="rotate(-90 72 125)" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">ASSERTIVENESS (Goals) →</text>

          {/* 5 Modes */}
          <rect x="172" y="34" width="185" height="58" rx="8" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-400" />
          <text x="264" y="57" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12.5px] font-semibold">Competing</text>
          <text x="264" y="76" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Win, You Lose</text>

          <rect x="462" y="34" width="185" height="58" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.5" />
          <text x="554" y="57" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Collaborating</text>
          <text x="554" y="76" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Win, You Win</text>

          <rect x="317" y="102" width="185" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-400" />
          <text x="409" y="124" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[12.5px] font-semibold">Compromising</text>
          <text x="409" y="142" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Both Win & Lose Some</text>

          <rect x="172" y="160" width="185" height="54" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="264" y="182" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">Avoiding</text>
          <text x="264" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Do Nothing (Lose–Lose)</text>

          <rect x="462" y="160" width="185" height="54" rx="8" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-400" />
          <text x="554" y="182" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12.5px] font-semibold">Accommodating</text>
          <text x="554" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Lose, You Win</text>
        </svg>
      );

    case 'communication-dialogue':
      return (
        <svg viewBox="0 0 760 210" className="w-full h-auto" role="img" aria-label="Communication Loop and Dialogue Dispositions">
          <rect x="25" y="40" width="145" height="66" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="97" y="68" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Speaker / Sender</text>
          <text x="97" y="88" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Encoding · "I" Messages</text>

          <path d="M 172 62 L 262 62" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <rect x="265" y="34" width="225" height="78" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="377" y="60" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Message & Channel (Medium)</text>
          <text x="377" y="80" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Context · Time & Place · Barriers</text>
          <text x="377" y="97" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px]">Wishes instead of Demands</text>

          <path d="M 492 62 L 585 62" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <rect x="588" y="40" width="148" height="66" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="662" y="68" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Receiver</text>
          <text x="662" y="88" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Decoding · Listening</text>

          <path d="M 662 110 C 662 150, 97 150, 97 110" className="stroke-slate-400 dark:stroke-slate-500 fill-none" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="380" y="148" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11.5px] font-medium">Feedback Loop + Clarification</text>

          <rect x="25" y="166" width="711" height="34" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="380" y="187" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">
            Dialogue Dispositions: Openness · Respect · Wonder · Understanding · Humility · Love
          </text>
        </svg>
      );

    case 'active-listening':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="Active Listening Whole-Person Cycle">
          {[
            { x: 20, num: '1–2', title: 'Hear Content & Feelings', sub: 'Words, tone & emotions' },
            { x: 205, num: '3–4', title: 'Observe & Affirm', sub: 'Verbal + nonverbal cues' },
            { x: 390, num: '5', title: 'Spot Mixed Signals', sub: 'Notice contradictions' },
            { x: 575, num: '6–7', title: 'Reflect & Verify', sub: 'Restate & invite feedback' },
          ].map((b, idx) => (
            <g key={idx}>
              <rect x={b.x} y="30" width="165" height="92" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x={b.x + 82} y="55" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold">Skills {b.num}</text>
              <text x={b.x + 82} y="78" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{b.title}</text>
              <text x={b.x + 82} y="100" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{b.sub}</text>
            </g>
          ))}
          <rect x="20" y="142" width="720" height="46" rx="9" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="380" y="170" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12px] font-medium">
            Healing Effect: Non-judgmental space + Patience with silence → Reaffirms self-worth & genuine connection
          </text>
        </svg>
      );

    case 'mediation-roadmap':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Mediation Intervention Roadmap">
          <rect x="18" y="24" width="150" height="176" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="93" y="54" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-semibold">1. Pre-Mediation</text>
          <text x="93" y="82" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Conciliation</text>
          <text x="93" y="102" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">& Conflict Mapping</text>

          <rect x="188" y="24" width="385" height="176" rx="10" className="fill-teal-50/70 dark:fill-teal-950/40 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="48" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">2. Formal Mediation Road Map (7 Steps)</text>
          <text x="205" y="76" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">1. Mediator’s Opening Remarks</text>
          <text x="205" y="96" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">2. Parties Share Perspectives on the Problem</text>
          <text x="205" y="116" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">3. Mediator’s Summary of Issues</text>
          <text x="205" y="136" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">4. Problem Solving on Each Issue</text>
          <text x="205" y="156" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">5. Reaching Closure (Packaging Agreements)</text>
          <text x="205" y="176" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">6. Writing & Signing  →  7. Healing & Reconciliation</text>

          <rect x="593" y="24" width="150" height="176" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="668" y="54" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-semibold">3. Post-Mediation</text>
          <text x="668" y="82" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Monitoring &</text>
          <text x="668" y="102" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Evaluation</text>
          <text x="668" y="142" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px]">(Or Med-Arb binding</text>
          <text x="668" y="157" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px]">decision if deadlocked)</text>
        </svg>
      );

    case 'traditional-mindanao-adr':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Traditional Mindanao Rido Resolution Process">
          {[
            { x: 18, step: 'Step 1', title: 'Salsilah Tracing', sub: 'Katotonganaya & Bangsa' },
            { x: 202, step: 'Step 2', title: 'Elder Mediation', sub: 'Facts, counseling & terms' },
            { x: 386, step: 'Step 3', title: 'Kandori Feast', sub: 'Public LGU/clan covenant' },
            { x: 570, step: 'Step 4', title: 'Hiyas & Healing', sub: 'Blood money & intermarriage' },
          ].map((n, idx) => (
            <g key={idx}>
              <rect x={n.x} y="34" width="170" height="106" rx="10" className={idx === 2 ? 'fill-teal-50 dark:fill-teal-950/60 stroke-teal-500' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'} strokeWidth="1.5" />
              <text x={n.x + 85} y="60" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold uppercase">{n.step}</text>
              <text x={n.x + 85} y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">{n.title}</text>
              <text x={n.x + 85} y="110" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{n.sub}</text>
            </g>
          ))}
          <text x="380" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Goal: Transform Rido (clan feud) by restoring shared kinship, honor, and community harmony
          </text>
        </svg>
      );

    case 'lederach-transformation':
      return (
        <svg viewBox="0 0 760 245" className="w-full h-auto" role="img" aria-label="Lederach Journey Metaphor and Miall Expanded Triangle">
          <rect x="20" y="20" width="340" height="205" rx="12" className="fill-teal-50/60 dark:fill-teal-950/35 stroke-teal-500" strokeWidth="1.5" />
          <text x="190" y="46" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Lederach’s Journey Metaphor (2003)</text>
          <text x="40" y="78" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Head:</text>
          <text x="95" y="78" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Envision & respond positively</text>
          <text x="40" y="112" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Heart:</text>
          <text x="95" y="112" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Relationships & life-giving ebb/flow</text>
          <text x="40" y="146" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Hands:</text>
          <text x="95" y="146" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Constructive hands-on change processes</text>
          <text x="40" y="180" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Legs/Feet:</text>
          <text x="115" y="180" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Reduce violence & increase justice</text>
          <text x="40" y="204" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Peace = dynamic "process-structure"</text>

          <rect x="385" y="20" width="355" height="205" rx="12" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="562" y="46" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Hugh Miall’s Expanded Triangle & 5 Transformers</text>
          <text x="405" y="76" className="fill-teal-700 dark:fill-teal-300 text-[11.5px] font-medium">• Contradiction → Context | Attitude → Memory | Behavior → Relation</text>
          <text x="405" y="108" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">1. Context Transformations (Global/Regional)</text>
          <text x="405" y="130" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">2. Structure Transformations (Power & Markets)</text>
          <text x="405" y="152" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">3. Actor Transformations (Leadership & Goals)</text>
          <text x="405" y="174" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">4. Issue Transformations (Reframing & De-linking)</text>
          <text x="405" y="196" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">5. Personal / Elite Transformations (Heart & Will)</text>
        </svg>
      );

    case 'healing-spiral':
      return (
        <svg viewBox="0 0 760 215" className="w-full h-auto" role="img" aria-label="Physical and Spiritual Healing Strategies">
          <rect x="20" y="24" width="340" height="72" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="190" y="52" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Physical Healing (Body)</text>
          <text x="190" y="74" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Meditation · Calm breathing · Rest & physical care</text>

          <rect x="400" y="24" width="340" height="72" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="570" y="52" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Spiritual Healing (Mind & Spirit)</text>
          <text x="570" y="74" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Empathy · Prayer · Forgiveness · Releasing bitterness</text>

          {[
            { x: 20, t: '1. Mind Yourself', d: 'Quiet reflection & lessons' },
            { x: 205, t: '2. Mind Others', d: 'Sympathy & support group' },
            { x: 390, t: '3. Talk to God', d: 'Prayer, mercy & guidance' },
            { x: 575, t: '4. Move On', d: 'Undo harm & widen view' },
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="122" width="165" height="68" rx="9" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x={s.x + 82} y="150" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{s.t}</text>
              <text x={s.x + 82} y="170" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{s.d}</text>
            </g>
          ))}
        </svg>
      );

    case 'humility-closure':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="Expressions of Humility Leading to Closure">
          {[
            { x: 18, num: '1', t: 'Recognize Hurt', s: 'See the brokenness' },
            { x: 165, num: '2', t: 'Admit Fault', s: 'Own your role' },
            { x: 312, num: '3', t: 'Express Regret', s: '"I am sorry"' },
            { x: 459, num: '4', t: 'Forgiveness', s: 'Ask & grant freely' },
          ].map((c, idx) => (
            <g key={idx}>
              <rect x={c.x} y="38" width="132" height="92" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x={c.x + 66} y="62" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold">Humility {c.num}</text>
              <text x={c.x + 66} y="85" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{c.t}</text>
              <text x={c.x + 66} y="106" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">{c.s}</text>
            </g>
          ))}
          <rect x="606" y="38" width="136" height="92" rx="10" className="fill-teal-600 dark:fill-teal-500" />
          <text x="674" y="75" textAnchor="middle" className="fill-white text-[14px] font-semibold">Closure</text>
          <text x="674" y="96" textAnchor="middle" className="fill-teal-50 text-[11px]">End of Conflict</text>
          <text x="674" y="112" textAnchor="middle" className="fill-teal-50 text-[11px]">Brand New Self</text>

          <text x="380" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Humility neutralizes pride and arrogance, turning past brokenness into a renewed relationship
          </text>
        </svg>
      );
  }
};
