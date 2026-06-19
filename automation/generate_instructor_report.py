import re, json, html, os

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(REPO, "canvases")

def read(p):
    return open(p, encoding="utf-8").read()

def block(text, start_marker):
    i = text.index(start_marker)
    j = text.index("\n];", i)
    return text[i:j]

def objs(blocktext):
    return re.findall(r"\{[^{}]*\}", blocktext)

def gs(o, key):
    m = re.search(key + r':\s*"((?:[^"\\]|\\.)*)"', o)
    return m.group(1).replace('\\"', '"') if m else ""

def gi(o, key):
    m = re.search(key + r":\s*(\d+)", o)
    return int(m.group(1)) if m else 0

def gb(o, key):
    return bool(re.search(key + r":\s*true", o))

# ---- US companies ----
us_txt = block(read(f"{BASE}/instructor-sourcing.canvas.tsx"), "const COMPANIES: Company[] = [")
US = []
for o in objs(us_txt):
    if "name:" not in o: continue
    US.append(dict(name=gs(o,"name"), region=gs(o,"region"), origin=gs(o,"origin"),
                   type=gs(o,"type"), craft=gi(o,"craft"), prestige=gi(o,"prestige"),
                   talent=gi(o,"talent"), ai=gi(o,"ai"), recruit=gi(o,"recruit"),
                   awareness=gi(o,"awareness"), flag=gs(o,"flag")))

# ---- EU companies ----
eu_txt = block(read(f"{BASE}/european-product-leaders.canvas.tsx"), "const COMPANIES: Company[] = [")
EU = []
for o in objs(eu_txt):
    if "name:" not in o: continue
    EU.append(dict(name=gs(o,"name"), country=gs(o,"country"), category=gs(o,"category"),
                   signal=gs(o,"signal"), craft=gi(o,"craft"), prestige=gi(o,"prestige"),
                   talent=gi(o,"talent"), ai=gi(o,"ai"), recruit=gi(o,"recruit"),
                   awareness=gi(o,"awareness"), onList=gb(o,"onList")))

# ---- Candidates ----
c_txt = block(read(f"{BASE}/instructor-candidates.canvas.tsx"), "const CANDIDATES: Cand[] = [")
CANDS = []
for o in objs(c_txt):
    if "n:" not in o: continue
    CANDS.append(dict(n=gs(o,"n"), co=gs(o,"co"), role=gs(o,"role"),
                      url=gs(o,"url"), on=gs(o,"on"), sen=gi(o,"sen")))

# ---- Existing instructors to EXCLUDE from the outreach pool ----
# Sourced from the current B2C "Backup Only" roster + the approved-enterprise list.
# Match on normalized name OR LinkedIn slug so the guardrail holds as the pool grows.
EXISTING = [
    ("Anastasiia Zholobova", "anastasia-zholobova"),
    ("Bruno Pais", "bpais88"),
    ("Emily Jipson", "emilyjipson"),
    ("Ewa Jaskiewicz", "ewa-jaskiewicz"),
    ("Ganesh Baskaran", "ganeshbaskaran"),
    ("Heidi Gibson", "heidigibson"),
    ("Itai Ram", "itairam"),
    ("Jaqueline Kosilek", "jaquelinekosilekpaiva"),
    ("Jeff Kreutz", "jeffkreutz"),
    ("Lainie Bradley", "lainiebradley"),
    ("Matthew O'Shea", "matthew-o-shea-2835a282"),
    ("Nidhi Wadmark", "nidhiwadmark"),
    ("Nir Sheep", "nir-sheep"),
    ("Navita Dyal", "dyaln"),
    ("Ruhaab Markas", "ruhaab"),
    ("Simone Paul Tamussin", "simonepaultamussin"),
    ("Sofia Jukelson", "sofia-jukelson-05946214"),
    ("Venkat Narayan", "venarayan"),
]
def _norm(s):
    return re.sub(r"[^a-z]", "", (s or "").lower())
def _slug(url):
    m = re.search(r"/in/([^/?#]+)", url or "")
    return m.group(1).lower().rstrip("/") if m else ""
