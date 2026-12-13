/**
 * Hand-drawn architecture sketches on graph paper, for projects without a live site.
 * Lines use currentColor (ink) so they follow the light/dark theme; `.acc` uses the red pen.
 * A turbulence filter wobbles the strokes so they look drawn by hand.
 */

type Kind = "copilot" | "raft" | "prashikshan";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <filter id={`wob-${id}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
        <feDisplacementMap in="SourceGraphic" scale="2.6" />
      </filter>
      <marker id={`arr-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </marker>
    </defs>
  );
}

function Box({ x, y, w, h, label, sub, acc = false }: { x: number; y: number; w: number; h: number; label: string; sub?: string; acc?: boolean }) {
  return (
    <g className={acc ? "acc" : ""}>
      <rect x={x} y={y} width={w} height={h} rx={7} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 6} textAnchor="middle" className="sk-t">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" className="sk-s">
          {sub}
        </text>
      )}
    </g>
  );
}

function Copilot({ id }: { id: string }) {
  const agents = ["resume agent", "job market agent", "ATS agent", "learning agent", "interview agent"];
  return (
    <>
      <Box x={16} y={128} w={92} h={56} label="resume" sub="PDF / DOCX" />
      <path d="M110 156 C 125 156, 130 156, 146 156" markerEnd={`url(#arr-${id})`} />
      <rect x={150} y={16} width={214} height={288} rx={10} className="dash" />
      <text x={257} y={40} textAnchor="middle" className="sk-s">LangGraph · one streamed run</text>
      {agents.map((a, i) => (
        <Box key={a} x={170} y={52 + i * 49} w={174} h={38} label={a} acc={i === 2} />
      ))}
      <path d="M352 182 C 362 182, 366 168, 374 160" className="acc" />
      <text x={372} y={150} className="sk-s acc-t">Gemini, in parallel</text>
      <path d="M366 120 C 384 112, 392 104, 402 100" markerEnd={`url(#arr-${id})`} />
      <Box x={404} y={66} w={104} h={58} label="facts check" sub="drop unsupported" acc />
      <path d="M366 236 C 384 240, 392 246, 402 250" markerEnd={`url(#arr-${id})`} />
      {/* database cylinder */}
      <g>
        <path d="M410 226 C 410 216, 502 216, 502 226 L 502 276 C 502 286, 410 286, 410 276 Z" />
        <path d="M410 226 C 410 236, 502 236, 502 226" />
        <text x={456} y={262} textAnchor="middle" className="sk-t">MongoDB</text>
      </g>
      <text x={456} y={176} textAnchor="middle" className="sk-s">approval-gated</text>
      <text x={456} y={194} textAnchor="middle" className="sk-s">actions + memory</text>
    </>
  );
}

