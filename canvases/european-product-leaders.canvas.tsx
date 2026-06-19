import {
  Stack,
  H1,
  H2,
  H3,
  Text,
  Card,
  CardHeader,
  CardBody,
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
// Top European product-led companies, scored on the same 5-dimension rubric
// used by the Instructor Sourcing Engine — PLUS an "Awareness" gate.
//
// Awareness = brand recognition + admiration AMONG PRODUCT PEOPLE specifically
// (would a PM be proud / aspire to work there, and recognize the logo on a
// syllabus). It is deliberately SEPARATE from product-culture quality: some
// elite-culture companies are simply not famous. Awareness is used as a GATE,
// not folded into the composite.
// Scores are 1–5 expert judgment (5 = best).
// ----------------------------------------------------------------------------

type Category = "Consumer / Travel" | "Marketplace" | "Fintech" | "B2B SaaS" | "AI-native" | "Gaming";

type Company = {
  name: string;
  country: string;
  category: Category;
  signal: string; // product-culture evidence
  craft: number;
  prestige: number;
  talent: number;
  ai: number;
  recruit: number;
  awareness: number; // PM brand recognition + admiration
  onList?: boolean;
};

const COMPANIES: Company[] = [
  { name: "Spotify", country: "SE", category: "Consumer / Travel", signal: "Squad/tribe model and discovery practices the whole industry copied; iconic, top-of-mind for PMs.", craft: 5, prestige: 5, talent: 4, ai: 4, recruit: 4, awareness: 5, onList: true },
  { name: "Booking.com", country: "NL", category: "Consumer / Travel", signal: "The canonical experimentation org — thousands of concurrent A/B tests; globally famous for data-driven product.", craft: 5, prestige: 5, talent: 5, ai: 4, recruit: 4, awareness: 5 },
  { name: "Klarna", country: "SE", category: "Fintech", signal: "BNPL at consumer scale plus Europe's loudest AI-product transformation; big consumer brand.", craft: 4, prestige: 4, talent: 4, ai: 5, recruit: 4, awareness: 4 },
  { name: "Revolut", country: "UK", category: "Fintech", signal: "Extreme shipping velocity across a broad super-app; one of the best-known EU fintech brands.", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4, onList: true },
  { name: "Wise", country: "UK", category: "Fintech", signal: "Mission-led, radically transparent pricing as product; widely known & admired consumer fintech.", craft: 5, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 4 },
  { name: "Miro", country: "NL", category: "B2B SaaS", signal: "PLG collaboration craft on par with Figma/Notion; a tool most PMs use and respect daily.", craft: 5, prestige: 4, talent: 4, ai: 4, recruit: 4, awareness: 4 },
  { name: "DeepL", country: "DE", category: "AI-native", signal: "Quality-obsessed AI product that beat Big Tech on translation; widely used and recognized.", craft: 5, prestige: 4, talent: 3, ai: 5, recruit: 4, awareness: 4 },
  { name: "Mistral AI", country: "FR", category: "AI-native", signal: "Europe's frontier-model flag-carrier; high name recognition in the AI era (thin PM bench).", craft: 4, prestige: 5, talent: 2, ai: 5, recruit: 2, awareness: 4 },
  { name: "Adyen", country: "NL", category: "Fintech", signal: "Single-platform product/eng discipline at global scale; elite — but a B2B infra brand fewer PMs idolize.", craft: 5, prestige: 5, talent: 4, ai: 3, recruit: 3, awareness: 3 },
  { name: "Monzo", country: "UK", category: "Fintech", signal: "Beloved, community-led neobank; benchmark mobile-banking design (mostly UK-famous).", craft: 5, prestige: 4, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Wolt", country: "FI", category: "Marketplace", signal: "Design/product-craft darling of European delivery (now DoorDash); loved in the Nordics.", craft: 5, prestige: 4, talent: 3, ai: 3, recruit: 3, awareness: 3 },
  { name: "Supercell", country: "FI", category: "Gaming", signal: "Legendary small-autonomous-team model; live-ops craft studied everywhere (company less front-of-mind than its games).", craft: 5, prestige: 5, talent: 3, ai: 2, recruit: 3, awareness: 3 },
  { name: "Zalando", country: "DE", category: "Consumer / Travel", signal: "Largest EU fashion-tech platform; deep product/tech bench (regionally famous).", craft: 4, prestige: 4, talent: 5, ai: 3, recruit: 4, awareness: 3 },
  { name: "Vinted", country: "LT", category: "Marketplace", signal: "Profitable C2C resale marketplace; big consumer app across Europe.", craft: 4, prestige: 4, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "King", country: "SE", category: "Gaming", signal: "Candy Crush live-ops & F2P monetization mastery (the game outshines the company name).", craft: 4, prestige: 4, talent: 4, ai: 2, recruit: 4, awareness: 3 },
  { name: "Bolt", country: "EE", category: "Marketplace", signal: "Multi-vertical mobility super-app scaling across regulated EU markets; well-known EU brand.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3, onList: true },
  { name: "N26", country: "DE", category: "Fintech", signal: "Pioneer EU neobank; clean mobile-first product; recognizable across Europe.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3, onList: true },
  { name: "BlaBlaCar", country: "FR", category: "Marketplace", signal: "Profitable carpooling marketplace; household name in France/Southern Europe.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Skyscanner", country: "UK", category: "Consumer / Travel", signal: "Travel-search at scale; consumer-recognized brand.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 3 },
  { name: "Synthesia", country: "UK", category: "AI-native", signal: "Category-defining AI-video product; known in AI/enterprise circles.", craft: 4, prestige: 4, talent: 2, ai: 5, recruit: 3, awareness: 3 },
  { name: "Celonis", country: "DE", category: "B2B SaaS", signal: "Process-mining decacorn; deep enterprise/data product — low mainstream PM awareness.", craft: 4, prestige: 4, talent: 4, ai: 4, recruit: 3, awareness: 2 },
  { name: "Personio", country: "DE", category: "B2B SaaS", signal: "SMB HR-SaaS category leader; well-run org but a niche brand for most PMs.", craft: 4, prestige: 4, talent: 4, ai: 3, recruit: 4, awareness: 2 },
  { name: "Trade Republic", country: "DE", category: "Fintech", signal: "Clean, fast-scaling brokerage/savings; insider-known.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "Qonto", country: "FR", category: "Fintech", signal: "Leading SMB business-banking product in continental Europe; specialist awareness.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "Mollie", country: "NL", category: "Fintech", signal: "Developer-friendly payments; known mostly to fintech/dev insiders.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "Pleo", country: "DK", category: "B2B SaaS", signal: "Spend-management product craft; niche Nordic SaaS brand.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "Pipedrive", country: "EE", category: "B2B SaaS", signal: "Product-led SMB CRM; specialist awareness.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "TravelPerk", country: "ES", category: "B2B SaaS", signal: "Business-travel SaaS with a respected Barcelona org; low mainstream awareness.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
  { name: "Photoroom", country: "FR", category: "AI-native", signal: "AI consumer-imaging product with strong craft; known in AI circles.", craft: 4, prestige: 3, talent: 2, ai: 5, recruit: 3, awareness: 2 },
  { name: "GetYourGuide", country: "DE", category: "Marketplace", signal: "Experiences marketplace with strong experimentation culture; modest brand awareness.", craft: 4, prestige: 3, talent: 3, ai: 3, recruit: 4, awareness: 2 },
];

// ----------------------------------------------------------------------------
// Composite weighting lenses (product-culture / instructor quality only).
// ----------------------------------------------------------------------------

type Dim = "craft" | "prestige" | "talent" | "ai" | "recruit";
type Lens = { id: string; label: string; desc: string; w: Record<Dim, number> };

const LENSES: Lens[] = [
  { id: "balanced", label: "Balanced", desc: "Default house view across craft, prestige, bench, AI relevance, recruitability.", w: { craft: 25, prestige: 20, talent: 20, ai: 20, recruit: 15 } },
  { id: "consumer", label: "Consumer craft", desc: "Rewards deep product/design craft and iconic outcomes.", w: { craft: 30, prestige: 25, talent: 20, ai: 10, recruit: 15 } },
  { id: "ai", label: "AI-first", desc: "Heavily weights AI-nativeness for the AI Product tracks.", w: { craft: 20, prestige: 20, talent: 10, ai: 35, recruit: 15 } },
  { id: "b2b", label: "B2B / Enterprise", desc: "Weights craft + bench depth for B2B/SaaS tracks.", w: { craft: 25, prestige: 15, talent: 25, ai: 15, recruit: 20 } },
  { id: "recruit", label: "Recruitability-first", desc: "Prioritizes who can realistically show up and teach.", w: { craft: 20, prestige: 15, talent: 25, ai: 10, recruit: 30 } },
];

// Awareness gate options.
const GATES = [
  { id: "4", min: 4, label: "Well-known & admired (≥4)" },
  { id: "3", min: 3, label: "Known in product circles (≥3)" },
  { id: "0", min: 0, label: "Show all" },
];

const AWARENESS_LEGEND: Array<[string, string]> = [
  ["5", "Globally iconic — top-of-mind & aspirational for PMs everywhere"],
  ["4", "Well-known & admired across product circles"],
  ["3", "Recognized regionally or within its niche"],
  ["2", "Mostly known to insiders / specialists"],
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

export default function EuropeanProductLeaders() {
  const [lensId, setLensId] = useCanvasState<string>("eu-lens", "balanced");
  const [gateId, setGateId] = useCanvasState<string>("eu-gate", "4");
  const lens = LENSES.find((l) => l.id === lensId) ?? LENSES[0];
  const gate = GATES.find((g) => g.id === gateId) ?? GATES[0];

  const scored = [...COMPANIES]
    .map((c) => ({ c, score: composite(c, lens.w) }))
    .sort((a, b) => b.score - a.score);

  const passing = scored.filter((r) => r.c.awareness >= gate.min);
  const filteredOut = scored.filter((r) => r.c.awareness < gate.min);

  // Elite product culture but below the current awareness bar — the real tension.
  const hiddenGems = filteredOut.filter((r) => r.score >= 78).sort((a, b) => b.score - a.score);

  const topN = passing.slice(0, 12);

  const rows = passing.map((r, i) => {
    const t = tierOf(r.score);
    return [
      String(i + 1),
      <Row gap={6} align="center">
        <Text weight="semibold">{r.c.name}</Text>
        <Text tone="tertiary" size="small">{r.c.country}</Text>
        {r.c.onList ? <Pill size="sm" tone="success">on list</Pill> : <Pill size="sm" tone="info">add</Pill>}
      </Row>,
      r.c.category,
      r.c.signal,
      <Pill size="sm" tone={awarenessTone(r.c.awareness)}>{r.c.awareness}/5</Pill>,
      <Text weight="semibold">{Math.round(r.score)}</Text>,
      <Pill tone={t.tone} active>{t.label}</Pill>,
    ];
  });

  const rowTone = passing.map((r) => (r.score >= 85 ? "success" : undefined)) as Array<"success" | undefined>;

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1080, margin: "0 auto" }}>
      <Stack gap={6}>
        <H1>Europe's Product-Led Companies — Awareness-Gated</H1>
        <Text tone="secondary">
          Same product-culture rubric as the Instructor Sourcing Engine, now with a separate{" "}
          <Text weight="semibold">awareness / admiration</Text> score and a brand gate. Product-culture quality and brand fame are
          not the same thing — for a Product School syllabus, the logo has to make a learner want to learn from someone there.
        </Text>
      </Stack>

      <Callout tone="warning" title="The caution, made explicit">
        Several companies with <Text weight="semibold">elite product culture</Text> (Adyen, Personio, Celonis) are not broadly known
        or admired by everyday PMs. The default gate below keeps only{" "}
        <Text weight="semibold">well-known & admired (≥4)</Text> brands. Loosen it only deliberately, per track.
      </Callout>

      <Stack gap={8}>
        <H3>Brand awareness gate</H3>
        <Row gap={8} wrap>
          {GATES.map((g) => (
            <Pill key={g.id} active={g.id === gateId} onClick={() => setGateId(g.id)}>
              {g.label}
            </Pill>
          ))}
        </Row>
        <H3>Composite weighting lens</H3>
        <Row gap={8} wrap>
          {LENSES.map((l) => (
            <Pill key={l.id} active={l.id === lensId} onClick={() => setLensId(l.id)}>
              {l.label}
            </Pill>
          ))}
        </Row>
        <Text size="small" tone="tertiary">{lens.label} — {lens.desc}</Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value={COMPANIES.length} label="EU companies evaluated" />
        <Stat value={passing.length} label="Pass the brand bar" tone="success" />
        <Stat value={filteredOut.length} label="Below the bar" tone="warning" />
        <Stat value={passing.filter((r) => !r.c.onList).length} label="New & pass the bar" tone="info" />
      </Grid>

      <Stack gap={8}>
        <H3>Companies that clear the bar · {gate.label}</H3>
        <BarChart
          categories={topN.map((r) => r.c.name)}
          series={[{ name: "Composite score", data: topN.map((r) => Math.round(r.score)) }]}
          horizontal
          height={Math.max(160, topN.length * 28)}
        />
        <Text size="small" tone="tertiary">
          Composite = product-culture quality ({lens.label} lens, 0–100). Awareness is a separate gate, shown per row below.
        </Text>
      </Stack>

      <Stack gap={10}>
        <H2>The shortlist · {gate.label}</H2>
        <Table
          headers={["#", "Company", "Category", "Product-culture signal", "Awareness", "Culture score", "Tier"]}
          rows={rows}
          columnAlign={["right", "left", "left", "left", "center", "right", "left"]}
          rowTone={rowTone}
          striped
          stickyHeader
          style={{ maxHeight: 560 }}
          emptyMessage="No companies clear this bar — loosen the gate."
        />
      </Stack>

      <Divider />

      {hiddenGems.length > 0 ? (
        <Stack gap={10}>
          <H2>The tension: elite culture, below the brand bar</H2>
          <Text tone="secondary">
            High product-culture scores but awareness under the current gate. Worth a deliberate exception for the right track
            (e.g. Adyen for a payments/fintech module) — not for the headline roster.
          </Text>
          <Table
            headers={["Company", "Category", "Awareness", "Culture score", "Why it's still tempting"]}
            rows={hiddenGems.map((r) => [
              <Text weight="semibold">{r.c.name} · {r.c.country}</Text>,
              r.c.category,
              <Pill size="sm" tone={awarenessTone(r.c.awareness)}>{r.c.awareness}/5</Pill>,
              <Text weight="semibold">{Math.round(r.score)}</Text>,
              r.c.signal,
            ])}
            columnAlign={["left", "left", "center", "right", "left"]}
          />
        </Stack>
      ) : null}

      <Divider />

      <Stack gap={8}>
        <H3>Awareness scale</H3>
        <Table headers={["Score", "Meaning (for product people)"]} rows={AWARENESS_LEGEND} columnAlign={["center", "left"]} />
      </Stack>

      <Callout tone="success" title="Recommendation under the cautious bar">
        <Text size="small">
          The defensible, well-known European set is tight: <Text weight="semibold">Spotify, Booking.com, Klarna, Revolut, Wise,
          Miro, DeepL, Mistral</Text>. Lead the European roster with these. Treat <Text weight="semibold">Adyen, Monzo, Supercell,
          Zalando</Text> as track-specific exceptions, not headline names. This same awareness test should be run on the US list —
          Ramp, Gamma, Lovable, Replit and Perplexity are strong but not yet broadly admired brands.
        </Text>
      </Callout>
    </Stack>
  );
}