EXIST_NAMES = {_norm(n) for n, _ in EXISTING}
EXIST_SLUGS = {s.lower() for _, s in EXISTING if s}
EXCLUDED = [c for c in CANDS if _norm(c["n"]) in EXIST_NAMES or _slug(c["url"]) in EXIST_SLUGS]
CANDS = [c for c in CANDS if c not in EXCLUDED]

AW = {
  "Google / Alphabet":5,"Meta":5,"Amazon":5,"Apple":5,"Netflix":5,"Uber":5,"Airbnb":5,
  "Spotify":5,"Booking.com":5,"Microsoft":4,"Canva":4,"Miro":4,"Slack / Salesforce":4,
  "DeepL":4,"Adobe":4,"Coinbase":4,"Tesla":4,"Snap":4,"Bolt":3,"Datadog":3,"N26":3,
  "Zalando":3,"JPMorgan Chase":3,"Mastercard":3,"Capital One":3,"Walmart":3,"PayPal":3,
  "eBay":3,"Expedia":3,"ServiceNow":3,"Oracle":3,"Delivery Hero":3,
}
W = dict(craft=25, prestige=20, talent=20, ai=20, recruit=15)
def comp(c):
    return round((c["craft"]*W["craft"]+c["prestige"]*W["prestige"]+c["talent"]*W["talent"]+c["ai"]*W["ai"]+c["recruit"]*W["recruit"])/5)
def ctier(s):
    return "T1" if s>=85 else "T2" if s>=75 else "T3" if s>=62 else "T4"
for c in US: c["score"]=comp(c); c["tier"]=ctier(c["score"])
for c in EU: c["score"]=comp(c); c["tier"]=ctier(c["score"])
US.sort(key=lambda c:-c["score"]); EU.sort(key=lambda c:-c["score"])

SEN_LABEL={5:"SVP / VP+",4:"Head / Director",3:"Lead / GPM / Principal",2:"Senior PM",1:"PM"}
def isAI(r): return bool(re.search(r"\b(ai|genai|generative|copilot|agent|agentforce|agentic|llm|ml)\b|alexa\+", r, re.I))
def aw(co): return AW.get(co,2)
for c in CANDS:
    c["aw"]=aw(c["co"]); c["ai"]=isAI(c["role"]); c["level"]=SEN_LABEL[c["sen"]]
    c["pri"]=c["sen"]*12+c["aw"]*8+(6 if c["ai"] else 0)
    c["ptier"]="A-list" if c["pri"]>=78 else "Strong" if c["pri"]>=55 else "Build"
CANDS.sort(key=lambda c:(-c["pri"], -c["sen"]))

data = dict(US=US, EU=EU, CANDS=CANDS,
            existing=sorted(n for n, _ in EXISTING),
            excluded=sorted(c["n"] for c in EXCLUDED),
            stats=dict(us=len(US), eu=len(EU), cands=len(CANDS),
                       alist=sum(1 for c in CANDS if c["ptier"]=="A-list"),
                       cos=len(set(c["co"] for c in CANDS)),
                       existing=len(EXISTING), excluded=len(EXCLUDED)))

