import React from 'react';
import { StudyBlock } from '../types/revision';

interface ExamDiagramProps {
  diagramId: NonNullable<StudyBlock['diagramId']>;
}

export const ExamDiagram: React.FC<ExamDiagramProps> = ({ diagramId }) => {
  if (diagramId === 'merise-inscription') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <svg viewBox="0 0 380 185" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Diagramme de flux d’inscription universitaire">
          <text x="16" y="24" className="fill-slate-500 text-[10px] font-semibold">1. Diagramme des flux</text>
          <rect x="20" y="64" width="106" height="58" rx="8" className="fill-white stroke-slate-400" strokeWidth="1.5" />
          <text x="73" y="90" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">Étudiant</text>
          <text x="73" y="106" textAnchor="middle" className="fill-slate-500 text-[10px]">Acteur externe</text>

          <rect x="228" y="54" width="132" height="78" rx="8" className="fill-blue-50 stroke-blue-600" strokeWidth="1.5" />
          <text x="294" y="88" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">Service</text>
          <text x="294" y="104" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold">d’inscription</text>

          <line x1="126" y1="74" x2="222" y2="74" className="stroke-blue-600" strokeWidth="1.5" />
          <polygon points="228,74 219,70 219,78" className="fill-blue-600" />
          <text x="177" y="66" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-medium">1. Candidature</text>

          <line x1="228" y1="98" x2="132" y2="98" className="stroke-emerald-600" strokeWidth="1.5" />
          <polygon points="126,98 135,94 135,102" className="fill-emerald-600" />
          <text x="177" y="112" textAnchor="middle" className="fill-emerald-700 text-[9px] font-medium">2a. Acceptation</text>

          <line x1="228" y1="128" x2="132" y2="128" className="stroke-rose-600" strokeWidth="1.5" strokeDasharray="4 3" />
          <polygon points="126,128 135,124 135,132" className="fill-rose-600" />
          <text x="177" y="143" textAnchor="middle" className="fill-rose-700 text-[9px] font-medium">2b. Rejet</text>
        </svg>

        <svg viewBox="0 0 380 185" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Modèle Conceptuel des Traitements">
          <text x="16" y="24" className="fill-slate-500 text-[10px] font-semibold">2. MCT — Traitement candidature</text>
          <ellipse cx="190" cy="46" rx="88" ry="16" className="fill-white stroke-slate-400" strokeWidth="1.3" />
          <text x="190" y="50" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-medium">Candidature reçue</text>
          <line x1="190" y1="62" x2="190" y2="75" className="stroke-slate-400" strokeWidth="1.3" />

          <rect x="64" y="75" width="252" height="50" rx="6" className="fill-blue-50 stroke-blue-600" strokeWidth="1.5" />
          <text x="190" y="96" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold">Traitement inscription</text>
          <text x="190" y="112" textAnchor="middle" className="fill-slate-600 text-[9.5px]">Vérifier la disponibilité du cours</text>

          <line x1="120" y1="125" x2="100" y2="144" className="stroke-emerald-600" strokeWidth="1.3" />
          <line x1="260" y1="125" x2="280" y2="144" className="stroke-rose-600" strokeWidth="1.3" />

          <ellipse cx="96" cy="159" rx="76" ry="16" className="fill-emerald-50 stroke-emerald-600" strokeWidth="1.3" />
          <text x="96" y="163" textAnchor="middle" className="fill-emerald-800 text-[9.5px] font-medium">Disponible → Accepté</text>

          <ellipse cx="284" cy="159" rx="76" ry="16" className="fill-rose-50 stroke-rose-600" strokeWidth="1.3" />
          <text x="284" y="163" textAnchor="middle" className="fill-rose-800 text-[9.5px] font-medium">Indisponible → Rejet</text>
        </svg>
      </div>
    );
  }

  if (diagramId === 'network-topology') {
    return (
      <svg viewBox="0 0 680 230" className="w-full h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Topologie réseau H1, H2, H3, R1 et R2">
        {/* Subnet 1 */}
        <rect x="20" y="20" width="210" height="84" rx="8" className="fill-white stroke-slate-300" strokeDasharray="4 3" />
        <text x="32" y="38" className="fill-slate-500 text-[10px] font-mono">128.96.34.0/25 (.128 mask)</text>
        <rect x="34" y="54" width="66" height="34" rx="6" className="fill-blue-600" />
        <text x="67" y="75" textAnchor="middle" className="fill-white text-[12px] font-semibold">H1</text>
        <text x="67" y="99" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">.34.15</text>
        <line x1="100" y1="71" x2="152" y2="71" className="stroke-blue-600" strokeWidth="2" />
        <circle cx="176" cy="71" r="24" className="fill-blue-50 stroke-blue-600" strokeWidth="2" />
        <text x="176" y="75" textAnchor="middle" className="fill-blue-900 text-[12px] font-bold">R1</text>
        <text x="130" y="63" textAnchor="middle" className="fill-blue-700 text-[9px] font-mono">.34.1</text>

        {/* Subnet 2 (middle) */}
        <rect x="248" y="66" width="224" height="96" rx="8" className="fill-white stroke-slate-300" strokeDasharray="4 3" />
        <text x="260" y="84" className="fill-slate-500 text-[10px] font-mono">128.96.34.128/25 (.128 mask)</text>
        <line x1="196" y1="84" x2="292" y2="122" className="stroke-blue-600" strokeWidth="2" />
        <text x="234" y="122" textAnchor="middle" className="fill-blue-700 text-[9px] font-mono">.34.130</text>

        <circle cx="320" cy="122" r="24" className="fill-blue-50 stroke-blue-600" strokeWidth="2" />
        <text x="320" y="126" textAnchor="middle" className="fill-blue-900 text-[12px] font-bold">R2</text>
        <text x="275" y="142" textAnchor="middle" className="fill-blue-700 text-[9px] font-mono">.34.129</text>

        <line x1="344" y1="122" x2="394" y2="122" className="stroke-blue-600" strokeWidth="2" />
        <rect x="394" y="105" width="64" height="34" rx="6" className="fill-blue-600" />
        <text x="426" y="126" textAnchor="middle" className="fill-white text-[12px] font-semibold">H2</text>
        <text x="426" y="152" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">.34.139</text>

        {/* Subnet 3 (bottom) */}
        <rect x="490" y="128" width="170" height="82" rx="8" className="fill-white stroke-slate-300" strokeDasharray="4 3" />
        <text x="502" y="146" className="fill-slate-500 text-[10px] font-mono">128.96.33.0/24</text>
        <line x1="336" y1="141" x2="520" y2="176" className="stroke-emerald-600" strokeWidth="2" />
        <text x="430" y="182" textAnchor="middle" className="fill-emerald-700 text-[9px] font-mono">R2 → .33.1</text>
        <rect x="520" y="160" width="66" height="34" rx="6" className="fill-blue-600" />
        <text x="553" y="181" textAnchor="middle" className="fill-white text-[12px] font-semibold">H3</text>
        <text x="618" y="181" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">.33.14</text>
      </svg>
    );
  }

  if (diagramId === 'venn-languages') {
    return (
      <svg viewBox="0 0 420 210" className="w-full max-w-lg h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Diagramme de Venn SN Q3">
        <circle cx="155" cy="90" r="64" className="fill-blue-500/10 stroke-blue-600/70" strokeWidth="1.6" />
        <circle cx="265" cy="90" r="64" className="fill-emerald-500/10 stroke-emerald-600/70" strokeWidth="1.6" />
        <circle cx="170" cy="145" r="54" className="fill-amber-500/10 stroke-amber-600/70" strokeWidth="1.6" />
        <circle cx="250" cy="145" r="54" className="fill-rose-500/10 stroke-rose-600/70" strokeWidth="1.6" />

        <text x="128" y="22" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">Indian</text>
        <text x="292" y="22" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">Chinese</text>
        <text x="108" y="200" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">Italian</text>
        <text x="312" y="200" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold">Mexican</text>

        <text x="125" y="84" textAnchor="middle" className="fill-slate-800 text-[12px] font-mono">25</text>
        <text x="295" y="84" textAnchor="middle" className="fill-slate-800 text-[12px] font-mono">35</text>
        {/* Highlighted answer 10 */}
        <circle cx="210" cy="70" r="16" className="fill-blue-600" />
        <text x="210" y="75" textAnchor="middle" className="fill-white text-[12px] font-bold font-mono">10</text>
        <text x="155" y="130" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">12</text>
        <text x="195" y="114" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">5</text>
        <text x="225" y="122" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">10</text>
        <text x="268" y="126" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">4</text>
        <text x="242" y="140" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">3</text>
        <text x="148" y="170" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">30</text>
        <text x="210" y="168" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">8</text>
        <text x="275" y="170" textAnchor="middle" className="fill-slate-800 text-[11px] font-mono">20</text>
      </svg>
    );
  }

  if (diagramId === 'multigraph-gi321') {
    return (
      <svg viewBox="0 0 380 180" className="w-full max-w-md h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Multigraphe non simple GI 321">
        {/* Parallel edges e4, e5 between v4 (110,45) and v1 (110,140) */}
        <path d="M 110 45 Q 72 92 110 140" fill="none" className="stroke-blue-600" strokeWidth="1.8" />
        <path d="M 110 45 Q 148 92 110 140" fill="none" className="stroke-blue-600" strokeWidth="1.8" />
        <text x="72" y="96" className="fill-blue-700 text-[10px] font-mono">e₅</text>
        <text x="140" y="96" className="fill-blue-700 text-[10px] font-mono">e₄</text>
        {/* Loop e6 on v4 */}
        <path d="M 110 45 C 58 10, 50 75, 110 45" fill="none" className="stroke-amber-600" strokeWidth="1.8" />
        <text x="48" y="42" className="fill-amber-700 text-[10px] font-mono">e₆ (boucle)</text>
        {/* Loop e7 on v2 */}
        <path d="M 270 140 C 325 112, 325 170, 270 140" fill="none" className="stroke-amber-600" strokeWidth="1.8" />
        <text x="318" y="144" className="fill-amber-700 text-[10px] font-mono">e₇</text>
        {/* Normal edges */}
        <line x1="110" y1="45" x2="270" y2="45" className="stroke-slate-500" strokeWidth="1.6" />
        <line x1="270" y1="45" x2="270" y2="140" className="stroke-slate-500" strokeWidth="1.6" />
        <line x1="110" y1="140" x2="270" y2="140" className="stroke-slate-500" strokeWidth="1.6" />
        <text x="190" y="37" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">e₃</text>
        <text x="282" y="96" className="fill-slate-600 text-[10px] font-mono">e₂</text>
        <text x="190" y="156" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">e₁</text>
        {/* Vertices */}
        {[
          { x: 110, y: 140, label: 'v₁' },
          { x: 270, y: 140, label: 'v₂' },
          { x: 270, y: 45, label: 'v₃' },
          { x: 110, y: 45, label: 'v₄' },
        ].map((v) => (
          <g key={v.label}>
            <circle cx={v.x} cy={v.y} r="7" className="fill-blue-600" />
            <text x={v.x} y={v.y - 12} textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold font-mono">{v.label}</text>
          </g>
        ))}
      </svg>
    );
  }

  // simplex-farmer
  return (
    <svg viewBox="0 0 360 220" className="w-full max-w-md h-auto rounded-lg bg-slate-50 border border-slate-200" role="img" aria-label="Région admissible du problème de l’agriculteur">
      <line x1="42" y1="186" x2="330" y2="186" className="stroke-slate-400" strokeWidth="1.2" />
      <line x1="42" y1="186" x2="42" y2="20" className="stroke-slate-400" strokeWidth="1.2" />
      {/* scale: 1 unit = 42px on x, 42px on y; origin (42, 186) */}
      {/* Feasible polygon: (0,0), (4,0), (3,2), (1,3), (0,3) */}
      <polygon
        points="42,186 210,186 168,102 84,60 42,60"
        className="fill-blue-600/15 stroke-blue-600"
        strokeWidth="1.8"
      />
      {/* Optimum D(3,2) */}
      <circle cx="168" cy="102" r="5.5" className="fill-blue-600" />
      <text x="180" y="96" className="fill-blue-700 text-[10.5px] font-semibold font-mono">D(3, 2) → Z = 22</text>
      <text x="88" y="52" className="fill-slate-600 text-[9.5px] font-mono">(1, 3)</text>
      <text x="210" y="202" textAnchor="middle" className="fill-slate-600 text-[9.5px] font-mono">4</text>
      <text x="320" y="202" className="fill-slate-500 text-[10px]">x (concombres)</text>
      <text x="24" y="64" textAnchor="end" className="fill-slate-600 text-[9.5px] font-mono">3</text>
      <text x="50" y="28" className="fill-slate-500 text-[10px]">y (oignons)</text>
    </svg>
  );
};
