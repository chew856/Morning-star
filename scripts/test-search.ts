/**
 * Regression checks for library search, filters and the chat keyword
 * assistant.  Run:  npm test
 */
import { getSearchDocs } from "../src/lib/catalog";
import { keywordReply } from "../src/lib/assistant/keyword";
import { buildIndex, EMPTY_FILTERS, searchForms, type Filters } from "../src/lib/search";

let failures = 0;
function check(name: string, ok: boolean, detail = "") {
  console.log(`${ok ? "✓" : "✗"} ${name}${detail ? `  ${detail}` : ""}`);
  if (!ok) failures++;
}

async function main() {
  const docs = await getSearchDocs();
  const index = buildIndex(docs);
  const run = (f: Partial<Filters>) => searchForms(index, { ...EMPTY_FILTERS, ...f }).map((d) => d.slug);

  console.log("\n— Library search and filters");
  check("no filters returns all 30 forms", run({}).length === 30, `(${run({}).length})`);
  check('"waiver" finds the liability waiver first', run({ query: "waiver" })[0] === "liability-waiver-release", run({ query: "waiver" }).join(", "));
  check('"petty cash" finds the petty cash log', run({ query: "petty cash" })[0] === "petty-cash-request-log");
  check('"reimbursement mileage" searches form text', run({ query: "reimbursement mileage" }).includes("expense-reimbursement-request"));
  check('"COBRA" matches body text', run({ query: "COBRA" }).includes("employee-termination-letter"), run({ query: "COBRA" }).join(", "));
  check('nonsense query returns nothing', run({ query: "zzqx" }).length === 0);

  for (const c of ["staff-hr", "volunteers", "risk-safety", "media", "fundraising", "grants", "finance", "governance", "programs"] as const) {
    const r = run({ categories: [c] });
    check(`category ${c} only returns that category`, r.length > 0 && r.every((s) => docs.find((d) => d.slug === s)!.category === c), `(${r.length})`);
  }
  const pw = run({ tags: ["People & Workers"] });
  const pwSig = run({ tags: ["People & Workers", "Signature Required"] });
  check("People & Workers tag", pw.length >= 11, `(${pw.length})`);
  check("+ Signature Required narrows the results", pwSig.length < pw.length && pwSig.every((s) => pw.includes(s)), `(${pw.length} → ${pwSig.length})`);
  check("combined tags exclude the unsigned exit interview", !pwSig.includes("exit-interview-form"));
  const fund = run({ tags: ["Funding"] });
  check("Funding tag covers donation, pledge, sponsorship and grants", ["donation-form", "pledge-commitment-form", "sponsorship-agreement", "grant-tracking-log"].every((s) => fund.includes(s)));
  const liab = run({ tags: ["Liability"] });
  check("Liability tag covers waivers, incidents, medical", ["liability-waiver-release", "incident-accident-report", "participant-medical-information-consent"].every((s) => liab.includes(s)));
  const parents = run({ audiences: ["Parents & Guardians"] });
  check("audience filter", parents.includes("media-release-minors") && !parents.includes("job-offer-letter"));
  const combo = run({ query: "photo", categories: ["media"], audiences: ["Parents & Guardians"] });
  check("query + category + audience combine", combo.length === 1 && combo[0] === "media-release-minors", combo.join(", "));
  const twoCats = run({ categories: ["grants", "finance"] });
  check("two categories return either", twoCats.length === 6, `(${twoCats.length})`);

  console.log("\n— Chat keyword fallback");
  const cases: [string, string[]][] = [
    ["I need to hire someone", ["employment-application", "job-offer-letter"]],
    ["Volunteers are coming to help at our event this weekend", ["volunteer-application", "volunteer-agreement-code-of-conduct"]],
    ["Someone slipped and hurt their ankle at our program", ["incident-accident-report"]],
    ["A local business wants to sponsor us", ["sponsorship-agreement"]],
    ["How do I track the money we got from a foundation?", ["grant-tracking-log"]],
    ["Board recruitment", ["board-member-application"]],
    ["I'm running a kids' soccer day and need parents to sign off on injuries and photos.", ["media-release-minors", "liability-waiver-release"]],
  ];
  for (const [q, expected] of cases) {
    const r = keywordReply(docs, [{ role: "user", content: q }], index);
    const slugs = r.forms.map((f) => f.slug);
    check(`"${q}"`, r.kind === "match" && expected.every((e) => slugs.slice(0, 4).includes(e)), `→ ${r.kind}: ${slugs.join(", ")}`);
  }
  const vague = keywordReply(docs, [{ role: "user", content: "hello" }], index);
  check('"hello" asks a clarifying question', vague.kind === "clarify", vague.reply);
  const none = keywordReply(docs, [{ role: "user", content: "aircraft maintenance logbook" }], index);
  check("unrelated request says so plainly", none.kind === "no_match" && none.forms.length > 0, none.reply);

  console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
  process.exit(failures ? 1 : 0);
}
main();
