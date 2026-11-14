/**
 * A process schematic in the style of a P&ID, drawn from the real pipeline
 * behind the Entrek platform: documents are read, validated and stored, then
 * three kinds of AI tooling answer from that store through one portal.
 *
 * Two drawings of the same flow: horizontal from the lg breakpoint,
 * vertical below it, so the lettering never shrinks below a readable size.
 */

const TEXT = { fill: 'var(--ink)' } as const;
const SUB = { fill: 'var(--graphite)' } as const;

function delay(s: number) {
  return { animationDelay: `${s}s` };
}

function Bubble({ cx, cy, tag, d }: { cx: number; cy: number; tag: string; d: number }) {
  // Instrument bubble: a circle on the line with its tag, as on a P&ID.
  return (
    <g className="schematic-node" style={delay(d)}>
      <circle cx={cx} cy={cy} r={19} fill="var(--panel)" stroke="var(--ink)" strokeWidth={1.25} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fontFamily="var(--font-geist-mono)" style={TEXT}>
        {tag}
      </text>
    </g>
  );
}

function Box({
  x,
  y,
  w,
  h,
  title,
  lines,
  d,
  size = 15,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines: string[];
  d: number;
  size?: number;
}) {
  const top = y + h / 2 - ((lines.length) * 17) / 2 + 2;
  return (
    <g className="schematic-node" style={delay(d)}>
      <rect x={x} y={y} width={w} height={h} fill="var(--panel)" stroke="var(--ink)" strokeWidth={1.25} />
      <text x={x + w / 2} y={top} textAnchor="middle" fontSize={size} fontWeight={600} style={TEXT}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + w / 2} y={top + 18 + i * 16} textAnchor="middle" fontSize={12.5} style={SUB}>
          {l}
        </text>
      ))}
    </g>
  );
}

function Flow({ d, path }: { d: number; path: string }) {
  return (
    <path
      d={path}
      pathLength={1}
      className="schematic-flow"
      style={delay(d)}
      fill="none"
      stroke="var(--ink)"
      strokeWidth={1.25}
      markerEnd="url(#arrow)"
    />
  );
}

function Bus({ d, path }: { d: number; path: string }) {
  return (
    <path d={path} pathLength={1} className="schematic-flow" style={delay(d)} fill="none" stroke="var(--ink)" strokeWidth={1.25} />
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="var(--ink)" />
      </marker>
    </defs>
  );
}

function Cylinder({ cx, top, w, h, d }: { cx: number; top: number; w: number; h: number; d: number }) {
  const rx = w / 2;
  const ry = 11;
  const x = cx - rx;
  return (
    <g className="schematic-node" style={delay(d)}>
      <path
        d={`M${x},${top} L${x},${top + h} A${rx},${ry} 0 0 0 ${x + w},${top + h} L${x + w},${top}`}
        fill="var(--panel)"
        stroke="var(--ink)"
        strokeWidth={1.25}
      />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="var(--panel)" stroke="var(--ink)" strokeWidth={1.25} />
      <text x={cx} y={top + h / 2 + 6} textAnchor="middle" fontSize={15} fontWeight={600} style={TEXT}>
        PostgreSQL
      </text>
      <text x={cx} y={top + h / 2 + 24} textAnchor="middle" fontSize={12.5} style={SUB}>
        records + vectors
      </text>
    </g>
  );
}

function Stack({ x, y, w, h, d, lines }: { x: number; y: number; w: number; h: number; d: number; lines: string[] }) {
  return (
    <g className="schematic-node" style={delay(d)}>
      <rect x={x + 12} y={y - 12} width={w} height={h} fill="var(--sheet)" stroke="var(--line)" strokeWidth={1} />
      <rect x={x + 6} y={y - 6} width={w} height={h} fill="var(--sheet)" stroke="var(--line)" strokeWidth={1} />
      <rect x={x} y={y} width={w} height={h} fill="var(--panel)" stroke="var(--ink)" strokeWidth={1.25} />
      <text x={x + 14} y={y + 27} fontSize={15} fontWeight={600} style={TEXT}>
        Project documents
      </text>
      {lines.map((l, i) => (
        <text key={l} x={x + 14} y={y + 52 + i * 19} fontSize={12.5} style={SUB}>
          {l}
        </text>
      ))}
    </g>
  );
}

