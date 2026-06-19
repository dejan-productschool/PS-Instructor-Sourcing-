import {
  Stack,
  H1,
  H2,
  H3,
  Text,
  Table,
  Pill,
  Row,
  Grid,
  Stat,
  Callout,
  Divider,
  BarChart,
  useCanvasState,
} from "cursor/canvas";

// ----------------------------------------------------------------------------
// Interactive sourcing model for Product School instructor recruitment.
// Composite = product-culture / instructor quality (five 1–5 dims).
// Awareness = brand recognition + admiration AMONG PRODUCT PEOPLE, used as a
// separate GATE — a great product org nobody admires doesn't sell a syllabus.
// Scores are informed judgment, a starting point for debate.
// ----------------------------------------------------------------------------

type Region = "US" | "EU";

type Company = {
  name: string;
  region: Region;
  origin?: string;
  type: string;
  craft: number;
  prestige: number;
  talent: number;
  ai: number;
  recruit: number;
  awareness: number; // PM brand recognition + admiration
  flag?: string;
};

const COMPANIES: Company[] = [
  { name: "Alphabet (Google)", region: "US", type: "Platform · Consumer", craft: 5, prestige: 5, talent: 5, ai: 5, recruit: 3, awareness: 5 },
  { name: "Meta", region: "US", type: "Consumer · Ads · Platform", craft: 5, prestige: 5, talent: 5, ai: 5, recruit: 3, awareness: 5 },
  { name: "Uber", region: "US", type: "Marketplace · Platform", craft: 5, prestige: 5, talent: 5, ai: 4, recruit: 4, awareness: 5 },
  { name: "Shopify", region: "US", origin: "HQ Canada", type: "E-commerce platform", craft: 5, prestige: 5, talent: 5, ai: 4, recruit: 4, awareness: 4 },
  { name: "Spotify", region: "US", origin: "Origin Sweden", type: "Consumer · Audio", craft: 5, prestige: 5, talent: 4, ai: 4, recruit: 4, awareness: 5 },
  { name: "Amazon", region: "US", type: "E-commerce · Cloud", craft: 4, prestige: 5, talent: 5, ai: 4, recruit: 3, awareness: 5 },
  { name: "Airbnb", region: "US", type: "Marketplace · Consumer", craft: 5, prestige: 5, talent: 4, ai: 3, recruit: 4, awareness: 5 },
  { name: "Figma", region: "US", type: "Design · Collaboration SaaS", craft: 5, prestige: 5, talent: 4, ai: 3, recruit: 4, awareness: 5 },
  { name: "Stripe", region: "US", type: "Fintech · Dev platform", craft: 5, prestige: 5, talent: 4, ai: 3, recruit: 3, awareness: 5 },
  { name: "Notion", region: "US", type: "B2B · Prosumer SaaS", craft: 5, prestige: 4, talent: 3, ai: 4, recruit: 4, awareness: 5 },
  { name: "OpenAI", region: "US", type: "AI-native (frontier)", craft: 4, prestige: 5, talent: 3, ai: 5, recruit: 2, awareness: 5 },
  { name: "Anthropic", region: "US", type: "AI-native (frontier)", craft: 4, prestige: 5, talent: 2, ai: 5, recruit: 2, awareness: 5 },
  { name: "Netflix", region: "US", type: "Consumer · Streaming", craft: 5, prestige: 5, talent: 3, ai: 3, recruit: 3, awareness: 5 },
  { name: "Duolingo", region: "US", type: "EdTech · Growth", craft: 5, prestige: 4, talent: 4, ai: 4, recruit: 4, awareness: 4 },
  { name: "LinkedIn", region: "US", type: "B2B · Marketplace", craft: 4, prestige: 4, talent: 5, ai: 3, recruit: 4, awareness: 4 },
  { name: "Slack", region: "US", origin: "Salesforce", type: "B2B SaaS", craft: 5, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "DoorDash", region: "US", type: "Marketplace · Logistics", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "Pinterest", region: "US", type: "Consumer · Ads", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "Cursor (Anysphere)", region: "US", type: "AI dev tools", craft: 5, prestige: 5, talent: 2, ai: 5, recruit: 2, awareness: 4, flag: "Tiny, heads-down team — marquee guest sessions, not volume." },
  { name: "Reddit", region: "US", type: "Consumer · Community", craft: 4, prestige: 4, talent: 3, ai: 3, recruit: 4, awareness: 4 },
  { name: "Square (Block)", region: "US", type: "Fintech · SMB", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "Nvidia", region: "US", type: "Platform · HW · AI", craft: 3, prestige: 5, talent: 3, ai: 5, recruit: 2, awareness: 5, flag: "World-class, but HW/platform craft transfers poorly to PS's consumer/B2B PM curriculum." },
  { name: "Apple", region: "US", type: "Consumer · HW/SW", craft: 5, prestige: 5, talent: 3, ai: 3, recruit: 1, awareness: 5, flag: "Famously secretive, no traditional PM function — very hard to source teachable operators." },
  { name: "Perplexity", region: "US", type: "AI-native · Search", craft: 4, prestige: 4, talent: 2, ai: 5, recruit: 2, awareness: 4, flag: "Tiny PM bench — marquee guest sessions over recurring instructors." },
  { name: "TikTok", region: "US", origin: "ByteDance", type: "Consumer · Social", craft: 5, prestige: 4, talent: 3, ai: 4, recruit: 1, awareness: 4, flag: "IP sensitivity + geopolitical / brand-alignment risk for a US cert brand." },
  { name: "X (Twitter)", region: "US", type: "Consumer · Social", craft: 3, prestige: 3, talent: 2, ai: 3, recruit: 3, awareness: 4, flag: "Post-2022 talent exodus + brand volatility — product reputation diminished." },
  { name: "Tesla", region: "US", type: "Auto · Energy", craft: 2, prestige: 5, talent: 2, ai: 3, recruit: 1, awareness: 5, flag: "Engineering-led, thin PM culture, NDA-heavy — weak instructor source despite the brand." },
  { name: "Ramp", region: "US", type: "Fintech B2B · Growth", craft: 5, prestige: 4, talent: 3, ai: 4, recruit: 4, awareness: 3 },
  { name: "Robinhood", region: "US", type: "Fintech · Consumer", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Lyft", region: "US", type: "Marketplace · Mobility", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Dropbox", region: "US", type: "B2B · Prosumer SaaS", craft: 4, prestige: 3, talent: 3, ai: 2, recruit: 4, awareness: 3 },
  { name: "Replit", region: "US", type: "AI dev tools", craft: 4, prestige: 3, talent: 2, ai: 5, recruit: 3, awareness: 3 },
  { name: "ElevenLabs", region: "US", origin: "UK/Poland", type: "AI-native · Voice", craft: 4, prestige: 4, talent: 2, ai: 5, recruit: 2, awareness: 3 },
  { name: "Lovable", region: "US", origin: "Origin Sweden", type: "AI-native · App builder", craft: 4, prestige: 3, talent: 1, ai: 5, recruit: 2, awareness: 3 },
  { name: "Gamma", region: "US", type: "AI-native · Productivity", craft: 4, prestige: 3, talent: 1, ai: 5, recruit: 2, awareness: 2 },
  { name: "Tinder (Match)", region: "US", type: "Consumer · Dating", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3, flag: "Sub-brand of Match Group — source at parent-org level." },
  { name: "Venmo (PayPal)", region: "US", type: "Fintech · Consumer", craft: 4, prestige: 3, talent: 3, ai: 2, recruit: 4, awareness: 3, flag: "Sub-brand of PayPal — source at parent-org level." },
  { name: "Revolut", region: "EU", origin: "UK", type: "Fintech · Super-app", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "Bolt", region: "EU", origin: "Estonia", type: "Mobility · Super-app", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "N26", region: "EU", origin: "Germany", type: "Fintech · Neobank", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Deliveroo", region: "EU", origin: "UK", type: "Food delivery", craft: 3, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3, flag: "Turnaround story / market exits — fewer current best-practice exemplars." },
  { name: "DAZN", region: "EU", origin: "UK", type: "Streaming · Sports", craft: 3, prestige: 3, talent: 3, ai: 2, recruit: 4, awareness: 2 },
  { name: "SoundCloud", region: "EU", origin: "Germany", type: "Consumer · Audio", craft: 3, prestige: 3, talent: 2, ai: 2, recruit: 4, awareness: 3, flag: "Past its prime — limited fresh product narratives." },
  { name: "TripAdvisor", region: "EU", origin: "HQ US", type: "Travel · Marketplace", craft: 3, prestige: 3, talent: 3, ai: 2, recruit: 4, awareness: 3, flag: "Listed under Europe but US-HQ'd — recategorize." },
];

type Dim = "craft" | "prestige" | "talent" | "ai" | "recruit";
type Lens = { id: string; label: string; desc: string; w: Record<Dim, number> };

const LENSES: Lens[] = [
  { id: "balanced", label: "Balanced", desc: "Default house view — craft-led but accounts for prestige, bench, AI relevance and recruitability.", w: { craft: 25, prestige: 20, talent: 20, ai: 20, recruit: 15 } },
  { id: "consumer", label: "Consumer craft", desc: "Rewards deep product/design craft and iconic outcomes — for core PM-craft courses.", w: { craft: 30, prestige: 25, talent: 20, ai: 10, recruit: 15 } },
  { id: "ai", label: "AI-first", desc: "Heavily weights AI-nativeness — for the AI Product certifications.", w: { craft: 20, prestige: 20, talent: 10, ai: 35, recruit: 15 } },
  { id: "b2b", label: "B2B / Enterprise", desc: "Weights craft + bench depth — for B2B/SaaS and platform tracks.", w: { craft: 25, prestige: 15, talent: 25, ai: 15, recruit: 20 } },
  { id: "recruit", label: "Recruitability-first", desc: "Prioritizes who can realistically show up and teach — for filling the roster now.", w: { craft: 20, prestige: 15, talent: 25, ai: 10, recruit: 30 } },
];

const GATES = [
  { id: "4", min: 4, label: "Well-known & admired (≥4)" },
  { id: "3", min: 3, label: "Known in product circles (≥3)" },
  { id: "0", min: 0, label: "Show all" },
];

function composite(c: Company, w: Record<Dim, number>): number {
  return (c.craft * w.craft + c.prestige * w.prestige + c.talent * w.talent + c.ai * w.ai + c.recruit * w.recruit) / 5;
}

function tierOf(score: number): { label: string; tone: "success" | "info" | "warning" | "neutral" } {
  if (score >= 85) return { label: "Tier 1", tone: "success" };
  if (score >= 75) return { label: "Tier 2", tone: "info" };
  if (score >= 62) return { label: "Tier 3", tone: "warning" };
  return { label: "Tier 4", tone: "neutral" };
}

function awarenessTone(a: number): "success" | "neutral" | "warning" {
  if (a >= 4) return "success";
  if (a === 3) return "neutral";
  return "warning";
}

export default function InstructorSourcing() {
  const [lensId, setLensId] = useCanvasState<string>("lens", "balanced");
  const [gateId, setGateId] = useCanvasState<string>("us-gate", "4");
  const lens = LENSES.find((l) => l.id === lensId) ?? LENSES[0];
  const gate = GATES.find((g) => g.id === gateId) ?? GATES[0];

  const scored = [...COMPANIES]
    .map((c) => ({ c, score: composite(c, lens.w) }))
    .sort((a, b) => b.score - a.score);

  const passing = scored.filter((r) => r.c.awareness >= gate.min);
  const belowBar = scored.filter((r) => r.c.awareness < gate.min);
  const hiddenGems = belowBar.filter((r) => r.score >= 80).sort((a, b) => b.score - a.score);

  const t1 = passing.filter((r) => r.score >= 85).length;
  const flagged = passing.filter((r) => r.c.flag);

  const rows = passing.map((r, i) => {
    const t = tierOf(r.score);
    return [
      String(i + 1),
      <Row gap={6} align="center">
        <Text weight="semibold">{r.c.name}</Text>
        {r.c.flag ? <Pill size="sm" tone="warning">flag</Pill> : null}
      </Row>,
      <Text tone="tertiary" size="small">{r.c.type}{r.c.origin ? ` · ${r.c.origin}` : ""}</Text>,
      r.c.region,
      <Pill size="sm" tone={awarenessTone(r.c.awareness)}>{r.c.awareness}/5</Pill>,
      `${r.c.craft}·${r.c.prestige}·${r.c.talent}·${r.c.ai}·${r.c.recruit}`,
      <Text weight="semibold">{Math.round(r.score)}</Text>,
      <Pill tone={t.tone} active>{t.label}</Pill>,
    ];
  });

  const rowTone = passing.map((r) => (r.score >= 85 ? "success" : undefined)) as Array<"success" | undefined>;
  const topN = passing.slice(0, 12);

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1080, margin: "0 auto" }}>
      <Stack gap={6}>
        <H1>Product School — Instructor Sourcing Engine</H1>
        <Text tone="secondary">
          A scoring framework and a re-rankable view of your {COMPANIES.length} approved companies, now with a brand-awareness gate.
          Built for the CPO mandate: recruit best-in-class instructors from the best — and best-known — product companies.
        </Text>
      </Stack>

      <Callout tone="warning" title="Awareness gate (the caution, applied)">
        Composite measures product-culture quality; <Text weight="semibold">awareness</Text> measures whether PMs actually know and
        admire the brand. The default gate keeps only <Text weight="semibold">well-known & admired (≥4)</Text> companies on the
        headline list. Loosen it deliberately, per track.
      </Callout>

      <Stack gap={8}>
        <H3>Brand awareness gate</H3>
        <Row gap={8} wrap>
          {GATES.map((g) => (
            <Pill key={g.id} active={g.id === gateId} onClick={() => setGateId(g.id)}>{g.label}</Pill>
          ))}
        </Row>
        <H3>Composite weighting lens</H3>
        <Row gap={8} wrap>
          {LENSES.map((l) => (
            <Pill key={l.id} active={l.id === lensId} onClick={() => setLensId(l.id)}>{l.label}</Pill>
          ))}
        </Row>
        <Text size="small" tone="tertiary">{lens.label} — {lens.desc}</Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value={COMPANIES.length} label="Companies scored" />
        <Stat value={passing.length} label="Pass the brand bar" tone="success" />
        <Stat value={belowBar.length} label="Below the bar" tone="warning" />
        <Stat value={t1} label="Tier 1 culture (≥85)" tone="info" />
      </Grid>

      <Stack gap={8}>
        <H3>Top 12 that clear the bar · {lens.label} lens</H3>
        <BarChart
          categories={topN.map((r) => r.c.name)}
          series={[{ name: "Composite score", data: topN.map((r) => Math.round(r.score)) }]}
          horizontal
          height={Math.max(160, topN.length * 28)}
        />
        <Text size="small" tone="tertiary">
          Composite = product-culture quality (0–100, {lens.label} lens). Awareness shown per row as a separate gate.
        </Text>
      </Stack>

      <Stack gap={10}>
        <H2>Ranking · passes {gate.label}</H2>
        <Table
          headers={["#", "Company", "Type", "Region", "Awareness", "C·P·B·A·R", "Culture", "Tier"]}
          rows={rows}
          columnAlign={["right", "left", "left", "left", "center", "center", "right", "left"]}
          rowTone={rowTone}
          striped
          stickyHeader
          style={{ maxHeight: 560 }}
          emptyMessage="No companies clear this bar — loosen the gate."
        />
        <Text size="small" tone="tertiary">Scores = Craft · Prestige · Bench · AI · Recruit (each 1–5). "flag" = watch-out below.</Text>
      </Stack>

      {hiddenGems.length > 0 ? (
        <Callout tone="info" title="Elite culture, below the brand bar">
          <Text size="small">
            {hiddenGems.map((r, i) => (
              <Text size="small" key={r.c.name}>
                {i > 0 ? " · " : ""}
                <Text weight="semibold" size="small">{r.c.name}</Text> ({Math.round(r.score)}, awareness {r.c.awareness})
              </Text>
            ))}
            {" "}— strong product orgs that don't clear the current awareness gate. Use for niche/track-specific guest slots, not headliners.
          </Text>
        </Callout>
      ) : null}

      <Divider />

      <Stack gap={10}>
        <H3>Watch-outs on the current list</H3>
        <Text tone="secondary">High brand value ≠ a good instructor source. These need handling before you build a pipeline.</Text>
        <Table
          headers={["Company", "Watch-out"]}
          rows={flagged.map((r) => [<Text weight="semibold">{r.c.name}</Text>, r.c.flag])}
          columnAlign={["left", "left"]}
          emptyMessage="No flagged companies at this gate."
        />
        <Callout tone="warning" title="Structural note">
          Tinder, Venmo and Square are sub-brands of Match Group, PayPal and Block. Source instructors at the parent-org level and
          dedupe so you don't triple-count one company's bench.
        </Callout>
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Gaps — strong product-led companies missing from the list</H2>
        <Callout tone="danger" title="Biggest single omission: Booking.com">
          Amsterdam-HQ'd, fintech-grade experimentation culture, arguably Europe's deepest consumer-PM bench. See the European
          Product Leaders canvas for the full European evaluation.
        </Callout>
        <Table
          headers={["Company", "Region", "Why add it", "Category"]}
          rows={[
            ["Booking.com", "EU (NL)", "Europe's deepest consumer-PM bench; experimentation powerhouse.", "Consumer / Marketplace"],
            ["Adyen", "EU (NL)", "World-class payments platform; elite B2B/fintech craft.", "Fintech / B2B"],
            ["Klarna", "EU (SE)", "Consumer fintech at scale + an aggressive AI-product story.", "Fintech / AI"],
            ["Wise", "EU (UK)", "Transparent, mission-led fintech; mature growth + B2B.", "Fintech"],
            ["Miro", "EU (NL)", "Collaboration SaaS PLG craft — peers with Figma/Notion.", "B2B SaaS"],
            ["Atlassian", "US/EU", "Deep B2B/platform bench; textbook enterprise PLG.", "B2B SaaS"],
            ["Intuit", "US/EU", "Famous for product-discovery craft.", "Fintech / B2B"],
            ["Canva", "US-strong (AU)", "Design + AI at consumer scale; exceptional PLG.", "Consumer / B2B"],
            ["Mistral AI", "EU (FR)", "Europe's frontier-AI flag-carrier; AI-track credibility.", "AI-native"],
          ].map((g) => [<Text weight="semibold">{g[0]}</Text>, g[1], g[2], g[3]])}
          columnAlign={["left", "left", "left", "left"]}
        />
      </Stack>

      <Callout tone="success" title="Recommended first moves">
        <Text size="small">
          1 · Lock recurring instructors from <Text weight="semibold">Tier-1, high-awareness, recruitable</Text> orgs (Uber, Shopify,
          Spotify, Airbnb, Figma, Duolingo). 2 · Use frontier-AI names (OpenAI, Anthropic, Cursor) for <Text weight="semibold">marquee
          guest sessions</Text>. 3 · Add Booking.com + one EU fintech (Adyen/Klarna) for the European bench. See the candidate-outreach
          canvas for named people in your own network.
        </Text>
      </Callout>
    </Stack>
  );
}