function Raft({ id }: { id: string }) {
  return (
    <>
      <text x={20} y={34} className="sk-s">write path</text>
      <Box x={20} y={46} w={88} h={40} label="put(k, v)" />
      <path d="M110 66 C 122 66, 126 66, 138 66" markerEnd={`url(#arr-${id})`} />
      {/* WAL as a log of lines */}
      <g>
        <rect x={142} y={44} width={72} height={46} rx={5} />
        <path d="M150 56 H 206 M150 66 H 200 M150 76 H 192" />
        <text x={178} y={108} textAnchor="middle" className="sk-s">WAL · CRC32C</text>
      </g>
      <path d="M178 112 C 178 124, 178 128, 178 138" markerEnd={`url(#arr-${id})`} />
      <Box x={128} y={142} w={100} h={42} label="memtable" acc />
      <text x={236} y={168} className="sk-s">skip list</text>
      <path d="M178 186 C 178 200, 178 204, 178 214" markerEnd={`url(#arr-${id})`} />
      <text x={186} y={206} className="sk-s acc-t">flush</text>
      {/* SSTables */}
      <rect x={128} y={232} width={100} height={42} rx={5} />
      <rect x={122} y={226} width={100} height={42} rx={5} className="paper" />
      <rect x={116} y={220} width={100} height={42} rx={5} className="paper" />
      <text x={166} y={246} textAnchor="middle" className="sk-t">SSTables</text>
      <Box x={14} y={226} w={86} h={36} label="manifest" />
      <path d="M101 244 C 106 244, 108 244, 112 244" markerEnd={`url(#arr-${id})`} />
      <text x={20} y={296} className="sk-s">crash recovery: WAL replay ✓</text>

      {/* divider */}
      <path d="M268 30 V 296" className="dash" />

      {/* Raft cluster */}
      <text x={296} y={34} className="sk-s">replication (planned)</text>
      <circle cx={400} cy={96} r={34} className="acc dash-c" />
      <text x={400} y={102} textAnchor="middle" className="sk-t acc-t">leader</text>
      <circle cx={320} cy={232} r={30} className="dash-c" />
      <text x={320} y={238} textAnchor="middle" className="sk-t">node 2</text>
      <circle cx={474} cy={232} r={30} className="dash-c" />
      <text x={474} y={238} textAnchor="middle" className="sk-t">node 3</text>
      <path d="M380 124 C 364 158, 348 180, 336 202" markerEnd={`url(#arr-${id})`} />
      <path d="M420 124 C 436 158, 452 180, 462 202" markerEnd={`url(#arr-${id})`} />
      <text x={400} y={176} textAnchor="middle" className="sk-s">AppendEntries</text>
      <path d="M352 236 C 390 252, 410 252, 442 236" className="dash" />
      <text x={397} y={270} textAnchor="middle" className="sk-s">elect on timeout</text>
    </>
  );
}

function Prashikshan({ id }: { id: string }) {
  return (
    <>
      <Box x={22} y={20} w={110} h={40} label="students" />
      <Box x={202} y={20} w={110} h={40} label="faculty" />
      <Box x={382} y={20} w={110} h={40} label="companies" />
      <path d="M77 62 C 100 88, 160 100, 220 116" markerEnd={`url(#arr-${id})`} />
      <path d="M257 62 C 257 84, 257 96, 257 112" markerEnd={`url(#arr-${id})`} />
      <path d="M437 62 C 414 88, 354 100, 294 116" markerEnd={`url(#arr-${id})`} />
      <Box x={150} y={118} w={214} h={56} label="REST API · auth" sub="Express.js + PostgreSQL" />
      <path d="M200 176 C 170 196, 140 206, 118 214" markerEnd={`url(#arr-${id})`} />
      <path d="M314 176 C 344 196, 374 206, 396 214" markerEnd={`url(#arr-${id})`} />
      <g className="acc">
        <rect x={20} y={216} width={210} height={84} rx={8} />
        <text x={125} y={240} textAnchor="middle" className="sk-t acc-t">Gemini modules (mine)</text>
        <text x={125} y={262} textAnchor="middle" className="sk-s">skill-gap analysis · roadmaps</text>
        <text x={125} y={282} textAnchor="middle" className="sk-s">recommendations · trends</text>
      </g>
      <Box x={300} y={216} w={196} h={84} label="dashboards" sub="tracking · reports" />
    </>
  );
}

const TITLES: Record<Kind, string> = {
  copilot: "Placement Copilot architecture sketch: a resume goes into one LangGraph run of five agents; their output is checked against computed facts and stored in MongoDB.",
  raft: "RaftKV sketch: writes go to a checksummed write-ahead log and a skip-list memtable, which flushes to SSTables published through a manifest; a planned three-node Raft cluster will replicate the log from a leader.",
  prashikshan: "Prashikshan sketch: students, faculty and companies use an Express and PostgreSQL API; Gemini modules provide skill-gap analysis, roadmaps and recommendations.",
};

export default function Sketch({ kind }: { kind: Kind }) {
  return (
    <div className="sketch">
      <svg viewBox="0 0 520 320" role="img" aria-label={TITLES[kind]}>
        <Defs id={kind} />
        <g filter={`url(#wob-${kind})`} className="sk">
          {kind === "copilot" && <Copilot id={kind} />}
          {kind === "raft" && <Raft id={kind} />}
          {kind === "prashikshan" && <Prashikshan id={kind} />}
        </g>
      </svg>
      <span className="sketch-label hand">fig. — how it works</span>
    </div>
  );
}
