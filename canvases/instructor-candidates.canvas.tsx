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
  Link,
  Checkbox,
  BarChart,
  useCanvasState,
} from "cursor/canvas";

// ----------------------------------------------------------------------------
// Named instructor candidates sourced from Dejan's LinkedIn connections export
// (3,051 connections -> 90 product-role people at strategic target companies).
// Titles are AS-OF the export and may be stale — verify current role before
// reaching out. Only 1 email was present in the export, so outreach is via the
// LinkedIn profile links below.
// ----------------------------------------------------------------------------

type Cand = { n: string; co: string; role: string; url: string; on: string; sen: number };

const CANDIDATES: Cand[] = [
  { n: "Ali Khalid Rana", co: "Bolt", role: "Senior Vice President of Product", url: "https://www.linkedin.com/in/alikhalidrana", on: "31 Jan 2024", sen: 5 },
  { n: "Julia Markhadaeva", co: "Canva", role: "Head of Product, Video", url: "https://www.linkedin.com/in/julia-markhadaeva", on: "12 Feb 2020", sen: 4 },
  { n: "Sangeeta Kulkarni", co: "Microsoft", role: "Product Leader (Senior Director of Product)", url: "https://www.linkedin.com/in/sangeeta-kulkarni-a0440a6", on: "07 Dec 2023", sen: 4 },
  { n: "Eileen Tang", co: "Miro", role: "Head of Product, Canvas Modes", url: "https://www.linkedin.com/in/tang-eileen", on: "18 Aug 2021", sen: 4 },
  { n: "Manjeet Singh", co: "Slack / Salesforce", role: "Sr. Director of Product Management, Agentforce (Agent Builder, Evals, Observability, RL, GTM)", url: "https://www.linkedin.com/in/manjeetmba", on: "15 Feb 2026", sen: 4 },
  { n: "Mohit Jitani", co: "Spotify", role: "Product Director", url: "https://www.linkedin.com/in/mohit-jitani-8490565a", on: "04 Jun 2026", sen: 4 },
  { n: "Luis Caceres", co: "Spotify", role: "Product Director", url: "https://www.linkedin.com/in/luis-m-caceres", on: "05 Jun 2024", sen: 4 },
  { n: "Natnael Mehari", co: "Spotify", role: "Product Director", url: "https://www.linkedin.com/in/natemehari", on: "01 Nov 2022", sen: 4 },
  { n: "Anik Shah", co: "Amazon", role: "AI Product Lead, Alexa+", url: "https://www.linkedin.com/in/anik-shah", on: "03 Apr 2026", sen: 3 },
  { n: "Rebecca Gadzuk", co: "Datadog", role: "Group Product Manager", url: "https://www.linkedin.com/in/rebeccagadzuk", on: "31 Jan 2024", sen: 3 },
  { n: "Shailee Patel", co: "Google / Alphabet", role: "Product Lead", url: "https://www.linkedin.com/in/shailee26", on: "20 Feb 2026", sen: 3 },
  { n: "Ruhaab Markas", co: "Google / Alphabet", role: "Group Product Manager, Generative AI / Agents", url: "https://www.linkedin.com/in/ruhaab", on: "26 Nov 2025", sen: 3 },
  { n: "Priyanka Singla, CSPO", co: "Google / Alphabet", role: "Global Product Lead", url: "https://www.linkedin.com/in/priyanka--singla", on: "10 Aug 2025", sen: 3 },
  { n: "Anudeep Singh", co: "Microsoft", role: "Principal Product Manager - M365 Copilot/Agentic AI", url: "https://www.linkedin.com/in/anudeep-singh-748717a", on: "02 Oct 2024", sen: 3 },
  { n: "Roman Mazur", co: "Miro", role: "Lead Product Manager", url: "https://www.linkedin.com/in/roman-mazurpm", on: "04 Jun 2025", sen: 3 },
  { n: "Laura Seach", co: "Miro", role: "Group Product Manager, Intelligent Workflows", url: "https://www.linkedin.com/in/laura-seach", on: "13 Nov 2020", sen: 3 },
  { n: "Isabell Struver", co: "N26", role: "Product Lead", url: "https://www.linkedin.com/in/isabellstruever", on: "06 Apr 2021", sen: 3 },
  { n: "Stefan Avesand", co: "Spotify", role: "Group Product Manager / Principal Product Manager", url: "https://www.linkedin.com/in/stefan-avesand-b454731", on: "19 Aug 2023", sen: 3 },
  { n: "Alexander Bouzi", co: "Spotify", role: "Product Lead", url: "https://www.linkedin.com/in/alexander-bouzi-86586946", on: "29 Aug 2022", sen: 3 },
  { n: "Taylor Mendel", co: "Spotify", role: "Group Product Manager, Financial Engineering", url: "https://www.linkedin.com/in/taylor-mendel", on: "09 Jun 2022", sen: 3 },
  { n: "Ximena Araneda", co: "Spotify", role: "Group Product Manager", url: "https://www.linkedin.com/in/ximenaaraneda", on: "18 Aug 2021", sen: 3 },
  { n: "Rafal Dziedzic", co: "Spotify", role: "Group Product Manager - Revenue Engineering", url: "https://www.linkedin.com/in/rafaldziedzic", on: "03 Aug 2021", sen: 3 },
  { n: "Kateryna Glushchuk", co: "Spotify", role: "Principal Product Manager, Subscriptions", url: "https://www.linkedin.com/in/katerynaglushchuk", on: "27 Jul 2021", sen: 3 },
  { n: "Victoria K", co: "Zalando", role: "Principal Product Manager", url: "https://www.linkedin.com/in/victoria-k-247558ba", on: "05 Jul 2024", sen: 3 },
  { n: "Serhij Khrulov", co: "Zalando", role: "Principal Product Manager", url: "https://www.linkedin.com/in/khrulov", on: "02 Dec 2022", sen: 3 },
  { n: "Zack Hawasli", co: "Airbnb", role: "Senior Product Manager", url: "https://www.linkedin.com/in/zack-hawasli", on: "27 Mar 2026", sen: 2 },
  { n: "Dishi Arora", co: "Amazon", role: "Senior Product Manager - Seller Experience", url: "https://www.linkedin.com/in/dishiarora", on: "20 Apr 2026", sen: 2 },
  { n: "Swapnil Kumar", co: "Amazon", role: "Senior Product Manager Technical MBA Intern", url: "https://www.linkedin.com/in/swapnil-kumar1", on: "04 Dec 2025", sen: 2 },
  { n: "Rijul Sarin", co: "Amazon", role: "Senior Product Manager", url: "https://www.linkedin.com/in/rijulsarin", on: "28 Jul 2025", sen: 2 },
  { n: "Nidhi Jagadeesha", co: "Amazon", role: "Senior Product Manager", url: "https://www.linkedin.com/in/nidhi-jagadeesha", on: "03 Feb 2025", sen: 2 },
  { n: "Abhishek Kumar", co: "Amazon", role: "Senior Product Manager (Tech)", url: "https://www.linkedin.com/in/abhiksk", on: "25 Dec 2024", sen: 2 },
  { n: "Eric Young", co: "Amazon", role: "Senior Product Manager", url: "https://www.linkedin.com/in/ericyoung3", on: "05 Aug 2024", sen: 2 },
  { n: "Prateek Jajoo, CFA", co: "Amazon", role: "Senior Product Manager (Technical)", url: "https://www.linkedin.com/in/prateek-jajoo-cfa", on: "19 Mar 2023", sen: 2 },
  { n: "Chad Gabriel", co: "Amazon", role: "Senior Product Manager - Technical", url: "https://www.linkedin.com/in/chadgabriel", on: "09 Feb 2021", sen: 2 },
  { n: "Suhas Pirankar", co: "Apple", role: "Senior Product Manager (NPI, Apple Online Store, Apple Store App)", url: "https://www.linkedin.com/in/suhaspirankar", on: "13 Nov 2025", sen: 2 },
  { n: "Ramyatanuja A", co: "Booking.com", role: "Senior Product Manager", url: "https://www.linkedin.com/in/ramya-tanuja-295807b3", on: "25 Dec 2024", sen: 2 },
  { n: "Gianna Brachetti-Truskawa", co: "DeepL", role: "Senior Product Manager Search, CMS", url: "https://www.linkedin.com/in/gianna-brachetti-truskawa", on: "28 Nov 2024", sen: 2 },
  { n: "Akhilesh Shukla", co: "Microsoft", role: "Senior Product Manager | M365 Platform", url: "https://www.linkedin.com/in/akhii", on: "28 May 2026", sen: 2 },
  { n: "Chinmaya Gupta", co: "Microsoft", role: "Senior Product Manager", url: "https://www.linkedin.com/in/chinmayagupta", on: "29 Dec 2025", sen: 2 },
  { n: "Sparsh Goyal", co: "Microsoft", role: "Senior Product Manager", url: "https://www.linkedin.com/in/sparshgoyal02", on: "04 Aug 2025", sen: 2 },
  { n: "Vaibhav Nitin Patil", co: "Microsoft", role: "Senior Product Manager", url: "https://www.linkedin.com/in/vaibhavnitinpatil", on: "02 Aug 2025", sen: 2 },
  { n: "Manikanta Toram", co: "Microsoft", role: "Senior Product Manager - Contract", url: "https://www.linkedin.com/in/manikanta-toram-45377a103", on: "10 Dec 2024", sen: 2 },
  { n: "Mohamed Adel Sohel", co: "Microsoft", role: "Senior Product Manager", url: "https://www.linkedin.com/in/mohamed-adel-sohel-7732a0a3", on: "09 Sep 2024", sen: 2 },
  { n: "SwaroopaRani Mandlem", co: "Slack / Salesforce", role: "Senior Product Manager - Agentforce & AI", url: "https://www.linkedin.com/in/reachroopa", on: "21 May 2026", sen: 2 },
  { n: "Vikrant Shukla", co: "Slack / Salesforce", role: "Senior Product Manager", url: "https://www.linkedin.com/in/vikrant-shuklaa", on: "16 Mar 2026", sen: 2 },
  { n: "Ayden Galeh", co: "Spotify", role: "Senior Product Manager - Live Music, In-App Experience", url: "https://www.linkedin.com/in/aydengaleh", on: "15 Aug 2022", sen: 2 },
  { n: "Taras Yarosevych", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/taras-yarosevych", on: "27 Jul 2022", sen: 2 },
  { n: "Pablo Molero Salvatierra", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/pablo-molero-salvatierra-4215564a", on: "20 Jun 2022", sen: 2 },
  { n: "Luke Frake", co: "Spotify", role: "Senior Product Manager - Growth", url: "https://www.linkedin.com/in/luke-frake", on: "10 Jun 2022", sen: 2 },
  { n: "Weilun Zhong", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/weilun-zhong-a91b722a", on: "20 May 2022", sen: 2 },
  { n: "Samuel Erdtman", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/samuel-erdtman", on: "19 Apr 2022", sen: 2 },
  { n: "Derrick Calloway", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/derrickcalloway", on: "11 Mar 2022", sen: 2 },
  { n: "Jason Walker", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/walkerjason", on: "26 Jan 2022", sen: 2 },
  { n: "Blair Eytel", co: "Spotify", role: "Senior Product Manager - Personalization Home", url: "https://www.linkedin.com/in/blair-eytel-26208416", on: "17 Jan 2022", sen: 2 },
  { n: "Stephan Blum", co: "Spotify", role: "Senior Product Manager", url: "https://www.linkedin.com/in/stephan-blum", on: "17 Sep 2021", sen: 2 },
  { n: "Christel Simons", co: "Spotify", role: "Senior Product Manager, Content Platform", url: "https://www.linkedin.com/in/christelsimons", on: "02 Oct 2014", sen: 2 },
  { n: "Prafull Goel", co: "Tesla", role: "Senior Product Manager", url: "https://www.linkedin.com/in/prafullgoel3594", on: "01 Jul 2025", sen: 2 },
  { n: "Gabriela Andreev", co: "Uber", role: "Senior Product Manager", url: "https://www.linkedin.com/in/gabriela-y-andreev", on: "01 May 2024", sen: 2 },
  { n: "Vinay Yadav", co: "Uber", role: "Senior Product Manager", url: "https://www.linkedin.com/in/vinayky", on: "15 Aug 2023", sen: 2 },
  { n: "Alexander Neuhofer", co: "Zalando", role: "Senior Product Manager", url: "https://www.linkedin.com/in/alexneuhofer", on: "22 Feb 2025", sen: 2 },
  { n: "Saidhasan Pulodi", co: "Zalando", role: "Senior Product Manager", url: "https://www.linkedin.com/in/pulodis", on: "16 Jul 2024", sen: 2 },
  { n: "Sara Soleymani", co: "Adobe", role: "GenAI Product Manager", url: "https://www.linkedin.com/in/sarasoleymani", on: "24 Nov 2025", sen: 1 },
  { n: "Piriyadharshan Ravi", co: "Amazon", role: "Product Manager", url: "https://www.linkedin.com/in/piriyadharshanravi", on: "08 Jun 2026", sen: 1 },
  { n: "Karthikeyan Manikam", co: "Amazon", role: "Senior Technical Product Manager", url: "https://www.linkedin.com/in/livewithkarthik", on: "11 Dec 2025", sen: 1 },
  { n: "Atul Agrawal", co: "Amazon", role: "Senior Technical Product Manager", url: "https://www.linkedin.com/in/atulagrawal25", on: "28 Nov 2025", sen: 1 },
  { n: "Sneha Kataria", co: "Amazon", role: "Product Manager", url: "https://www.linkedin.com/in/snehakataria", on: "28 Jul 2025", sen: 1 },
  { n: "Neetika Jain", co: "Coinbase", role: "Manager, Enterprise Product Management", url: "https://www.linkedin.com/in/neetikajn", on: "05 May 2026", sen: 1 },
  { n: "Jaspreet Singh", co: "Google / Alphabet", role: "Product Manager", url: "https://www.linkedin.com/in/jaspreetsingha", on: "24 Nov 2025", sen: 1 },
  { n: "Sriharsha Ainampudi", co: "Google / Alphabet", role: "Product Manager", url: "https://www.linkedin.com/in/asriharsha", on: "01 Nov 2025", sen: 1 },
  { n: "Ushita Palande Shah", co: "Google / Alphabet", role: "Product Manager", url: "https://www.linkedin.com/in/ushita-palande", on: "22 Oct 2024", sen: 1 },
  { n: "Manmeet Singh", co: "Google / Alphabet", role: "Product Manager II, Partner Innovation", url: "https://www.linkedin.com/in/manmeetsingh11", on: "12 Dec 2023", sen: 1 },
  { n: "Luke Ingoldsby", co: "Google / Alphabet", role: "Product Manager", url: "https://www.linkedin.com/in/lukeingoldsby", on: "25 Feb 2021", sen: 1 },
  { n: "Palak Garg", co: "Meta", role: "Product Manager", url: "https://www.linkedin.com/in/palakgarg00", on: "15 Jun 2025", sen: 1 },
  { n: "Jithin Kumar", co: "Microsoft", role: "Product Manager - Agent Extensibility", url: "https://www.linkedin.com/in/jithin-kumar", on: "30 Apr 2026", sen: 1 },
  { n: "Aditi Agrawal", co: "Microsoft", role: "Product Manager II", url: "https://www.linkedin.com/in/aditiiiagrawal", on: "16 Mar 2026", sen: 1 },
  { n: "Danyal Bukhari", co: "Microsoft", role: "Product Manager II", url: "https://www.linkedin.com/in/danyal-bukhari", on: "19 Jan 2026", sen: 1 },
  { n: "Romina Jately", co: "Microsoft", role: "Product Manager", url: "https://www.linkedin.com/in/romina-jately-1b404b212", on: "04 Dec 2025", sen: 1 },
  { n: "Eddie Adarsh Udassi", co: "Microsoft", role: "Product Manager III", url: "https://www.linkedin.com/in/eddieudassi", on: "15 Jun 2025", sen: 1 },
  { n: "Shubham Roy", co: "Microsoft", role: "Technical Product Manager II - Xbox, Data & AI", url: "https://www.linkedin.com/in/-roy", on: "17 Jan 2022", sen: 1 },
  { n: "Victoria Pham", co: "Netflix", role: "Product Manager, Ads Platform Finance/Billing", url: "https://www.linkedin.com/in/victoria-hpham", on: "13 Jan 2025", sen: 1 },
  { n: "Gaurav Garg", co: "Slack / Salesforce", role: "Senior Manager of Product Management", url: "https://www.linkedin.com/in/gaurav-garg-9b2b298", on: "16 Oct 2025", sen: 1 },
  { n: "Vinisha Surayapalem", co: "Slack / Salesforce", role: "Product Manager Intern", url: "https://www.linkedin.com/in/vinishasurayapalem", on: "26 Jul 2024", sen: 1 },
  { n: "Vinit Shah", co: "Spotify", role: "Product Manager", url: "https://www.linkedin.com/in/vinit-shah", on: "18 Sep 2025", sen: 1 },
  { n: "Lauren Hodge", co: "Spotify", role: "Product Manager", url: "https://www.linkedin.com/in/laureneh20", on: "29 Sep 2023", sen: 1 },
  { n: "Carlotta Balboni", co: "Spotify", role: "Product Manager", url: "https://www.linkedin.com/in/carlottabalboni", on: "01 Jun 2023", sen: 1 },
  { n: "Drew Wendel", co: "Spotify", role: "Product Manager II - Financial Engineering", url: "https://www.linkedin.com/in/drew-wendel-04b72a129", on: "18 Jan 2023", sen: 1 },
  { n: "Mimi Sergent-Leventhal", co: "Spotify", role: "Product Manager II - Live Music", url: "https://www.linkedin.com/in/mimi-sergent-leventhal-b8b343145", on: "18 Nov 2022", sen: 1 },
  { n: "Oscar Tengwall", co: "Spotify", role: "Product Manager", url: "https://www.linkedin.com/in/oscartengwall", on: "11 May 2022", sen: 1 },
  { n: "Elena Walker", co: "Spotify", role: "Product Manager II - User Platform", url: "https://www.linkedin.com/in/elenawalkerb", on: "17 Aug 2021", sen: 1 },
  { n: "Joe Kelly", co: "Spotify", role: "Product Manager", url: "https://www.linkedin.com/in/joe-kelly-tho", on: "18 Apr 2021", sen: 1 },
  // --- Batch 2: widened scan (more admired cos + recognizable enterprise brands) ---
  { n: "Alexandra Darbyshire", co: "JPMorgan Chase", role: "VP Product Manager", url: "https://www.linkedin.com/in/alexandra-darbyshire-137a7b62", on: "17 Mar 2026", sen: 5 },
  { n: "Chani Modi", co: "Mastercard", role: "Vice President of Product Management", url: "https://www.linkedin.com/in/chanimodi", on: "24 Nov 2025", sen: 5 },
  { n: "Varun Gupta", co: "JPMorgan Chase", role: "AVP Product Manager, CCB Digital Payments", url: "https://www.linkedin.com/in/varunguptta", on: "18 Aug 2025", sen: 5 },
  { n: "Kassandra Pierre", co: "JPMorgan Chase", role: "VP, Product Intake & Delivery - Embedded Finance & Solutions", url: "https://www.linkedin.com/in/kassandrapierre340", on: "05 Jul 2024", sen: 5 },
  { n: "Swetha Dhamodharan", co: "Snap", role: "Senior Director of Product Management", url: "https://www.linkedin.com/in/swetha-dhamodharan-3389724b", on: "02 Apr 2022", sen: 4 },
  { n: "Ahmed Wafaey", co: "Delivery Hero", role: "Sr. Director of Product, Quick Commerce Growth", url: "https://www.linkedin.com/in/awafaey", on: "07 Oct 2024", sen: 4 },
  { n: "Salman Malik", co: "Expedia", role: "Director of Product Management", url: "https://www.linkedin.com/in/salmanmunirmalik", on: "12 May 2024", sen: 4 },
  { n: "Prasun Jadon", co: "Delivery Hero", role: "Director - Growth & Marketing", url: "https://www.linkedin.com/in/jadonprasun", on: "20 Apr 2022", sen: 4 },
  { n: "Neha Chopra", co: "Capital One", role: "Group Product Manager - AI/ML Decisioning Platforms", url: "https://www.linkedin.com/in/nehachopra2", on: "21 May 2026", sen: 3 },
  { n: "Ankur Gupta", co: "Walmart", role: "Lead Product Manager - AI-powered Global Customer Experience", url: "https://www.linkedin.com/in/ankur-gupta-88027116", on: "29 Dec 2025", sen: 3 },
  { n: "Divya Natarajan", co: "PayPal", role: "Lead Product Manager", url: "https://www.linkedin.com/in/divyanatarajan07", on: "30 Jul 2025", sen: 3 },
  { n: "Abolfazl Jafarzadehpour", co: "Delivery Hero", role: "Principal Product Manager", url: "https://www.linkedin.com/in/jafarzadehpour", on: "07 Apr 2025", sen: 3 },
  { n: "Shubham Thote", co: "ServiceNow", role: "Lead Product Manager", url: "https://www.linkedin.com/in/shubhamthote", on: "11 Aug 2024", sen: 3 },
  { n: "Vinoth Kumar Natesan", co: "Oracle", role: "Group Product Management, Strategy - SaaS Sovereign Cloud", url: "https://www.linkedin.com/in/vinothkumarns", on: "26 Apr 2024", sen: 3 },
  { n: "Rahul Lal", co: "Walmart", role: "Staff Product Manager", url: "https://www.linkedin.com/in/rahul-lal-909956144", on: "05 May 2026", sen: 3 },
  { n: "Santanu Shyam", co: "ServiceNow", role: "Staff Product Manager", url: "https://www.linkedin.com/in/santanu-shyam-605aa315", on: "13 Apr 2022", sen: 3 },
  { n: "Nilabrata Bera", co: "eBay", role: "Senior Product Manager", url: "https://www.linkedin.com/in/nil-bera", on: "02 Nov 2024", sen: 2 },
  { n: "Chintan Vaghela", co: "PayPal", role: "Senior Product Manager", url: "https://www.linkedin.com/in/chintan-vaghela", on: "03 Dec 2024", sen: 2 },
  { n: "Reece Banks", co: "Delivery Hero", role: "Senior Product Manager - Service AI Agents", url: "https://www.linkedin.com/in/reece-banks-5b0212142", on: "07 Dec 2023", sen: 2 },
  { n: "Siddharth Sawhney", co: "Walmart", role: "Senior Product Manager", url: "https://www.linkedin.com/in/siddharthsawhney", on: "30 Apr 2026", sen: 2 },
  { n: "Pooja Patil", co: "Mastercard", role: "Product Manager - Senior Specialist", url: "https://www.linkedin.com/in/patil-pooja12", on: "16 Jan 2026", sen: 2 },
  { n: "Corinna Cremin", co: "Spotify", role: "Senior Product Designer", url: "https://www.linkedin.com/in/corinna-cremin-97108931", on: "12 May 2026", sen: 2 },
];

// Company brand-awareness/admiration among PMs (matches the sourcing canvases).
const AW: Record<string, number> = {
  "Google / Alphabet": 5, "Meta": 5, "Amazon": 5, "Apple": 5, "Netflix": 5,
  "Uber": 5, "Airbnb": 5, "Spotify": 5, "Booking.com": 5,
  "Microsoft": 4, "Canva": 4, "Miro": 4, "Slack / Salesforce": 4, "DeepL": 4,
  "Adobe": 4, "Coinbase": 4, "Tesla": 4, "Snap": 4,
  "Bolt": 3, "Datadog": 3, "N26": 3, "Zalando": 3,
  // recognizable enterprise / finance / commerce brands — credible, not product-darlings
  "JPMorgan Chase": 3, "Mastercard": 3, "Capital One": 3, "Walmart": 3,
  "PayPal": 3, "eBay": 3, "Expedia": 3, "ServiceNow": 3, "Oracle": 3, "Delivery Hero": 3,
};

const SEN_LABEL: Record<number, string> = {
  5: "SVP / VP+", 4: "Head / Director", 3: "Lead / GPM / Principal", 2: "Senior PM", 1: "PM",
};

function isAI(role: string): boolean {
  return /\b(ai|genai|generative|copilot|agent|agentforce|agentic|llm|ml)\b|alexa\+/i.test(role);
}
function aw(co: string): number {
  return AW[co] ?? 2;
}
function priority(c: Cand): number {
  return c.sen * 12 + aw(c.co) * 8 + (isAI(c.role) ? 6 : 0);
}
function priTier(p: number): { label: string; tone: "success" | "info" | "neutral" } {
  if (p >= 78) return { label: "A-list", tone: "success" };
  if (p >= 55) return { label: "Strong", tone: "info" };
  return { label: "Build", tone: "neutral" };
}
function awTone(a: number): "success" | "neutral" | "warning" {
  if (a >= 4) return "success";
  if (a === 3) return "neutral";
  return "warning";
}

const SEN_FILTERS = [
  { id: "1", min: 1, label: "All (PM+)" },
  { id: "2", min: 2, label: "Senior PM+" },
  { id: "3", min: 3, label: "Lead / GPM+" },
  { id: "4", min: 4, label: "Director+" },
];
const GATES = [
  { id: "4", min: 4, label: "Admired brands (≥4)" },
  { id: "3", min: 3, label: "Known brands (≥3)" },
  { id: "0", min: 0, label: "All" },
];

export default function InstructorCandidates() {
  const [minSenId, setMinSenId] = useCanvasState<string>("cand-minsen", "2");
  const [gateId, setGateId] = useCanvasState<string>("cand-gate", "3");
  const [aiOnly, setAiOnly] = useCanvasState<boolean>("cand-aionly", false);
  const minSen = SEN_FILTERS.find((s) => s.id === minSenId) ?? SEN_FILTERS[1];
  const gate = GATES.find((g) => g.id === gateId) ?? GATES[1];

  const withPri = CANDIDATES.map((c) => ({ c, p: priority(c), ai: isAI(c.role), a: aw(c.co) }));

  const aList = withPri.filter((x) => x.p >= 78).sort((a, b) => b.p - a.p);

  const filtered = withPri
    .filter((x) => x.c.sen >= minSen.min && x.a >= gate.min && (!aiOnly || x.ai))
    .sort((a, b) => b.p - a.p || b.c.sen - a.c.sen);

  // company coverage (full set), top companies by count
  const counts: Record<string, number> = {};
  for (const x of withPri) counts[x.c.co] = (counts[x.c.co] ?? 0) + 1;
  const cov = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 12);

  const companiesCovered = new Set(filtered.map((x) => x.c.co)).size;

  const aListRows = aList.map((x) => [
    <Link href={x.c.url}>{x.c.n}</Link>,
    <Row gap={6} align="center"><Text weight="semibold">{x.c.co}</Text><Pill size="sm" tone={awTone(x.a)}>{x.a}/5</Pill></Row>,
    x.c.role,
    SEN_LABEL[x.c.sen],
    x.ai ? <Pill size="sm" tone="info">AI</Pill> : null,
  ]);

  const rows = filtered.map((x) => {
    const t = priTier(x.p);
    return [
      <Link href={x.c.url}>{x.c.n}</Link>,
      <Row gap={6} align="center"><Text>{x.c.co}</Text><Pill size="sm" tone={awTone(x.a)}>{x.a}</Pill></Row>,
      <Text size="small">{x.c.role}</Text>,
      SEN_LABEL[x.c.sen],
      x.ai ? <Pill size="sm" tone="info">AI</Pill> : null,
      <Text tone="tertiary" size="small">{x.c.on}</Text>,
      <Pill tone={t.tone} active>{t.label}</Pill>,
    ];
  });

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 1080, margin: "0 auto" }}>
      <Stack gap={6}>
        <H1>Instructor Candidates — From Your Network</H1>
        <Text tone="secondary">
          {CANDIDATES.length} product-role people in your LinkedIn connections who sit at strategic, well-known product companies.
          Prioritized by seniority and brand admiration. Click any name to open their LinkedIn profile for outreach.
        </Text>
      </Stack>

      <Callout tone="warning" title="Before you reach out">
        Titles and companies are as-of your June 2026 export and some connections are old (a few date to 2014–2021) — verify the
        person's current role first. The export contained only one email, so use the LinkedIn profile links. Many candidates are
        current Spotify colleagues; natural to approach, just mind the internal context. The latest batch added recognizable
        finance/enterprise brands (JPMorgan, Mastercard, Walmart, Oracle, ServiceNow, PayPal) — credible logos and senior people,
        but rated awareness 3 (not product-led "darlings"); weigh that for headline vs. niche roles.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value={CANDIDATES.length} label="Product candidates" />
        <Stat value={aList.length} label="A-list targets" tone="success" />
        <Stat value={filtered.length} label="Match current filters" tone="info" />
        <Stat value={companiesCovered} label="Companies covered" />
      </Grid>

      <Stack gap={8}>
        <H3>Candidates per company (full set)</H3>
        <BarChart
          categories={cov.map((c) => c[0])}
          series={[{ name: "Connections in product roles", data: cov.map((c) => c[1]) }]}
          horizontal
          height={Math.max(160, cov.length * 26)}
        />
        <Text size="small" tone="tertiary">Source: your LinkedIn Connections export, 17 Jun 2026 · product-role matches at target companies</Text>
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>A-list — start here</H2>
        <Text tone="secondary">
          Senior product leaders at admired companies. These are the credible-name, high-signal first calls for recurring or marquee
          instructor slots.
        </Text>
        <Table
          headers={["Name", "Company", "Role (as of export)", "Level", "Focus"]}
          rows={aListRows}
          columnAlign={["left", "left", "left", "left", "center"]}
          striped
        />
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Full candidate pool</H2>
        <Stack gap={8}>
          <Row gap={8} align="center" wrap>
            <Text size="small" tone="secondary">Seniority:</Text>
            {SEN_FILTERS.map((s) => (
              <Pill key={s.id} active={s.id === minSenId} onClick={() => setMinSenId(s.id)}>{s.label}</Pill>
            ))}
          </Row>
          <Row gap={8} align="center" wrap>
            <Text size="small" tone="secondary">Brand bar:</Text>
            {GATES.map((g) => (
              <Pill key={g.id} active={g.id === gateId} onClick={() => setGateId(g.id)}>{g.label}</Pill>
            ))}
          </Row>
          <Row gap={8} align="center">
            <Checkbox checked={aiOnly} onChange={setAiOnly} label="AI-focused roles only" />
          </Row>
        </Stack>
        <Table
          headers={["Name", "Company", "Role", "Level", "Focus", "Connected", "Priority"]}
          rows={rows}
          columnAlign={["left", "left", "left", "left", "center", "left", "left"]}
          striped
          stickyHeader
          style={{ maxHeight: 600 }}
          emptyMessage="No candidates match these filters — loosen them."
        />
        <Text size="small" tone="tertiary">
          Priority = seniority (weighted) + company brand admiration + AI-relevance. "Build" = juniors worth a longer-term relationship.
        </Text>
      </Stack>

      <Divider />

      <Stack gap={10}>
        <H2>Outreach starter</H2>
        <Callout tone="neutral" title="LinkedIn message template">
          <Stack gap={8}>
            <Text size="small">Hi [First] — I've just taken on the CPO role at Product School, where we're building a faculty of
            best-in-class instructors from the companies product people most admire. Your work on [specific area / product] at
            [Company] is exactly the kind of craft our learners want to learn from.</Text>
            <Text size="small">Would you be open to a short call to explore teaching a cohort or guest session? It's paid, flexible,
            and a strong addition to your profile. No pressure if the timing isn't right — would love to at least reconnect.</Text>
          </Stack>
        </Callout>
        <Callout tone="success" title="Suggested sequencing">
          <Text size="small">
            1 · Personally message the <Text weight="semibold">A-list</Text> this week (warm, specific). 2 · Batch the{" "}
            <Text weight="semibold">Lead/GPM+ Strong</Text> tier next, segmented by track (AI, growth, fintech, B2B). 3 · Keep the{" "}
            <Text weight="semibold">Build</Text> tier for future cohorts and referrals — ask A-listers "who else should I talk to?".
          </Text>
        </Callout>
      </Stack>
    </Stack>
  );
}
