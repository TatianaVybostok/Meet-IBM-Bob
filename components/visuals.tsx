'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import {
  agendaItems,
  bobCapabilities,
  bobCustomize,
  bobGreeting,
  eras,
  frontierStats,
  futureTiles,
  guessOptions,
  joinClosing,
  joinSteps,
  ladderTask,
  speedQuestion,
  newerStudies,
  shiftHeadline,
  shiftPoints,
  packages,
  quantumExplainer,
  researchLabs,
  roiStats,
  specLoop,
  specPrinciples,
  specPrompt,
  specSections,
  speakers,
  speakersOrg,
  stackReality,
  ibmFronts,
  timelineEvents,
  type Chapter,
  type Tile,
} from '@/lib/content';
import { asset } from '@/lib/asset';
import { WORLD_H, WORLD_LAT_TOP, WORLD_PATH, WORLD_W } from '@/lib/worldMap';
import { nav } from '@/lib/store';
import { Accordion, Segmented } from './ui';

const spring = { type: 'spring' as const, stiffness: 260, damping: 26 };

/* ───────────── shared building blocks ───────────── */

function DetailPanel({ tile }: { tile: Tile }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={tile.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        className="glass rounded-2xl border p-5"
        style={{ borderColor: `${tile.color}55`, background: `${tile.color}10` }}
      >
        <p className="mono text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color: tile.color }}>
          {tile.title}
        </p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-100">{tile.detail}</p>
        {tile.groups && (
          <div className={`mt-3 grid gap-3 ${tile.groups.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {tile.groups.map((g) => (
              <div key={g.title} className="rounded-xl bg-white/5 p-3">
                <p className="mono text-[0.68rem] font-semibold uppercase tracking-wider" style={{ color: tile.color }}>
                  {g.title}
                </p>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm text-slate-200">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: tile.color }} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {tile.points && (
          <ul className="mt-3 grid gap-1.5 text-sm text-slate-200 sm:grid-cols-2">
            {tile.points.map((p) => (
              <li key={p} className="flex gap-2 rounded-lg bg-white/5 px-3 py-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: tile.color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}
        {tile.chat && (
          <div className="mt-3 flex flex-col gap-2" aria-label="Illustrative example conversation">
            {tile.chat.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
                  m.role === 'you' ? 'self-start bg-white/10 text-slate-100' : 'self-end text-[#060b18]'
                }`}
                style={m.role === 'bob' ? { background: tile.color } : undefined}
              >
                <span className="mono mb-0.5 block text-[0.6rem] font-semibold uppercase tracking-wider opacity-70">
                  {m.role === 'you' ? 'You' : 'Bob'}
                </span>
                {m.text}
              </div>
            ))}
          </div>
        )}
        {tile.badge && (
          <p className="mono mt-3 inline-block rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[0.68rem] text-slate-200">
            {tile.badge}
          </p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/** Clickable tiles + a single detail panel. */
function TileExplorer({
  tiles,
  cols = 'sm:grid-cols-2',
  renderExtra,
  replaceDetailFor = [],
}: {
  tiles: Tile[];
  cols?: string;
  /** Optional extra content rendered under the detail panel for the active tile. */
  renderExtra?: (tile: Tile) => ReactNode;
  /** Tile ids whose extra content replaces the standard detail panel. */
  replaceDetailFor?: string[];
}) {
  const [activeId, setActiveId] = useState(tiles[0].id);
  const active = tiles.find((t) => t.id === activeId) ?? tiles[0];
  return (
    <div className="flex flex-col gap-3">
      <div className={`grid grid-cols-1 gap-2.5 ${cols}`} role="group" aria-label="Choose an item">
        {tiles.map((t) => {
          const on = t.id === active.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActiveId(t.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={spring}
              className="glass cursor-pointer rounded-xl border p-3.5 text-left"
              style={{
                borderColor: on ? t.color : 'rgba(255,255,255,0.1)',
                background: on ? `${t.color}1c` : 'rgba(11,20,38,0.55)',
                boxShadow: on ? `0 0 18px ${t.color}30` : 'none',
              }}
            >
              <span className="block text-[0.92rem] font-semibold leading-snug text-white">{t.title}</span>
              <span className="mt-0.5 block text-xs text-muted">{t.short}</span>
            </motion.button>
          );
        })}
      </div>
      {!replaceDetailFor.includes(active.id) && <DetailPanel tile={active} />}
      {renderExtra?.(active)}
    </div>
  );
}

function StatCard({ value, label, note, color }: { value: string; label: string; note: string; color: string }) {
  return (
    <div
      className="glass rounded-2xl border p-4"
      style={{ borderColor: `${color}44`, background: `${color}0f` }}
    >
      <p className="mono text-2xl font-semibold sm:text-3xl" style={{ color }}>
        {value}
      </p>
      <p className="mt-1.5 text-sm font-medium leading-snug text-white">{label}</p>
      <p className="mt-1 text-xs leading-snug text-muted">{note}</p>
    </div>
  );
}

function Bar({ label, value, max, color, suffix = '' }: { label: string; value: number; max: number; color: string; suffix?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
        <span className="text-slate-200">{label}</span>
        <span className="mono font-semibold" style={{ color }}>
          {value.toLocaleString('en-US')}
          {suffix}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${Math.max(1.5, (value / max) * 100)}%` }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

/* ───────────── 03 IBM history ───────────── */
function TimelineVisual({ accent }: { accent: string }) {
  const [tab, setTab] = useState<'milestones' | 'fronts'>('milestones');
  return (
    <div className="flex flex-col items-center gap-4">
      <Segmented
        options={[
          { id: 'milestones', label: 'Milestones' },
          { id: 'fronts', label: 'IBM today' },
        ]}
        value={tab}
        onChange={setTab}
        accent={accent}
      />
      <div className="w-full">
        {tab === 'milestones' ? <MilestoneExplorer accent={accent} /> : (
          <TileExplorer
            tiles={ibmFronts}
            cols="sm:grid-cols-4"
            replaceDetailFor={['research', 'quantum']}
            renderExtra={(tile) =>
              tile.id === 'research' ? (
                <ResearchMap color={tile.color} lead={tile.detail} />
              ) : tile.id === 'quantum' ? (
                <QuantumExplainer lead={tile.detail} />
              ) : null
            }
          />
        )}
      </div>
    </div>
  );
}

/** World map of IBM Research labs with a detail card for the selected lab. */
function ResearchMap({ color, lead }: { color: string; lead: string }) {
  const [id, setId] = useState('zurich');
  const lab = researchLabs.find((l) => l.id === id) ?? researchLabs[0];
  const px = (lon: number) => ((lon + 180) / 360) * WORLD_W;
  const py = (lat: number) => ((WORLD_LAT_TOP - lat) / 360) * WORLD_W;
  return (
    <div className="flex flex-col gap-3">
    <p className="px-1 text-sm leading-snug text-slate-200">{lead}</p>
    <div className="grid items-start gap-3 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="glass rounded-2xl border border-white/10 p-3">
        <svg viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} className="h-auto w-full" role="img" aria-label="Map of IBM Research labs">
          <path d={WORLD_PATH} fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)" strokeWidth={0.6} />
          {researchLabs.map((l) => {
            const on = l.id === lab.id;
            const x = px(l.lon);
            const y = py(l.lat);
            return (
              <g
                key={l.id}
                role="button"
                tabIndex={0}
                aria-label={l.name}
                aria-pressed={on}
                onClick={() => setId(l.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setId(l.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <circle cx={x} cy={y} r={16} fill="transparent" />
                <motion.circle
                  cx={x}
                  cy={y}
                  animate={{ r: on ? 8 : 5 }}
                  transition={spring}
                  fill={on ? color : '#ffffff'}
                  stroke={color}
                  strokeWidth={on ? 3 : 2}
                />
              </g>
            );
          })}
          <text
            x={px(lab.lon)}
            y={py(lab.lat) - 14}
            textAnchor={px(lab.lon) > WORLD_W * 0.85 ? 'end' : px(lab.lon) < WORLD_W * 0.08 ? 'start' : 'middle'}
            className="mono"
            fontSize={16}
            fontWeight={600}
            fill="#ffffff"
            stroke="#060b18"
            strokeWidth={4}
            paintOrder="stroke"
          >
            {lab.label}
          </text>
        </svg>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Labs">
          {researchLabs.map((l) => {
            const on = l.id === lab.id;
            return (
              <button
                key={l.id}
                type="button"
                aria-pressed={on}
                onClick={() => setId(l.id)}
                className="cursor-pointer rounded-full border px-2.5 py-1 text-[0.72rem] font-medium"
                style={{
                  borderColor: on ? color : 'rgba(255,255,255,0.12)',
                  background: on ? `${color}26` : 'rgba(255,255,255,0.04)',
                }}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={lab.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="glass rounded-2xl border p-5"
          style={{ borderColor: `${color}55`, background: `${color}10` }}
        >
          <p className="mono text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color }}>
            {lab.name}
          </p>
          <p className="mt-0.5 text-xs text-muted">{lab.place}</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-100">{lab.focus}</p>
          <p className="mono mt-3 text-[0.65rem] uppercase tracking-wider text-muted">Works on</p>
          <ul className="mt-1.5 flex flex-col gap-1.5 text-sm text-slate-200">
            {lab.points.map((p) => (
              <li key={p} className="flex gap-2 rounded-lg bg-white/5 px-3 py-1.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
    </div>
  );
}

/** Short explanation of the quantum front. */
function QuantumExplainer({ lead }: { lead: string }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="px-1 text-sm leading-snug text-slate-200">{lead}</p>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {quantumExplainer.blocks.map((b) => (
          <div key={b.id} className="glass rounded-2xl border p-4" style={{ borderColor: `${b.color}55`, background: `${b.color}12` }}>
            <p className="mono text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color: b.color }}>
              {b.title}
            </p>
            <p className="mt-2 text-[0.95rem] leading-snug text-slate-100">{b.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MilestoneExplorer({ accent }: { accent: string }) {
  const [id, setId] = useState(timelineEvents[0].id);
  const ev = timelineEvents.find((e) => e.id === id) ?? timelineEvents[0];
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4" role="group" aria-label="Choose a year">
        {timelineEvents.map((e) => {
          const on = e.id === id;
          const planColor = '#f4a261';
          return (
            <motion.button
              key={e.id}
              type="button"
              aria-pressed={on}
              onClick={() => setId(e.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={spring}
              className="glass cursor-pointer rounded-xl border px-3 py-3 text-left"
              style={{
                borderColor: on ? accent : 'rgba(255,255,255,0.1)',
                background: on ? `${accent}22` : 'rgba(11,20,38,0.55)',
                boxShadow: on ? `0 0 18px ${accent}33` : 'none',
              }}
            >
              <span className="mono block text-xl font-semibold" style={{ color: on ? accent : '#e2e8f0' }}>
                {e.year}
              </span>
              <span className="mt-0.5 block text-[0.78rem] font-semibold leading-snug text-slate-100">{e.short}</span>
              <span className="mt-1 block text-[0.72rem] leading-snug text-muted">{e.hint}</span>
              {e.roadmap && (
                <span
                  className="mono mt-1.5 inline-block rounded px-1.5 py-0.5 text-[0.58rem] font-semibold uppercase tracking-wider"
                  style={{ color: planColor, background: `${planColor}18`, border: `1px solid ${planColor}55` }}
                >
                  Roadmap
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={ev.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="glass grid gap-4 rounded-2xl border p-5 md:grid-cols-[auto_1fr]"
          style={{ borderColor: `${accent}55`, background: `${accent}10` }}
        >
          <p className="mono text-5xl font-semibold leading-none md:text-6xl" style={{ color: accent }}>
            {ev.year}
          </p>
          <div>
            <p className="text-lg font-semibold text-white">
              {ev.title}
              {ev.roadmap && (
                <span className="mono ml-2 align-middle rounded border border-[#f4a261]/50 bg-[#f4a261]/10 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-[#f4a261]">
                  Roadmap, not a fact
                </span>
              )}
            </p>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate-100">{ev.plain}</p>
            <p className="mt-2 rounded-lg bg-white/5 px-3 py-2 text-sm leading-snug text-slate-200">
              <span className="mono mr-2 text-[0.65rem] uppercase tracking-wider" style={{ color: accent }}>
                Worth knowing
              </span>
              {ev.fun}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ───────────── 01 Intro ───────────── */
function IntroVisual() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {speakers.map((sp) => (
          <motion.div
            key={sp.id}
            whileHover={{ y: -3 }}
            transition={spring}
            className="glass flex items-center gap-4 rounded-2xl border p-4"
            style={{ borderColor: `${sp.color}55`, background: `${sp.color}12` }}
          >
            <img
              src={sp.photo}
              alt={`Photo of ${sp.name}`}
              className="h-16 w-16 shrink-0 rounded-full border-2 object-cover"
              style={{ borderColor: sp.color, objectPosition: sp.focus }}
            />
            <span>
              <span className="block text-base font-semibold text-white">{sp.name}</span>
              <span className="block text-sm text-slate-200">{sp.role}</span>
            </span>
          </motion.div>
        ))}
      </div>
      <p className="mono text-center text-[0.7rem] uppercase tracking-wider text-muted">{speakersOrg}</p>
      <div className="glass flex items-center gap-4 rounded-2xl border border-white/10 p-4">
        <img src={asset('/bob.png')} alt="Bob, the IBM Bob mascot: a friendly robot wearing a blue hard hat" className="h-20 w-auto shrink-0" />
        <p className="rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm leading-relaxed text-slate-100">
          <span className="mono mb-0.5 block text-[0.6rem] font-semibold uppercase tracking-wider text-blue">Bob says</span>
          {bobGreeting}
        </p>
      </div>
    </div>
  );
}

/* ───────────── 02 Agenda ───────────── */
function AgendaVisual() {
  const [id, setId] = useState(agendaItems[0].id);
  const item = agendaItems.find((a) => a.id === id) ?? agendaItems[0];
  return (
    <div className="flex flex-col gap-3">
      <ol className="grid gap-2.5 sm:grid-cols-2" aria-label="Agenda stops">
        {agendaItems.map((a, i) => {
          const on = a.id === item.id;
          return (
            <li key={a.id}>
              <motion.button
                type="button"
                aria-pressed={on}
                onClick={() => setId(a.id)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                className="glass flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left"
                style={{
                  borderColor: on ? a.color : 'rgba(255,255,255,0.1)',
                  background: on ? `${a.color}1c` : 'rgba(11,20,38,0.55)',
                  boxShadow: on ? `0 0 18px ${a.color}30` : 'none',
                }}
              >
                <span className="mono text-lg font-semibold" style={{ color: a.color }}>
                  {i + 1}
                </span>
                <span className="text-[0.92rem] font-semibold leading-snug text-white">{a.title}</span>
              </motion.button>
            </li>
          );
        })}
      </ol>
      <AnimatePresence mode="wait">
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="glass rounded-2xl border p-5"
          style={{ borderColor: `${item.color}55`, background: `${item.color}10` }}
        >
          <p className="mono text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color: item.color }}>
            {item.question}
          </p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-100">{item.detail}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="mono rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[0.68rem] text-slate-200">
              {item.where}
            </span>
            <button
              type="button"
              onClick={() => nav.scrollTo(`#${item.target}`)}
              className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold text-[#060b18]"
              style={{ background: item.color }}
            >
              Jump there
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ───────────── 03 Autocomplete → Agent ───────────── */
function LadderVisual() {
  const [id, setId] = useState(eras[0].id);
  const era = eras.find((e) => e.id === id) ?? eras[0];
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
        <p className="mono text-[0.62rem] uppercase tracking-wider text-muted">The task, in every era</p>
        <p className="mt-1 text-[1.15rem] font-semibold leading-snug text-white">{ladderTask}</p>
      </div>
      <Segmented
        options={eras.map((e) => ({ id: e.id, label: e.label }))}
        value={id}
        onChange={setId}
        accent={era.color}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={era.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="glass flex flex-col gap-4 rounded-2xl border p-5"
          style={{ borderColor: `${era.color}55`, background: `${era.color}10` }}
        >
          <div>
            <p className="text-[1.02rem] font-semibold leading-snug text-white">{era.metaphor}</p>
            <p className="text-sm text-muted">{era.how}</p>
          </div>
          <ol className="flex flex-col gap-1.5 text-sm text-slate-100">
            {era.steps.map((s, i) => (
              <li key={s.text} className="flex items-start gap-3 rounded-lg bg-white/5 px-3 py-2">
                <span className="mono w-4 shrink-0 font-semibold text-muted">{i + 1}</span>
                <span
                  className="mono w-[4.5rem] shrink-0 rounded px-1.5 py-0.5 text-center text-[0.62rem] font-semibold uppercase tracking-wider"
                  style={
                    s.who === 'you'
                      ? { background: '#64748b44', color: '#e2e8f0' }
                      : { background: `${era.color}33`, color: era.color }
                  }
                >
                  {s.who === 'you' ? 'You' : 'Machine'}
                </span>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
          <div>
            <p className="mono mb-1.5 text-[0.68rem] uppercase tracking-wider text-muted">
              Share of the work carried by the machine (illustrative)
            </p>
            <Bar label="Machine" value={era.share} max={100} color={era.color} suffix="%" />
            <div className="mt-2">
              <Bar label="You" value={100 - era.share} max={100} color="#64748b" suffix="%" />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ───────────── 04 Reality check ───────────── */
function NumbersVisual({ accent }: { accent: string }) {
  const [tab, setTab] = useState<'metr' | 'new' | 'shift'>('metr');
  const [guess, setGuess] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <Segmented
        options={[
          { id: 'metr', label: 'Is AI making us work faster?' },
          { id: 'new', label: '2026: newer studies' },
          { id: 'shift', label: 'What changes for you' },
        ]}
        value={tab}
        onChange={setTab}
        accent={accent}
      />
      {tab === 'metr' ? (
        <div className="glass flex flex-col gap-4 rounded-2xl border border-white/10 p-5">
          <p className="text-[0.98rem] font-semibold text-white">{speedQuestion.prompt}</p>
          <div className="grid gap-2.5 sm:grid-cols-3" role="group" aria-label="Your guess">
            {guessOptions.map((o) => {
              const on = guess === o.id;
              return (
                <motion.button
                  key={o.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setGuess(o.id);
                    setRevealed(false);
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={spring}
                  className="cursor-pointer rounded-xl border px-3 py-3 text-sm font-semibold"
                  style={{
                    borderColor: on ? accent : 'rgba(255,255,255,0.12)',
                    background: on ? `${accent}26` : 'rgba(255,255,255,0.04)',
                  }}
                >
                  {o.label}
                </motion.button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={!guess}
            onClick={() => setRevealed(true)}
            className="w-fit cursor-pointer rounded-full px-5 py-2 text-sm font-semibold text-[#060b18] disabled:cursor-not-allowed disabled:opacity-40"
            style={{ background: accent }}
          >
            Reveal the answers
          </button>
          {revealed && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {speedQuestion.answers.map((it) => (
                  <div
                    key={it.id}
                    className="rounded-xl border p-3"
                    style={{ borderColor: `${it.color}55`, background: `${it.color}0f` }}
                  >
                    <p className="mono text-[0.62rem] font-semibold uppercase tracking-wider" style={{ color: it.color }}>
                      {it.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{it.name}</p>
                    <p className="text-lg font-bold leading-tight" style={{ color: it.color }}>
                      {it.result}
                    </p>
                    <p className="text-[0.78rem] text-slate-300">{it.sub}</p>
                    <dl className="mt-1.5 flex flex-col gap-1 text-[0.78rem] leading-snug text-slate-200">
                      {it.rows.map(([k, val]) => (
                        <div key={k}>
                          <dt className="mono inline text-[0.6rem] uppercase tracking-wider text-muted">{k}: </dt>
                          <dd className="inline">{val}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-white/5 px-3 py-2.5">
                <p className="text-sm font-semibold text-white">{speedQuestion.resolutionTitle}</p>
                <p className="mt-0.5 text-sm leading-snug text-slate-100">{speedQuestion.resolution}</p>
              </div>
              <p className="text-[0.7rem] leading-snug text-muted">Sources: {speedQuestion.source}</p>
            </motion.div>
          )}
        </div>
      ) : tab === 'new' ? (
        <div className="glass flex flex-col gap-4 rounded-2xl border border-white/10 p-5">
          <div>
            <p className="text-lg font-semibold leading-snug text-white">{newerStudies.title}</p>
            <p className="text-sm text-muted">{newerStudies.sub}</p>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {newerStudies.studies.map((it) => (
              <div key={it.id} className="rounded-xl border p-3" style={{ borderColor: `${it.color}55`, background: `${it.color}0f` }}>
                <p className="text-sm font-semibold text-white">{it.name}</p>
                <p className="text-lg font-bold leading-tight" style={{ color: it.color }}>
                  {it.result}
                </p>
                <p className="text-[0.78rem] text-slate-300">{it.sub}</p>
                <dl className="mt-1.5 flex flex-col gap-1 text-[0.78rem] leading-snug text-slate-200">
                  {it.rows.map(([k, val]) => (
                    <div key={k}>
                      <dt className="mono inline text-[0.6rem] uppercase tracking-wider text-muted">{k}: </dt>
                      <dd className="inline">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/5 px-3 py-2.5">
            <p className="text-sm leading-snug text-slate-100">{newerStudies.takeaway}</p>
          </div>
          <p className="text-[0.7rem] leading-snug text-muted">Sources: {newerStudies.source}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-lg font-semibold leading-snug text-white">{shiftHeadline.title}</p>
            <p className="text-sm text-muted">{shiftHeadline.sub}</p>
          </div>
          {shiftPoints.map((p) => (
            <div
              key={p.id}
              className="glass rounded-xl border p-3.5"
              style={{ borderColor: `${p.color}55`, background: `${p.color}0f` }}
            >
              <p className="mono text-[0.68rem] font-semibold uppercase tracking-wider" style={{ color: p.color }}>
                {p.title}
              </p>
              <p className="mt-1 text-sm leading-snug text-slate-100">{p.text}</p>
              <p className="mt-1.5 text-[0.78rem] leading-snug text-slate-300">{p.evidence}</p>
              <p className="text-[0.68rem] leading-snug text-muted">{p.source}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ───────────── 05 Meet Bob ───────────── */
function BobVisual({ accent }: { accent: string }) {
  const [tab, setTab] = useState<'does' | 'yours'>('does');
  return (
    <div className="flex flex-col gap-4">
      <Segmented
        options={[
          { id: 'does', label: 'What Bob does' },
          { id: 'yours', label: 'Make Bob yours' },
        ]}
        value={tab}
        onChange={setTab}
        accent={accent}
      />
      {tab === 'does' ? (
        <TileExplorer key="does" tiles={bobCapabilities} cols="sm:grid-cols-2 xl:grid-cols-3" />
      ) : (
        <TileExplorer key="yours" tiles={bobCustomize} cols="sm:grid-cols-2 xl:grid-cols-3" />
      )}
    </div>
  );
}

/* ───────────── 06 Spec-driven ───────────── */
function SpecVisual({ accent }: { accent: string }) {
  const [tab, setTab] = useState<'spec' | 'loop'>('spec');
  return (
    <div className="flex flex-col gap-4">
      <Segmented
        options={[
          { id: 'spec', label: 'Vague vs clear' },
          { id: 'loop', label: 'The 4-step loop' },
        ]}
        value={tab}
        onChange={setTab}
        accent={accent}
      />
      {tab === 'spec' ? (
        <div className="flex flex-col gap-3">
          <div className="glass rounded-2xl border border-rose/40 bg-rose/10 p-4">
            <p className="mono text-[0.68rem] uppercase tracking-wider text-rose">Without a spec</p>
            <p className="mt-1 text-lg font-semibold text-white">“{specPrompt.vague}”</p>
            <p className="mt-1 text-sm text-slate-200">{specPrompt.vagueResult}</p>
          </div>
          <p className="mono text-[0.68rem] uppercase tracking-wider text-muted">
            With a spec: open each part of this booking-app example
          </p>
          <Accordion
            accent={accent}
            defaultOpen="purpose"
            items={specSections.map((s) => ({
              id: s.id,
              title: s.title,
              short: s.short,
              detail: (
                <ul className="flex flex-col gap-1.5">
                  {s.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              ),
            }))}
          />
          <p className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-100">
            A clear spec is something people can review before any code is written.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <TileExplorer tiles={specLoop} cols="sm:grid-cols-2" />
          <ul className="grid gap-2 text-sm text-slate-100 sm:grid-cols-2">
            {specPrinciples.map((p) => (
              <li key={p} className="rounded-lg bg-white/5 px-3 py-2">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ───────────── 07 Stack ───────────── */
function StackVisual() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {frontierStats.map((s) => (
          <StatCard key={s.id} value={s.value} label={s.label} note={s.note} color={s.color} />
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {stackReality.comparisons.map((c) => {
          const max = Math.max(...c.items.map((i) => i.count));
          return (
            <div key={c.id} className="glass flex flex-col gap-3 rounded-2xl border p-5" style={{ borderColor: `${c.color}44` }}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="mono text-[0.68rem] uppercase tracking-wider text-muted">{c.title}</p>
                <p className="mono text-lg font-semibold" style={{ color: c.color }}>
                  {c.headline}
                </p>
              </div>
              {c.items.map((i) => (
                <Bar key={i.label} label={`≈ ${i.count.toLocaleString('en-US')} ${i.label}`} value={i.count} max={max} color={c.color} />
              ))}
            </div>
          );
        })}
      </div>
      <p className="text-xs leading-relaxed text-muted">
        {stackReality.alsoRequired} {stackReality.caveat}
      </p>
    </div>
  );
}

/* ───────────── 08 Reality + packages ───────────── */
function PackagesVisual({ accent }: { accent: string }) {
  const [tab, setTab] = useState<'reality' | 'packages'>('reality');
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-center">
        <Segmented
          options={[
            { id: 'reality', label: 'The reality' },
            { id: 'packages', label: 'Premium packages' },
          ]}
          value={tab}
          onChange={setTab}
          accent={accent}
        />
      </div>
      {tab === 'reality' ? (
        <div className="flex flex-col gap-3">
          <p className="text-center text-sm text-slate-300">
            AI is everywhere, value is not. Expectations are sky high, but most AI never makes it into production.
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {roiStats.map((s) => (
              <StatCard key={s.id} value={s.value} label={s.label} note={s.note} color={s.color} />
            ))}
          </div>
        </div>
      ) : (
        <TileExplorer tiles={packages} cols="sm:grid-cols-2 lg:grid-cols-4" />
      )}
    </div>
  );
}

/* ───────────── 09 Future ───────────── */
function FutureVisual() {
  const [activeId, setActiveId] = useState(futureTiles[0].id);
  const active = futureTiles.find((t) => t.id === activeId) ?? futureTiles[0];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-2.5 sm:grid-cols-3" role="group" aria-label="Choose a shift">
        {futureTiles.map((t) => {
          const on = t.id === active.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActiveId(t.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={spring}
              className="glass cursor-pointer rounded-xl border p-3.5 text-left"
              style={{
                borderColor: on ? t.color : 'rgba(255,255,255,0.1)',
                background: on ? `${t.color}1c` : 'rgba(11,20,38,0.55)',
                boxShadow: on ? `0 0 18px ${t.color}30` : 'none',
              }}
            >
              <span className="block text-[0.92rem] font-semibold leading-snug text-white">{t.title}</span>
              <span className="mt-0.5 block text-xs text-muted">{t.short}</span>
            </motion.button>
          );
        })}
      </div>
      <DetailPanel tile={active} />
    </div>
  );
}

/* ───────────── 11 Join ───────────── */
function JoinVisual() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const count = joinSteps.filter((s) => done[s.id]).length;
  return (
    <div className="flex flex-col gap-3">
      <ul className="flex flex-col gap-3">
        {joinSteps.map((s, i) => {
          const on = !!done[s.id];
          return (
            <li key={s.id}>
              <motion.button
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => setDone((d) => ({ ...d, [s.id]: !d[s.id] }))}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                transition={spring}
                className="glass flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left"
                style={{
                  borderColor: on ? s.color : 'rgba(255,255,255,0.1)',
                  background: on ? `${s.color}1c` : 'rgba(11,20,38,0.55)',
                }}
              >
                <span
                  className="mono grid h-9 w-9 shrink-0 place-items-center rounded-full border text-sm font-semibold"
                  style={{
                    borderColor: s.color,
                    background: on ? s.color : 'transparent',
                    color: on ? '#060b18' : s.color,
                  }}
                >
                  {on ? '✓' : i + 1}
                </span>
                <span>
                  <span className="block text-base font-semibold text-white">{s.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-slate-200">{s.detail}</span>
                </span>
              </motion.button>
              {s.link && (
                <a
                  href={s.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mono ml-[3.25rem] mt-1.5 inline-block text-xs underline"
                  style={{ color: s.color }}
                >
                  {s.link.label} ↗
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <div className="glass rounded-2xl border border-white/10 p-5 text-center" aria-live="polite">
        <p className="mono text-[0.68rem] uppercase tracking-wider text-muted">
          {count === 0 ? 'Nothing ticked yet' : `${count} of ${joinSteps.length} ticked`}
        </p>
        <p className="mt-1 text-lg font-semibold text-white">{joinClosing.headline}</p>
        <p className="text-sm text-slate-200">{joinClosing.line}</p>
      </div>
    </div>
  );
}

/* ───────────── switch ───────────── */
export function ChapterVisual({ chapter }: { chapter: Chapter }) {
  const visual = (() => {
    switch (chapter.kind) {
      case 'timeline':
        return <TimelineVisual accent={chapter.accent} />;
      case 'intro':
        return <IntroVisual />;
      case 'agenda':
        return <AgendaVisual />;
      case 'ladder':
        return <LadderVisual />;
      case 'numbers':
        return <NumbersVisual accent={chapter.accent} />;
      case 'bob':
        return <BobVisual accent={chapter.accent} />;
      case 'spec':
        return <SpecVisual accent={chapter.accent} />;
      case 'stack':
        return <StackVisual />;
      case 'packages':
        return <PackagesVisual accent={chapter.accent} />;
      case 'future':
        return <FutureVisual />;
      case 'join':
        return <JoinVisual />;
    }
  })();
  return <div className="flex flex-col gap-3">{visual}</div>;
}