const SOURCE_LINES = ['Scanned PDFs and forms', 'CAD and DXF drawings', 'Excel, PPTX, vendor bids'];

function Horizontal() {
  return (
    <svg viewBox="0 0 1000 284" className="hidden h-auto w-full lg:block" aria-hidden="true">
      <Defs />
      <Stack x={8} y={88} w={176} h={124} d={0} lines={SOURCE_LINES} />
      <Flow d={0.25} path="M196,150 L268,150" />
      <Bubble cx={230} cy={150} tag="OCR" d={0.45} />
      <Box x={270} y={106} w={150} h={88} title="Extraction" lines={['Vision LLM and', 'DXF parsing']} d={0.55} />
      <Flow d={0.75} path="M420,150 L478,150" />
      <Bubble cx={449} cy={150} tag="VAL" d={0.9} />
      <Cylinder cx={540} top={104} w={120} h={92} d={1} />
      <Bus d={1.15} path="M600,150 L630,150 M630,58 L630,242" />
      <Flow d={1.3} path="M630,58 L658,58" />
      <Flow d={1.3} path="M630,150 L658,150" />
      <Flow d={1.3} path="M630,242 L658,242" />
      <Box x={660} y={30} w={160} h={56} title="Cited answers" lines={['RAG over documents']} d={1.45} size={14} />
      <Box x={660} y={122} w={160} h={56} title="Data questions" lines={['Text-to-SQL agent']} d={1.5} size={14} />
      <Box x={660} y={214} w={160} h={56} title="Drawing audits" lines={['P&ID copilot']} d={1.55} size={14} />
      <Bus d={1.7} path="M820,58 L850,58 M820,150 L850,150 M820,242 L850,242 M850,58 L850,242" />
      <Flow d={1.85} path="M850,150 L878,150" />
      <Box x={880} y={104} w={112} h={92} title="Portal" lines={['Engineers,', 'managers']} d={2} />
    </svg>
  );
}

function Vertical() {
  return (
    <svg viewBox="0 0 360 668" className="mx-auto block h-auto w-full max-w-md lg:hidden" aria-hidden="true">
      <Defs />
      <Stack x={66} y={24} w={228} h={104} d={0} lines={SOURCE_LINES} />
      <Flow d={0.25} path="M180,128 L180,186" />
      <Bubble cx={180} cy={156} tag="OCR" d={0.45} />
      <Box x={70} y={188} w={220} h={72} title="Extraction" lines={['Vision LLM and DXF parsing']} d={0.55} />
      <Flow d={0.75} path="M180,260 L180,306" />
      <Bubble cx={180} cy={282} tag="VAL" d={0.9} />
      <Cylinder cx={180} top={318} w={150} h={70} d={1} />
      <Bus d={1.15} path="M180,399 L180,420 M62,420 L298,420" />
      <Flow d={1.3} path="M62,420 L62,440" />
      <Flow d={1.3} path="M180,420 L180,440" />
      <Flow d={1.3} path="M298,420 L298,440" />
      <Box x={6} y={442} w={112} h={62} title="Answers" lines={['RAG']} d={1.45} size={13.5} />
      <Box x={124} y={442} w={112} h={62} title="Data" lines={['Text-to-SQL']} d={1.5} size={13.5} />
      <Box x={242} y={442} w={112} h={62} title="Drawings" lines={['P&ID copilot']} d={1.55} size={13.5} />
      <Bus d={1.7} path="M62,504 L62,526 M180,504 L180,526 M298,504 L298,526 M62,526 L298,526" />
      <Flow d={1.85} path="M180,526 L180,566" />
      <Box x={100} y={568} w={160} h={72} title="Portal" lines={['Engineers and managers']} d={2} />
    </svg>
  );
}

export function Schematic() {
  return (
    <figure className="m-0">
      <Horizontal />
      <Vertical />
      <figcaption className="sr-only">
        Process schematic: project documents (scanned PDFs, CAD drawings, spreadsheets and vendor bids)
        pass through OCR and LLM extraction, are validated and stored in PostgreSQL with vector
        embeddings, then feed three tools — cited answers using retrieval-augmented generation, a
        Text-to-SQL agent for data questions, and a P&amp;ID copilot for drawing audits — delivered to
        engineers and managers through one portal.
      </figcaption>
    </figure>
  );
}