HTML = r"""<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Product School — Instructor Sourcing Strategy</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Lato:wght@400;700&family=IBM+Plex+Mono:wght@500&display=swap" rel="stylesheet">
<style>
:root{--navy:#07162C;--blue:#1241B0;--ink:#0d1b2a;--mut:#5b6b7f;--line:#e3e8ef;--bg:#f6f8fb;--card:#fff;
--t1:#0a7d3c;--t1b:#e4f5ea;--t2:#1241B0;--t2b:#e6edfb;--t3:#9a6a00;--t3b:#fbf2dd;--t4:#6b7280;--t4b:#eef1f4;}
*{box-sizing:border-box}
body{margin:0;font-family:Lato,system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.55}
h1,h2,h3,h4{font-family:Poppins,sans-serif;color:var(--navy);line-height:1.2;margin:0}
a{color:var(--blue)}
.wrap{max-width:1120px;margin:0 auto;padding:0 22px}
header{background:var(--navy);color:#fff;padding:54px 0 46px}
header h1{color:#fff;font-size:34px;letter-spacing:-.5px}
header p{color:#c4d1e6;max-width:760px;font-size:17px;margin:14px 0 0}
.tagrow{margin-top:18px;display:flex;gap:8px;flex-wrap:wrap}
.tagrow span{background:rgba(255,255,255,.12);color:#dbe6f7;padding:5px 11px;border-radius:999px;font-size:12.5px}
nav{position:sticky;top:0;z-index:20;background:rgba(7,22,44,.97);backdrop-filter:blur(6px);border-bottom:1px solid #1d3354}
nav .wrap{display:flex;gap:4px;flex-wrap:wrap;padding-top:9px;padding-bottom:9px}
nav a{color:#c4d1e6;text-decoration:none;font-size:13.5px;padding:6px 11px;border-radius:8px}
nav a:hover{background:#13294a;color:#fff}
section{padding:42px 0;border-bottom:1px solid var(--line)}
.eyebrow{font-family:'IBM Plex Mono',monospace;color:var(--blue);font-size:12px;letter-spacing:.12em;text-transform:uppercase}
h2{font-size:25px;margin:6px 0 4px}
.lead{color:var(--mut);max-width:820px;margin:0 0 18px;font-size:15.5px}
.kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin:6px 0 8px}
.kpi{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px}
.kpi b{font-family:Poppins;font-size:26px;color:var(--navy);display:block}
.kpi span{color:var(--mut);font-size:12.5px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px}
.card h3{font-size:16px;margin-bottom:8px}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:13.5px}
th,td{text-align:left;padding:9px 11px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:#fbfcfe;font-family:Poppins;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--mut);cursor:default}
tr:last-child td{border-bottom:none}
td.num,th.num{text-align:center}
.badge{display:inline-block;padding:2px 9px;border-radius:999px;font-size:11.5px;font-weight:700;font-family:Poppins;white-space:nowrap}
.T1,.A-list{background:var(--t1b);color:var(--t1)} .T2,.Strong{background:var(--t2b);color:var(--t2)}
.T3{background:var(--t3b);color:var(--t3)} .T4,.Build{background:var(--t4b);color:var(--t4)}
.aw{font-family:'IBM Plex Mono';font-weight:500;padding:1px 7px;border-radius:6px;font-size:12px}
.aw5,.aw4{background:var(--t1b);color:var(--t1)} .aw3{background:var(--t4b);color:var(--t4)} .aw2{background:var(--t3b);color:var(--t3)}
.ai{background:var(--t2b);color:var(--t2);font-size:10.5px;padding:1px 6px;border-radius:5px;font-weight:700;font-family:Poppins}
.flag{color:#9a6a00;font-size:12.5px}
.controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:4px 0 12px}
.controls input,.controls select{font:inherit;font-size:13.5px;padding:7px 10px;border:1px solid var(--line);border-radius:9px;background:#fff}
.pill{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;font-family:Lato}
.pill.on{background:var(--navy);color:#fff;border-color:var(--navy)}
.note{background:#fff7e6;border:1px solid #f0d9a8;color:#7a5800;padding:12px 14px;border-radius:10px;font-size:13.5px;margin:12px 0}
.note.blue{background:var(--t2b);border-color:#bcd0f5;color:#1a3a8a}
.note.green{background:var(--t1b);border-color:#bfe6cd;color:#0a5a2c}
.msg{background:var(--navy);color:#e7eefc;border-radius:12px;padding:20px;font-size:14.5px;line-height:1.7}
.msg .ph{color:#7fd4ff}
.scroll{max-height:620px;overflow:auto;border-radius:12px;border:1px solid var(--line)}
.scroll table{border:none;border-radius:0}
.scroll thead th{position:sticky;top:0}
small.src{color:var(--mut);font-size:12px;display:block;margin-top:8px}
footer{padding:30px 0;color:var(--mut);font-size:12.5px}
@media(max-width:780px){.kpis{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}header h1{font-size:26px}}
</style></head>
<body>
<header><div class="wrap">
<div class="eyebrow" style="color:#7fb0ff">Product School · CPO Strategy</div>
<h1>Instructor Sourcing Strategy</h1>
<p>How we identify, rank, and recruit best-in-class instructors from the product companies people most admire — with a named outreach shortlist from the existing network.</p>
<div class="tagrow"><span id="t-us"></span><span id="t-eu"></span><span id="t-c"></span><span id="t-a"></span><span>Confidential — internal</span></div>
</div></header>
<nav><div class="wrap">
<a href="#framework">Framework</a><a href="#us">Company ranking</a><a href="#eu">Europe</a>
<a href="#gaps">Gaps</a><a href="#candidates">Candidates</a><a href="#outreach">Outreach</a>
</div></nav>

<section id="framework"><div class="wrap">
<div class="eyebrow">01 — The framework</div>
<h2>How we score a company — and gate on brand</h2>
<p class="lead">Two questions, kept separate. <b>Composite</b> measures product-culture / instructor quality (five 1–5 dimensions). <b>Awareness</b> measures whether product people actually know and admire the brand — used as a gate, because a great product org nobody admires doesn't sell a syllabus.</p>
<div class="grid2">
<div class="card"><h3>Company rubric — 5 dimensions</h3>
<table><tbody>
<tr><td><b>Craft</b></td><td>Maturity &amp; depth of PM/product discipline</td></tr>
<tr><td><b>Prestige</b></td><td>Outcome track record + brand pull for learners</td></tr>
<tr><td><b>Bench</b></td><td>Density &amp; seniority of the PM org to recruit from</td></tr>
<tr><td><b>AI</b></td><td>Curriculum relevance &amp; AI-nativeness</td></tr>
<tr><td><b>Recruit</b></td><td>Willingness / ability to moonlight as instructors</td></tr>
</tbody></table>
<div class="note">Awareness gate (1–5): <b>5</b> globally iconic · <b>4</b> well-known &amp; admired · <b>3</b> regional/niche · <b>2</b> insiders only. Default headline bar = <b>≥4</b>.</div>
</div>
<div class="card"><h3>Instructor selection rubric</h3>
<table><tbody>
<tr><td><b>Operating depth</b></td><td>Personally shipped real products at scale</td></tr>
<tr><td><b>Teaching signal</b></td><td>Talks, writing, mentoring — clarity over seniority</td></tr>
<tr><td><b>Curriculum fit</b></td><td>Maps to a live PS track; fills a roster gap</td></tr>
<tr><td><b>Brand pull</b></td><td>Name on the syllabus helps a learner choose PS</td></tr>
<tr><td><b>Availability</b></td><td>Bandwidth + employer stance on moonlighting</td></tr>
<tr><td><b>Perspective mix</b></td><td>Diversity of stage, geography, domain</td></tr>
</tbody></table>
</div></div>
</div></section>

<section id="us"><div class="wrap">
<div class="eyebrow">02 — Company ranking</div>
<h2>Approved companies, scored &amp; gated</h2>
<p class="lead">All approved companies on the Balanced lens, sorted by composite. Awareness is shown separately; rows below the ≥4 bar are credible for niche/track slots but not headliners. Flags mark watch-outs.</p>
<div class="kpis" id="us-kpis"></div>
<div class="scroll"><table id="us-tbl"><thead><tr>
<th class="num">#</th><th>Company</th><th>Type</th><th>Region</th><th class="num">Awareness</th>
<th class="num">C·P·B·A·R</th><th class="num">Culture</th><th>Tier</th></tr></thead><tbody></tbody></table></div>
<small class="src">Composite = weighted 5-dim average (Balanced lens), 0–100. Scores are informed judgment for debate.</small>
<div class="note" id="us-flags" style="margin-top:14px"></div>
</div></section>

<section id="eu"><div class="wrap">
<div class="eyebrow">03 — Europe</div>
<h2>Europe's top product-led companies</h2>
<p class="lead">Europe's real strength is fintech, B2B SaaS and experimentation-driven consumer. Net-new recommendations are marked "add"; ones already on your list are marked "on list". Under the cautious awareness bar (≥4), the defensible European set is tight.</p>
<div class="note green"><b>Pass the brand bar (≥4):</b> <span id="eu-pass"></span></div>
<div class="scroll"><table id="eu-tbl"><thead><tr>
<th class="num">#</th><th>Company</th><th>Category</th><th>Product-culture signal</th>
<th class="num">Aware</th><th class="num">Culture</th><th>Tier</th><th>List</th></tr></thead><tbody></tbody></table></div>
</div></section>

<section id="gaps"><div class="wrap">
<div class="eyebrow">04 — Gaps</div>
<h2>Strong product-led companies missing from the list</h2>
<div class="note blue"><b>Biggest single omission: Booking.com</b> — Amsterdam-HQ'd, fintech-grade experimentation culture, arguably Europe's deepest consumer-PM bench.</div>
<table><thead><tr><th>Company</th><th>Region</th><th>Why add it</th><th>Category</th></tr></thead><tbody>
<tr><td><b>Booking.com</b></td><td>EU (NL)</td><td>Europe's deepest consumer-PM bench; experimentation powerhouse</td><td>Consumer / Marketplace</td></tr>
<tr><td><b>Adyen</b></td><td>EU (NL)</td><td>World-class payments platform; elite B2B/fintech craft</td><td>Fintech / B2B</td></tr>
<tr><td><b>Klarna</b></td><td>EU (SE)</td><td>Consumer fintech at scale + aggressive AI-product story</td><td>Fintech / AI</td></tr>
<tr><td><b>Wise</b></td><td>EU (UK)</td><td>Transparent, mission-led fintech; mature growth + B2B</td><td>Fintech</td></tr>
<tr><td><b>Miro</b></td><td>EU (NL)</td><td>Collaboration SaaS PLG craft — peers with Figma/Notion</td><td>B2B SaaS</td></tr>
<tr><td><b>Atlassian</b></td><td>US/EU</td><td>Deep B2B/platform bench; textbook enterprise PLG</td><td>B2B SaaS</td></tr>
<tr><td><b>Intuit</b></td><td>US/EU</td><td>Famous for product-discovery craft</td><td>Fintech / B2B</td></tr>
<tr><td><b>Canva</b></td><td>US-strong (AU)</td><td>Design + AI at consumer scale; exceptional PLG</td><td>Consumer / B2B</td></tr>
<tr><td><b>Mistral AI</b></td><td>EU (FR)</td><td>Europe's frontier-AI flag-carrier; AI-track credibility</td><td>AI-native</td></tr>
</tbody></table>
</div></section>

<section id="candidates"><div class="wrap">
<div class="eyebrow">05 — Named candidates</div>
<h2>Instructor candidates from the network</h2>
<p class="lead">Product-role people in Dejan's LinkedIn connections at strategic companies, prioritized by seniority &times; brand admiration — with anyone already on the current Product School roster removed, so this is a net-new outreach list. Click a name to open their profile. Titles are as-of the Jun 2026 export — verify current role before outreach.</p>
<div class="note green" id="excl-note"></div>
<div class="kpis" id="c-kpis"></div>
<h3 style="margin:18px 0 8px;font-size:16px">A-list — start here</h3>
<table id="alist-tbl"><thead><tr><th>Name</th><th>Company</th><th>Role (as of export)</th><th>Level</th><th>Focus</th></tr></thead><tbody></tbody></table>
<h3 style="margin:24px 0 8px;font-size:16px">Full candidate pool</h3>
<div class="controls">
<input id="q" type="search" placeholder="Search name / company / role…" style="min-width:240px">
<select id="lvl"><option value="1">All (PM+)</option><option value="2" selected>Senior PM+</option><option value="3">Lead / GPM+</option><option value="4">Director+</option></select>
<select id="gate"><option value="4">Admired brands (≥4)</option><option value="3" selected>Known brands (≥3)</option><option value="0">All brands</option></select>
<button class="pill" id="aionly">AI-focused only</button>
<span id="count" style="color:var(--mut);font-size:13px"></span>
</div>
<div class="scroll"><table id="c-tbl"><thead><tr>
<th>Name</th><th>Company</th><th>Role</th><th>Level</th><th>Focus</th><th>Connected</th><th>Priority</th></tr></thead><tbody></tbody></table></div>
<small class="src">Priority = seniority (weighted) + brand admiration + AI relevance. Only 1 of the connections had an email in the export — outreach is via LinkedIn.</small>
</div></section>

<section id="outreach"><div class="wrap">
<div class="eyebrow">06 — Outreach</div>
<h2>Message &amp; sequencing</h2>
<div class="grid2">
<div>
<h3 style="font-size:16px;margin-bottom:10px">LinkedIn message template</h3>
<div class="msg">Hi <span class="ph">[First]</span> — I've just taken on the CPO role at Product School, where we're building a faculty of best-in-class instructors from the companies product people most admire. Your work on <span class="ph">[specific area / product]</span> at <span class="ph">[Company]</span> is exactly the kind of craft our learners want to learn from.<br><br>Would you be open to a short call to explore teaching a cohort or guest session? It's paid, flexible, and a strong addition to your profile. No pressure if the timing isn't right — would love to at least reconnect.</div>
</div>
<div>
<h3 style="font-size:16px;margin-bottom:10px">Suggested sequencing</h3>
<div class="card">
<p style="margin:0 0 10px"><b>1 · This week —</b> personally message the A-list (warm, specific, one product detail each).</p>
<p style="margin:0 0 10px"><b>2 · Next —</b> batch the Lead/GPM+ "Strong" tier, segmented by track (AI, growth, fintech, B2B).</p>
<p style="margin:0 0 10px"><b>3 · Ongoing —</b> keep the "Build" tier for future cohorts; ask every A-lister "who else should I talk to?" to reach 2nd-degree.</p>
<div class="note">Reality check: the 1st-degree network skews mid-level at a few giants. A roster of admired-brand instructors at scale needs 2nd-degree intros or a sourcing tool.</div>
</div>
</div>
</div>
</div></section>

<footer><div class="wrap">Product School · Instructor Sourcing Strategy · Generated from internal analysis · Confidential</div></footer>

<script>
const DATA = /*DATA*/;
const el = (t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const awSpan = a=>`<span class="aw aw${a}">${a}/5</span>`;
const tierBadge = t=>`<span class="badge ${t}">${t}</span>`;

// header tags + kpis
document.getElementById('t-us').textContent = DATA.stats.us+" approved companies";
document.getElementById('t-eu').textContent = DATA.stats.eu+" European companies";
document.getElementById('t-c').textContent = DATA.stats.cands+" named candidates";
document.getElementById('t-a').textContent = DATA.stats.alist+" A-list targets";

function kpis(id, items){const w=document.getElementById(id);items.forEach(([v,l])=>{const k=el('div','kpi');k.innerHTML=`<b>${v}</b><span>${l}</span>`;w.appendChild(k);});}
const usPass = DATA.US.filter(c=>c.awareness>=4).length;
kpis('us-kpis',[[DATA.US.length,'Companies scored'],[usPass,'Pass brand bar (≥4)'],[DATA.US.filter(c=>c.tier=='T1').length,'Tier 1 culture'],[DATA.US.filter(c=>c.flag).length,'Flagged'],[DATA.EU.length,'EU evaluated']]);

// US table
const ub=document.querySelector('#us-tbl tbody');
DATA.US.forEach((c,i)=>{const tr=el('tr');
 tr.innerHTML=`<td class="num">${i+1}</td>
 <td><b>${c.name}</b>${c.flag?' <span class="flag" title="'+c.flag.replace(/"/g,'')+'">⚑</span>':''}</td>
 <td style="color:var(--mut);font-size:12.5px">${c.type}${c.origin?' · '+c.origin:''}</td>
 <td>${c.region}</td><td class="num">${awSpan(c.awareness)}</td>
 <td class="num" style="font-family:'IBM Plex Mono';font-size:12px">${c.craft}·${c.prestige}·${c.talent}·${c.ai}·${c.recruit}</td>
 <td class="num"><b>${c.score}</b></td><td>${tierBadge(c.tier)}</td>`;
 ub.appendChild(tr);});
const flags=DATA.US.filter(c=>c.flag);
document.getElementById('us-flags').innerHTML='<b>Watch-outs:</b> '+flags.map(c=>'<b>'+c.name+'</b> — '+c.flag).join(' &nbsp;·&nbsp; ');

// EU
document.getElementById('eu-pass').textContent = DATA.EU.filter(c=>c.awareness>=4).map(c=>c.name).join(' · ');
const eb=document.querySelector('#eu-tbl tbody');
DATA.EU.forEach((c,i)=>{const tr=el('tr');
 tr.innerHTML=`<td class="num">${i+1}</td><td><b>${c.name}</b> <span style="color:var(--mut);font-size:12px">${c.country}</span></td>
 <td style="font-size:12.5px">${c.category}</td><td style="color:var(--mut);font-size:12.5px">${c.signal}</td>
 <td class="num">${awSpan(c.awareness)}</td><td class="num"><b>${c.score}</b></td><td>${tierBadge(c.tier)}</td>
 <td><span class="badge ${c.onList?'T1':'T2'}">${c.onList?'on list':'add'}</span></td>`;
 eb.appendChild(tr);});

// exclusion note — existing instructors filtered out of the outreach pool
(function(){const n=document.getElementById('excl-note');
 const removed=DATA.excluded||[]; const existing=DATA.existing||[];
 n.innerHTML='<b>Existing instructors excluded ('+existing.length+' on the current roster):</b> '
  + (removed.length
     ? removed.length+' overlapped your network and were removed — '+removed.join(', ')+'.'
     : 'none overlapped this network shortlist, so every candidate below is net-new.')
  + ' <span style="color:var(--mut)">Filtered roster: '+existing.join(' · ')+'</span>';})();

// candidates kpis
kpis('c-kpis',[[DATA.CANDS.length,'Candidates'],[DATA.stats.alist,'A-list'],[DATA.CANDS.filter(c=>c.ptier=='Strong').length,'Strong'],[DATA.stats.cos,'Companies'],[DATA.CANDS.filter(c=>c.ai).length,'AI-focused']]);

// A-list
const ab=document.querySelector('#alist-tbl tbody');
DATA.CANDS.filter(c=>c.ptier=='A-list').forEach(c=>{const tr=el('tr');
 tr.innerHTML=`<td><a href="${c.url}" target="_blank" rel="noopener">${c.n}</a></td>
 <td><b>${c.co}</b> ${awSpan(c.aw)}</td><td>${c.role}</td><td>${c.level}</td><td class="num">${c.ai?'<span class="ai">AI</span>':''}</td>`;
 ab.appendChild(tr);});

// full filterable
const cb=document.querySelector('#c-tbl tbody'); let aiOnly=false;
function render(){const q=document.getElementById('q').value.toLowerCase();
 const lvl=+document.getElementById('lvl').value; const gate=+document.getElementById('gate').value;
 cb.innerHTML=''; let n=0;
 DATA.CANDS.forEach(c=>{ if(c.sen<lvl||c.aw<gate||(aiOnly&&!c.ai)) return;
  if(q&&!(c.n+c.co+c.role).toLowerCase().includes(q)) return; n++;
  const tr=el('tr');
  tr.innerHTML=`<td><a href="${c.url}" target="_blank" rel="noopener">${c.n}</a></td>
  <td>${c.co} ${awSpan(c.aw)}</td><td style="font-size:12.5px">${c.role}</td><td>${c.level}</td>
  <td class="num">${c.ai?'<span class="ai">AI</span>':''}</td><td style="color:var(--mut);font-size:12px">${c.on}</td>
  <td>${tierBadge(c.ptier)}</td>`; cb.appendChild(tr);});
 document.getElementById('count').textContent=n+' shown';}
['q','lvl','gate'].forEach(id=>document.getElementById(id).addEventListener('input',render));
document.getElementById('aionly').addEventListener('click',function(){aiOnly=!aiOnly;this.classList.toggle('on',aiOnly);render();});
render();
</script>
</body></html>"""

out = HTML.replace("/*DATA*/", json.dumps(data, ensure_ascii=False))
path = os.path.join(REPO, "instructor-sourcing-report.html")
open(path, "w", encoding="utf-8").write(out)
print("WROTE", path, len(out), "bytes")
print("US", len(US), "EU", len(EU), "CANDS", len(CANDS), "A-list", data["stats"]["alist"])
