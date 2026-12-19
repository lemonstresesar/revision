import React, { useMemo, useState } from 'react';
import { Subject } from '../types/revision';
import {
  analyzeIPv4Subnet,
  computeDivisibilityInclusionExclusion,
  computeGroupedStats,
  computeOhadaBalance,
  convertToIEEE754,
  evalCosMinusX,
  evalExamCubic,
  evalSquareMinusTwo,
  runDichotomy,
  solveFarmerLP,
} from '../utils/mathLabs';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

interface InteractiveLabProps {
  labType: NonNullable<Subject['hasLab']>;
}

export const InteractiveLab: React.FC<InteractiveLabProps> = ({ labType }) => {
  if (labType === 'dichotomy-ieee') return <DichotomyAndIEEELab />;
  if (labType === 'venn-graph') return <VennAndGraphLab />;
  if (labType === 'stats-grouped') return <GroupedStatsLab />;
  if (labType === 'subnet-ipv4') return <SubnetIPv4Lab />;
  if (labType === 'ohada-balance') return <OhadaBalanceLab />;
  return <SimplexFarmerLab />;
};

const DichotomyAndIEEELab: React.FC = () => {
  const [fnKey, setFnKey] = useState<'cubic' | 'sqrt2' | 'cosx'>('cubic');
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const [iters, setIters] = useState(4);
  const [ieeeInput, setIeeeInput] = useState('85.125');

  const fn = fnKey === 'cubic' ? evalExamCubic : fnKey === 'sqrt2' ? evalSquareMinusTwo : evalCosMinusX;
  const steps = useMemo(() => runDichotomy(fn, a, b, iters), [fn, a, b, iters]);
  const ieeeVal = Number(ieeeInput.replace(',', '.'));
  const ieee = useMemo(
    () => (Number.isFinite(ieeeVal) ? convertToIEEE754(ieeeVal) : null),
    [ieeeVal]
  );

  const selectPreset = (key: 'cubic' | 'sqrt2' | 'cosx') => {
    setFnKey(key);
    if (key === 'cubic') {
      setA(0);
      setB(1);
    } else if (key === 'sqrt2') {
      setA(1);
      setB(2);
    } else {
      setA(0);
      setB(1);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Simulateur de dichotomie
            </h3>
            <p className="text-xs text-slate-500">
              cₙ = (aₙ + bₙ) / 2 — vérifiez pas à pas les itérations de l’examen.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {[
              { id: 'cubic', label: 'x³−4x+1' },
              { id: 'sqrt2', label: 'x²−2' },
              { id: 'cosx', label: 'cos(x)−x' },
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPreset(p.id as 'cubic' | 'sqrt2' | 'cosx')}
                className={`px-2.5 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  fnKey === p.id
                    ? 'bg-white text-blue-600 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          <label className="block text-xs font-medium text-slate-600">
            Borne a
            <input
              type="number"
              step="0.1"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Borne b
            <input
              type="number"
              step="0.1"
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
            />
          </label>
          <label className="block text-xs font-medium text-slate-600">
            Itérations : <span className="font-mono tabular-nums">{iters}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={iters}
              onChange={(e) => setIters(Number(e.target.value))}
              className="mt-3 w-full accent-blue-600"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono tabular-nums border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-3 font-medium">n</th>
                <th className="py-2 pr-3 font-medium">aₙ</th>
                <th className="py-2 pr-3 font-medium">bₙ</th>
                <th className="py-2 pr-3 font-medium">cₙ</th>
                <th className="py-2 pr-3 font-medium">f(cₙ)</th>
                <th className="py-2 font-medium">Signe</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s) => (
                <tr key={s.n} className="border-b border-slate-100">
                  <td className="py-2 pr-3 text-slate-500">{s.n}</td>
                  <td className="py-2 pr-3">{s.a.toFixed(4)}</td>
                  <td className="py-2 pr-3">{s.b.toFixed(4)}</td>
                  <td className="py-2 pr-3 font-semibold text-blue-600">{s.c.toFixed(4)}</td>
                  <td className="py-2 pr-3">{s.fc.toFixed(6)}</td>
                  <td className={`py-2 font-semibold ${s.sign === '+' ? 'text-emerald-700' : s.sign === '-' ? 'text-rose-700' : 'text-slate-500'}`}>
                    {s.sign === '+' ? 'Positif (+)' : s.sign === '-' ? 'Négatif (−)' : 'Exact (0)'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Convertisseur IEEE 754 (32 bits)
            </h3>
            <p className="text-xs text-slate-500">
              Essayez <button type="button" onClick={() => setIeeeInput('85.125')} className="underline hover:text-blue-600 cursor-pointer">85.125</button> ou{' '}
              <button type="button" onClick={() => setIeeeInput('46.32')} className="underline hover:text-blue-600 cursor-pointer">46.32</button> (examen SN).
            </p>
          </div>
          <label className="text-xs font-medium text-slate-600">
            Nombre décimal
            <input
              type="text"
              value={ieeeInput}
              onChange={(e) => setIeeeInput(e.target.value)}
              className="mt-1 block w-44 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900"
            />
          </label>
        </div>

        {ieee && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 font-mono text-xs tabular-nums">
              <div className="md:col-span-2 rounded-xl border border-rose-200 bg-rose-50 p-3">
                <div className="text-rose-700 font-medium mb-1">Signe (1 bit)</div>
                <div className="text-base font-semibold text-slate-900">{ieee.signBit}</div>
              </div>
              <div className="md:col-span-4 rounded-xl border border-blue-200 bg-blue-50 p-3">
                <div className="text-blue-700 font-medium mb-1">
                  Exposant (8 bits{ieee.biasedExponent !== null ? ` · ${ieee.biasedExponent}` : ''})
                </div>
                <div className="text-base font-semibold tracking-wider text-slate-900">{ieee.exponentBits}</div>
              </div>
              <div className="md:col-span-6 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <div className="text-emerald-700 font-medium mb-1">Mantisse (23 bits)</div>
                <div className="text-sm font-semibold break-all text-slate-900">{ieee.mantissaBits}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 font-mono">
              <span>Forme normalisée : <strong className="text-slate-900">{ieee.scientificBinary}</strong></span>
              <span>Hex : <strong className="text-slate-900">{ieee.hex}</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const VennAndGraphLab: React.FC = () => {
  const [total, setTotal] = useState(120);
  const [d1, setD1] = useState(2);
  const [d2, setD2] = useState(5);
  const [d3, setD3] = useState(7);
  const [people, setPeople] = useState(10);

  const res = useMemo(() => computeDivisibilityInclusionExclusion(total, d1, d2, d3), [total, d1, d2, d3]);
  const handshakes = (people * (people - 1)) / 2;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          Inclusion-Exclusion (vérification SN GI 321 Q5)
        </h3>
        <p className="text-xs text-slate-500 mb-5">
          Par défaut : 120 élèves, multiples de 2 (Physique), 5 (Chimie), 7 (Maths). Résultat exact : 41.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
          <label className="text-xs font-medium text-slate-600">
            Total N
            <input type="number" min={10} max={1000} value={total} onChange={(e) => setTotal(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm" />
          </label>
          <label className="text-xs font-medium text-slate-600">
            Diviseur A
            <input type="number" min={1} max={50} value={d1} onChange={(e) => setD1(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm" />
          </label>
          <label className="text-xs font-medium text-slate-600">
            Diviseur B
            <input type="number" min={1} max={50} value={d2} onChange={(e) => setD2(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm" />
          </label>
          <label className="text-xs font-medium text-slate-600">
            Diviseur C
            <input type="number" min={1} max={50} value={d3} onChange={(e) => setD3(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm" />
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums text-sm">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-[11px] text-slate-500 font-sans">|A|, |B|, |C|</div>
            <div className="font-semibold mt-0.5">{res.countA}, {res.countB}, {res.countC}</div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-[11px] text-slate-500 font-sans">|A∩B|, |A∩C|, |B∩C|</div>
            <div className="font-semibold mt-0.5">{res.countAB}, {res.countAC}, {res.countBC}</div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
            <div className="text-[11px] text-slate-500 font-sans">|A ∪ B ∪ C|</div>
            <div className="font-semibold mt-0.5 text-blue-600">{res.union}</div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
            <div className="text-[11px] text-emerald-700 font-sans">Aucune des 3</div>
            <div className="font-bold mt-0.5 text-emerald-800">{res.none}</div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Graphe complet Kₙ (poignées de main)
            </h3>
            <p className="text-xs text-slate-500">
              Taille de Kₙ = n(n − 1) / 2
            </p>
          </div>
          <div className="flex items-center gap-4">
            <input type="range" min={2} max={30} value={people} onChange={(e) => setPeople(Number(e.target.value))} className="w-36 accent-blue-600" aria-label="Nombre de personnes n" />
            <span className="font-mono tabular-nums text-sm">
              n = <strong>{people}</strong> → <strong className="text-blue-600">{handshakes}</strong> arêtes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const GroupedStatsLab: React.FC = () => {
  const [preset, setPreset] = useState<'sn' | 'rat'>('rat');
  const classes =
    preset === 'sn'
      ? [
          { min: 100, max: 150, count: 1 },
          { min: 150, max: 170, count: 2 },
          { min: 170, max: 180, count: 3 },
          { min: 180, max: 200, count: 5 },
          { min: 200, max: 230, count: 6 },
        ]
      : [
          { min: 150, max: 155, count: 3 },
          { min: 155, max: 160, count: 5 },
          { min: 160, max: 165, count: 8 },
          { min: 165, max: 170, count: 10 },
          { min: 170, max: 175, count: 7 },
          { min: 175, max: 180, count: 5 },
          { min: 180, max: 185, count: 2 },
        ];

  const stats = useMemo(() => computeGroupedStats(classes), [preset]);
  const maxCount = Math.max(...stats.rows.map((r) => r.count), 1);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Vérificateur statistique des séries en classes
          </h3>
          <p className="text-xs text-slate-500">
            Recalcul certifié par interpolation continue et König-Huygens.
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
          <button
            type="button"
            onClick={() => setPreset('sn')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              preset === 'sn' ? 'bg-white text-blue-600 font-semibold shadow-xs' : 'text-slate-600'
            }`}
          >
            SN Salaires (N=17)
          </button>
          <button
            type="button"
            onClick={() => setPreset('rat')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              preset === 'rat' ? 'bg-white text-blue-600 font-semibold shadow-xs' : 'text-slate-600'
            }`}
          >
            RAT Tailles (N=40)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono tabular-nums">
        {[
          { label: 'Moyenne (x̄)', value: stats.mean.toFixed(2) },
          { label: 'Variance V(X)', value: stats.variance.toFixed(2) },
          { label: 'Écart-type (σ)', value: stats.stdDev.toFixed(2) },
          { label: 'Q₁ (25 %)', value: stats.q1.toFixed(2) },
          { label: 'Médiane (Me)', value: stats.median.toFixed(2) },
          { label: 'Q₃ (75 %)', value: stats.q3.toFixed(2) },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="text-[11px] font-sans text-slate-500">{item.label}</div>
            <div className="text-base font-semibold text-slate-900 mt-0.5">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="flex items-end gap-2 h-36 pt-4 px-2 border-b border-slate-200">
        {stats.rows.map((r) => (
          <div key={`${r.min}-${r.max}`} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
            <span className="text-[11px] font-mono tabular-nums text-slate-600">{r.count}</span>
            <div
              className="w-full max-w-[56px] rounded-t-md bg-blue-600 transition-transform"
              style={{ height: `${Math.max(8, (r.count / maxCount) * 85)}%` }}
            />
            <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">[{r.min};{r.max}[</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SubnetIPv4Lab: React.FC = () => {
  const [ip, setIp] = useState('128.96.34.139');
  const [prefix, setPrefix] = useState(25);
  const info = useMemo(() => analyzeIPv4Subnet(ip, prefix), [ip, prefix]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Calculateur de sous-réseau IPv4
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Préréglages examen :{' '}
            <button type="button" onClick={() => { setIp('128.96.34.15'); setPrefix(25); }} className="underline hover:text-blue-600 cursor-pointer">H1 (.34.15/25)</button>
            {' · '}
            <button type="button" onClick={() => { setIp('128.96.34.139'); setPrefix(25); }} className="underline hover:text-blue-600 cursor-pointer">H2 (.34.139/25)</button>
            {' · '}
            <button type="button" onClick={() => { setIp('198.198.12.37'); setPrefix(24); }} className="underline hover:text-blue-600 cursor-pointer">Q12 (/24)</button>
          </p>
        </div>
        <div className="flex items-end gap-2">
          <label className="text-xs font-medium text-slate-600">
            Adresse IP
            <input
              type="text"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              className="mt-1 block w-40 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm"
            />
          </label>
          <label className="text-xs font-medium text-slate-600">
            CIDR
            <input
              type="number"
              min={0}
              max={32}
              value={prefix}
              onChange={(e) => setPrefix(Number(e.target.value))}
              className="mt-1 block w-20 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm"
            />
          </label>
        </div>
      </div>

      {info.valid ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono tabular-nums text-sm">
          {[
            { label: 'Adresse réseau', value: info.network },
            { label: 'Masque décimal', value: info.mask },
            { label: 'Broadcast (diffusion)', value: info.broadcast },
            { label: 'Plage hôtes', value: `${info.firstHost} – ${info.lastHost}` },
            { label: 'Hôtes utilisables', value: info.usableHosts.toLocaleString('fr-FR') },
            { label: 'Classe & Portée', value: `Classe ${info.ipClass} · ${info.isPrivate ? 'Privée' : 'Publique'}` },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-sans text-slate-500">{item.label}</div>
              <div className="font-semibold mt-0.5 text-slate-900 break-all">{item.value}</div>
            </div>
          ))}
        </div>
      ) : (
        <p className="inline-flex items-center gap-2 text-sm text-rose-700">
          <AlertTriangle className="h-4 w-4" />
          Adresse IPv4 invalide (ex: 192.168.1.10 et masque entre 0 et 32).
        </p>
      )}
    </div>
  );
};

const OhadaBalanceLab: React.FC = () => {
  const [construction, setConstruction] = useState(8500000);
  const [materiels, setMateriels] = useState(1450000);
  const [marchandises, setMarchandises] = useState(2300000);
  const [clients, setClients] = useState(730000);
  const [caisse, setCaisse] = useState(165000);
  const [capital, setCapital] = useState(6800000);
  const [emprunt, setEmprunt] = useState(4200000);
  const [fournisseurs, setFournisseurs] = useState(500000);

  const summary = useMemo(
    () =>
      computeOhadaBalance(
        [construction, materiels, marchandises, clients, caisse],
        [capital],
        [emprunt, fournisseurs]
      ),
    [construction, materiels, marchandises, clients, caisse, capital, emprunt, fournisseurs]
  );

  const fmt = (n: number) => n.toLocaleString('fr-FR') + ' FCFA';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          Vérificateur de Bilan & Situation Nette OHADA (SN Ex3)
        </h3>
        <p className="text-xs text-slate-500">
          Modifiez un poste pour observer l’impact immédiat sur le Résultat et les 2 formules de la Situation Nette.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-1.5">
            Actif (Emplois)
          </h4>
          {[
            ['Constructions', construction, setConstruction],
            ['Matériels', materiels, setMateriels],
            ['Marchandises', marchandises, setMarchandises],
            ['Clients', clients, setClients],
            ['Caisse', caisse, setCaisse],
          ].map(([label, val, setter]) => (
            <label key={label as string} className="flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">{label as string}</span>
              <input
                type="number"
                value={val as number}
                onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
                className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right font-mono tabular-nums"
              />
            </label>
          ))}
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-1.5">
            Passif (Ressources)
          </h4>
          {[
            ['Capital social', capital, setCapital],
            ['Emprunts', emprunt, setEmprunt],
            ['Fournisseurs', fournisseurs, setFournisseurs],
          ].map(([label, val, setter]) => (
            <label key={label as string} className="flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-600">{label as string}</span>
              <input
                type="number"
                value={val as number}
                onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
                className="w-36 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-right font-mono tabular-nums"
              />
            </label>
          ))}
          <div className="pt-3 border-t border-slate-200 space-y-1.5 text-xs font-mono tabular-nums">
            <div className="flex justify-between">
              <span className="font-sans text-slate-500">Total Actif</span>
              <strong>{fmt(summary.totalActif)}</strong>
            </div>
            <div className="flex justify-between">
              <span className="font-sans text-slate-500">Résultat net</span>
              <strong className={summary.resultat >= 0 ? 'text-emerald-700' : 'text-rose-700'}>
                {summary.resultat >= 0 ? '+' : ''}{fmt(summary.resultat)}
              </strong>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="font-sans text-slate-500">Situation Nette (2 méthodes)</span>
              <strong className="inline-flex items-center gap-1.5 text-blue-600">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {fmt(summary.situationNetteActifNet)}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SimplexFarmerLab: React.FC = () => {
  const [profitX, setProfitX] = useState(4);
  const [profitY, setProfitY] = useState(5);
  const [limitA, setLimitA] = useState(8);
  const [limitB, setLimitB] = useState(7);
  const [limitP, setLimitP] = useState(3);

  const res = useMemo(
    () => solveFarmerLP(profitX, profitY, limitA, limitB, limitP),
    [profitX, profitY, limitA, limitB, limitP]
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5 shadow-xs">
      <div>
        <h3 className="text-lg font-bold text-slate-900">
          Optimisation linéaire interactive (SN Agriculteur)
        </h3>
        <p className="text-xs text-slate-500">
          Max Z = {profitX}x + {profitY}y sous 2x+y ≤ {limitA}, x+2y ≤ {limitB}, y ≤ {limitP}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
        {[
          { label: 'Rendement x', val: profitX, set: setProfitX, min: 1, max: 10 },
          { label: 'Rendement y', val: profitY, set: setProfitY, min: 1, max: 10 },
          { label: 'Fertilisant A', val: limitA, set: setLimitA, min: 2, max: 16 },
          { label: 'Fertilisant B', val: limitB, set: setLimitB, min: 2, max: 16 },
          { label: 'Anti-parasite', val: limitP, set: setLimitP, min: 1, max: 8 },
        ].map((ctrl) => (
          <label key={ctrl.label} className="block font-medium text-slate-600">
            {ctrl.label} : <span className="font-mono tabular-nums">{ctrl.val}</span>
            <input
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className="mt-2 w-full accent-blue-600"
            />
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums">
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
          <div className="text-xs font-sans text-blue-700">Optimum exact (x*, y*)</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            ({res.optimalX.toFixed(2)}, {res.optimalY.toFixed(2)})
          </div>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
          <div className="text-xs font-sans text-emerald-700">Valeur maximale Z*</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {res.optimalZ.toFixed(2)}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-xs font-sans text-slate-500">Contraintes saturées</div>
          <div className="text-xs font-sans font-medium text-slate-800 mt-2">
            {res.bindingConstraints.length > 0 ? res.bindingConstraints.join(' · ') : 'Aucune'}
          </div>
        </div>
      </div>
    </div>
  );
};
