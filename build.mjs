// ozbox.org hub — `node build.mjs` writes ./site
import { mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { ARTICLES } from './articles.mjs';
const OUT = 'site';
const UPDATED = 'December 2026';

// ---------- New Year sale banner for the OzboxPrints Etsy shop
// Removes itself after the sale: builds after SALE_END leave it out, and pages built
// before then hide it in the browser once 31 Jan has passed (Brisbane time).
const SALE_END = Date.parse('2027-02-01T00:00:00+10:00');   // end of 31 Jan 2027, AEST
const SALE_BANNER = Date.now() < SALE_END ? `<div class="shop-sale" id="shop-sale"><div class="wrap">🎆 <strong>New Year sale on our art prints:</strong> spend AU$15 and save 20%, or spend AU$40 and save 30%. Ends 31 January. <a href="https://ozboxprints.etsy.com/" rel="noopener">Shop OzboxPrints on Etsy</a></div></div>
<script>if(Date.now()>=${SALE_END})document.getElementById('shop-sale').remove()</script>` : '';

// [url, icon, name, description, featured guides [path, title, summary]]
const SITES = [
  ['https://lotto.ozbox.org/', 'lotto', 'Lotto odds', 'Exact odds for Powerball, Oz Lotto, Saturday Lotto and Set for Life, worked out from the game rules, plus system entries, syndicates and expected value.', [
    ['powerball/', 'Powerball odds', 'All nine divisions, and what a big jackpot means for your chance of sharing it.'],
    ['guides/how-lottery-odds-work/', 'How lottery odds work', 'Combinations, supplementary numbers, systems and expected value in plain English.'],
    ['guides/biggest-powerball-jackpots/', 'Biggest Powerball jackpots', 'Every $100 million-plus win since 2018, and how often the prize was shared.'],
    ['syndicate-calculator/', 'Syndicate calculator', 'What a syndicate costs each person, its odds for every division, and how prizes split.'],
  ]],
  ['https://ev.ozbox.org/', 'ev', 'Electric car costs', 'What an electric car really costs to run in Australia, using official efficiency figures, real-world tests and current electricity prices.', [
    ['total-cost/', 'EV vs petrol total cost (TCO)', 'Price, depreciation, insurance, servicing, tyres and energy over 3 to 8 years.'],
    ['running-costs/', 'EV vs petrol running costs', 'Compare a year of charging with a year of filling up, for any model.'],
    ['charging-cost-by-state/', 'Charging cost by state', 'Home charging costs in every state at 2026-27 prices, plus public fast charging.'],
    ['ev-myths/', 'EV myths and concerns', 'Battery life, fires, range, towing and the grid, checked against real data.'],
  ]],
  ['https://mortgage.ozbox.org/', 'mortgage', 'Mortgage maths', 'A home loan calculator that shows how long your loan will really take, and guides to extra repayments, offset, redraw, refinancing and more.', [
    ['', 'Mortgage payoff calculator', 'Repayment frequency, extra repayments, offset and redraw, with a balance graph.'],
    ['extra-repayments/', 'What extra repayments save', 'Worked examples of $100 to $1,000 a month extra on typical loans.'],
    ['offset-vs-redraw/', 'Offset vs redraw', 'Which saves more, how they differ, and when an offset is worth its fee.'],
    ['refinancing-break-even/', 'Refinancing break-even', 'How quickly a lower rate pays back the cost of switching lenders.'],
  ]],
  ['https://paradox.ozbox.org/', 'paradox', 'Paradox Lab', 'Famous paradoxes of probability and logic, each with a game you can play, a simulation you can run, and a plain-English explanation.', [
    ['monty-hall-problem/', 'The Monty Hall problem', 'Play it, then run 10,000 games to see why switching wins two times in three.'],
    ['birthday-paradox/', 'The birthday paradox', 'Why just 23 people give better-than-even odds of a shared birthday.'],
    ['simpsons-paradox/', "Simpson's paradox", 'How a treatment can win in every group yet lose overall.'],
    ['false-positive-paradox/', 'The false positive paradox', 'Why a 99% accurate test can be wrong most of the time it says yes.'],
  ]],
  ['https://fakeaway.ozbox.org/', 'fakeaway', 'Fakeaway recipes', 'Australian takeaway favourites made at home for a fraction of the price, each with a closer-to-the-original version and a healthier, lower-salt one.', [
    ['recipes/bondi-burger/', 'Bondi Burger', 'Charred Portuguese-style chicken and chilli sauce, about $5.82 a serve.'],
    ['recipes/sweet-and-sour-pork/', 'Sweet and sour pork', 'The Aussie Chinese takeaway classic, about $5.57 a serve.'],
    ['recipes/lemon-chicken/', 'Lemon chicken', 'Crisp chicken with a bright lemon sauce, about $4.48 a serve.'],
    ['recipes/chicken-burritos/', 'Chicken burritos', 'A burrito bar favourite at home, about $6.25 a serve.'],
  ]],
];
const NEW = [
  ['2 Jan 2027', 'https://paradox.ozbox.org/survivorship-bias/', 'Survivorship bias: why you armour the places with no bullet holes'],
  ['28 Dec 2026', 'https://ozbox.org/articles/is-cooking-takeaway-at-home-cheaper/', 'Is cooking takeaway at home really cheaper?'],
  ['28 Dec 2026', 'https://paradox.ozbox.org/prisoners-dilemma/', "The prisoner's dilemma: play it and run a tournament"],
  ['26 Dec 2026', 'https://ozbox.org/articles/australian-inventions-quiz/', 'Australian inventions quiz: true, partly true or false?'],
  ['26 Dec 2026', 'https://ozbox.org/articles/australian-inventions-true-or-false/', 'Australian inventions FAQ: what is true, partly true and false'],
  ['26 Dec 2026', 'https://paradox.ozbox.org/faster-is-slower/', 'Faster is slower: why a rushing crowd takes longer to leave'],
  ['22 Dec 2026', 'https://ozbox.org/articles/compound-interest-explained/', 'Compound interest: the number that runs your finances'],
  ['21 Dec 2026', 'https://ozbox.org/articles/how-to-spot-a-misleading-statistic/', 'How to spot a misleading statistic'],
  ['19 Dec 2026', 'https://paradox.ozbox.org/ramp-metering/', 'Ramp metering: why signals make motorways faster'],
  ['19 Dec 2026', 'https://paradox.ozbox.org/secretary-problem/', 'The secretary problem: the 37% rule'],
  ['18 Dec 2026', 'https://ozbox.org/articles/why-lottery-jackpots-jackpot/', 'Why lottery jackpots jackpot'],
  ['16 Dec 2026', 'https://ozbox.org/articles/cost-to-run-a-car-australia/', 'What it really costs to run a car in Australia'],
  ['14 Dec 2026', 'https://ozbox.org/articles/probability-puzzles-that-fool-everyone/', 'Four probability puzzles that fool almost everyone'],
  ['12 Dec 2026', 'https://paradox.ozbox.org/fermi-paradox/', 'The Fermi paradox: Drake equation calculator'],
  ['11 Dec 2026', 'https://ozbox.org/articles/kw-vs-kwh-explained/', 'kW vs kWh explained'],
  ['11 Dec 2026', 'https://ozbox.org/articles/paying-off-a-loan-faster/', 'The maths of paying off a loan faster'],
  ['11 Dec 2026', 'https://ozbox.org/articles/what-winning-lotto-numbers-look-like/', 'What winning lotto numbers really look like'],
  ['9 Dec 2026', 'https://ozbox.org/articles/everyday-odds-explained/', 'How likely is it really? Everyday odds explained'],
  ['9 Dec 2026', 'https://paradox.ozbox.org/gamblers-fallacy/', "The gambler's fallacy: is tails ever due?"],
  ['5 Dec 2026', 'https://ev.ozbox.org/ev-myths/', 'EV myths and concerns: what the evidence says'],
  ['5 Dec 2026', 'https://ev.ozbox.org/total-cost/', 'EV vs petrol total cost of ownership calculator'],
  ['29 Nov 2026', 'https://mortgage.ozbox.org/rate-rise-cost-by-loan-size/', 'What a rate rise costs by loan size'],
  ['29 Nov 2026', 'https://fakeaway.ozbox.org/recipes/air-fryer-chicken-schnitzel/', 'Air fryer chicken schnitzel'],
  ['27 Nov 2026', 'https://lotto.ozbox.org/guides/biggest-powerball-jackpots/', "Australia's biggest Powerball jackpots"],
  ['24 Nov 2026', 'https://mortgage.ozbox.org/lvr-and-lenders-mortgage-insurance/', 'LVR and lenders mortgage insurance explained'],
  ['24 Nov 2026', 'https://mortgage.ozbox.org/interest-only-vs-principal-and-interest/', 'Interest-only vs principal and interest'],
  ['23 Nov 2026', 'https://ev.ozbox.org/charging-cost-by-state/', 'EV charging cost by state, 2026-27 prices'],
  ['23 Nov 2026', 'https://mortgage.ozbox.org/pay-off-mortgage-in-10-15-or-20-years/', 'How to pay off your mortgage in 10, 15 or 20 years'],
  ['23 Nov 2026', 'https://mortgage.ozbox.org/25-vs-30-year-home-loan/', '25 vs 30-year home loan'],
];

rmSync(OUT, { recursive: true, force: true });
for (const d of ['icons', 'about', 'contact', 'privacy']) mkdirSync(`${OUT}/${d}`, { recursive: true });
for (const [, k] of SITES) copyFileSync(`src/${k}.svg`, `${OUT}/icons/${k}.svg`);
copyFileSync('src/logo.svg', `${OUT}/logo.svg`); copyFileSync('src/logo-black.svg', `${OUT}/logo-black.svg`); copyFileSync('src/favicon.svg', `${OUT}/favicon.svg`);

const css = `input[type=number]{box-sizing:border-box;height:34px;padding:2px 3px!important;line-height:1.2}.tablewrap{overflow-x:auto}
.formula{font-variant-numeric:tabular-nums;background:#f4f7fb;border:1px solid #dbe3ee;border-radius:8px;padding:.5rem .8rem;overflow-x:auto;white-space:nowrap}table{width:100%;border-collapse:collapse;margin:.8rem 0;font-size:.95rem}th,td{text-align:left;padding:.45rem .6rem;border-bottom:1px solid #d8e0ea}th{background:#e8eef6}.small{font-size:.88rem;color:#4a5b70}.tools{background:#fff;border:1px solid #d8e0ea;border-radius:12px;padding:.8rem 1.1rem;margin:1.6rem 0}.tools h2{margin:.2rem 0 .4rem;font-size:1.1rem}.cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:1rem}.cat{background:#fff;border:1px solid #d8e0ea;border-radius:12px;padding:.8rem 1.1rem}.cat h3{margin:.2rem 0 .5rem}.cat ul{margin:0;padding-left:1.1rem}.crumbs{font-size:.9rem;color:#4a5b70}.faq{border:1px solid #d8e0ea;border-radius:10px;background:#fff;margin:.6rem 0}.faq summary{cursor:pointer;font-weight:600;padding:.75rem 2.2rem .75rem 1rem;list-style:none;position:relative}.faq summary::-webkit-details-marker{display:none}.faq summary::after{content:"+";position:absolute;right:1rem;top:50%;transform:translateY(-50%);font-size:1.3rem;color:#4a5b70}.faq[open] summary::after{content:"−"}.faq summary:focus-visible{outline:2px solid #2563eb;outline-offset:2px}.faq p{margin:0;padding:0 1rem .9rem}.quiz{background:#fff;border:1px solid #d8e0ea;border-radius:12px;padding:1rem 1.1rem;margin:1rem 0}.quiz .qn{color:#4a5b70;font-size:.9rem;margin:0}.quiz .qc{font-size:1.15rem;font-weight:600;margin:.5rem 0 .8rem}.quiz button{font:inherit;color:#14243a;box-sizing:border-box;height:34px;min-height:0;line-height:1.2;padding:2px 5px;border:1px solid #9fb0c6;border-radius:8px;background:#f4f7fb;cursor:pointer}.quiz button:focus-visible{outline:2px solid #2563eb;outline-offset:2px}.qb{display:flex;flex-wrap:wrap;gap:.5rem}.quiz button:disabled{cursor:default}.quiz button.right{background:#dcf3e3;border-color:#2e8b57}.quiz button.wrong{background:#fbe1e1;border-color:#c0392b}.qf{margin:.8rem 0 0}.qlink{font:inherit;background:none;border:0;padding:.4rem 0;min-height:44px;color:#1f4f8f;text-decoration:underline;cursor:pointer}.quiz .qgo{display:block;margin-top:.7rem;background:#1f4f8f;border-color:#1f4f8f;color:#fff}.meta{color:#4a5b70;font-size:.9rem}
*{box-sizing:border-box}body{margin:0;background:#f3f6fa;color:#0d2340;font:17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:#0b5fa5}main{max-width:960px;margin:0 auto;padding:1rem 1rem 1.5rem}
.top{background:#fff;border-bottom:1px solid #dbe3ee}.top nav{max-width:960px;margin:0 auto;padding:.6rem 1rem;display:flex;gap:1.2rem;align-items:center;flex-wrap:wrap}
.top a{text-decoration:none;font-weight:600}.top .brand{display:flex;align-items:center;gap:.5rem;color:#0d2340;margin-right:auto}.top .brand img{width:34px;height:34px}
header.hero{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1.3rem;margin:.3rem 0 1.1rem}header.hero img{width:96px;height:96px}
h1{font-size:clamp(1.6rem,5vw,2.2rem);margin:0;line-height:1.15}.lede{margin:.4rem 0 0;color:#2e3f58;max-width:40rem}
h2{font-size:1.35rem;margin:1.5rem 0 .5rem}
.site{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:.9rem 1.1rem;margin:0 0 .8rem}
.site .head{display:flex;gap:.9rem;align-items:flex-start}.site .head img{width:56px;height:56px;flex:none}
.site h3{font-size:1.2rem;margin:.1rem 0 .2rem}.site h3 a{text-decoration:none}.site .head p{margin:0;color:#46566e;font-size:.95rem}
.site ul{list-style:none;padding:0;margin:.7rem 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:.6rem 1.2rem}
.site li a{font-weight:600}.site li span{display:block;color:#5a6a80;font-size:.9rem;line-height:1.45}
.prose{background:#fff;border:1px solid #dbe3ee;border-radius:14px;padding:1rem 1.2rem}.prose h2:first-child{margin-top:0}
.new{list-style:none;padding:0;margin:0}.new li{padding:.35rem 0;border-bottom:1px solid #edf1f6}.new time{color:#5a6a80;font-size:.88rem;display:inline-block;min-width:7rem}
footer{max-width:960px;margin:0 auto;padding:1rem 1rem 2rem;color:#5a6a80;font-size:.9rem}footer nav{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:.4rem}
.shop-sale{background:#fff4d6;border-bottom:1px solid #ecd9a4;color:#3d2e05;font-size:.92rem;line-height:1.45}.shop-sale .wrap{max-width:960px;margin:0 auto;padding:.55rem 1rem}.shop-sale a{color:#9a1c1c;font-weight:700;white-space:nowrap}`;

const page = (path, title, desc, body, extraLd = []) => `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="https://ozbox.org${path}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="https://ozbox.org${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>${css.replace(/\s*\n\s*/g, '')}</style>
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3136341800882537" crossorigin="anonymous"></script>
${[{ '@context': 'https://schema.org', '@type': 'Organization', name: 'ozbox', url: 'https://ozbox.org/', logo: 'https://ozbox.org/logo.svg', email: 'contact@ozbox.org' }, ...extraLd].map(d => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n')}
</head>
<body>
<div class="top"><nav><a class="brand" href="/"><img src="/logo.svg" alt="" width="34" height="34">ozbox</a><a href="/articles/">Explainers</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav></div>
${SALE_BANNER}
<main>
${body}
</main>
<footer><nav><a href="/">Home</a><a href="/articles/">Explainers</a><a href="/about/">About</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a></nav>
<p>ozbox is independent and isn't affiliated with any lottery operator, lender, car maker or restaurant. Guides are general information, not financial advice.</p></footer>
</body>
</html>`;

const CATS = ['Odds & Probability', 'Money', 'Cars & Energy', 'Food', 'History & Science'];
// Fuller list for the /articles/ page: a short intro per topic and each explainer's summary and date
const CAT_INTRO = {
  'Odds & Probability': 'How likely things really are, from lotto jackpots to everyday risks, and the puzzles where intuition gets it wrong.',
  'Money': 'Loans, savings and interest, with the arithmetic that decides how much you pay or earn over time.',
  'Cars & Energy': 'What cars and electricity actually cost to run in Australia, and the units that get mixed up along the way.',
  'Food': 'The numbers behind cooking at home versus buying takeaway.',
  'History & Science': 'Popular claims about science and history, checked against the record.',
};
const articlesIndex = () => CATS.filter(c => ARTICLES.some(a => a.cat === c)).map(c => `<section class="prose"><h2>${c}</h2><p>${CAT_INTRO[c] || ''}</p><ul>${ARTICLES.filter(a => a.cat === c).map(a => `<li><a href="/articles/${a.slug}/"><strong>${a.title}</strong></a><br>${a.desc} <small>(${fmtDate(a.date)})</small></li>`).join('')}</ul></section>`).join('\n');
const catBlocks = () => CATS.filter(c => ARTICLES.some(a => a.cat === c)).map(c => `<section class="cat"><h3>${c}</h3><ul>${ARTICLES.filter(a => a.cat === c).map(a => `<li><a href="/articles/${a.slug}/">${a.title}</a></li>`).join('')}</ul></section>`).join('');
const home = `<header class="hero"><img src="/logo.svg" alt="ozbox logo" width="96" height="96"><div><h1>ozbox</h1>
<p class="lede"><strong>Free Australian calculators and clear answers, with the numbers shown.</strong> Lotto odds, electric car costs, mortgage payoff,
probability paradoxes and takeaway recipes made at home: each site takes an everyday question that comes down to numbers, works it out properly
and explains how. No sign-ups, no paywalls, and nobody pays to be featured.</p></div></header>
<h2>The sites</h2>
${SITES.map(([url, k, name, desc, guides]) => `<section class="site"><div class="head"><img src="/icons/${k}.svg" alt="" width="56" height="56"><div>
<h3><a href="${url}">${name}</a></h3><p>${desc}</p></div></div>
<ul>${guides.map(([p, t, s]) => `<li><a href="${url}${p}">${t}</a><span>${s}</span></li>`).join('')}</ul></section>`).join('\n')}
<h2>Explainers</h2>
<p>Plain-English guides to the numbers behind everyday decisions. <a href="/articles/">All explainers</a></p>
<div class="cats">${catBlocks()}</div>
<h2>How the numbers are worked out</h2>
<div class="prose">
<p><strong>From first principles.</strong> Lotto odds are counted exactly from each game's rules, then checked against the odds the lottery operators
publish. Mortgage figures come from a day-by-day loan simulation that charges interest the way Australian lenders do: calculated daily and charged
monthly. Paradox simulations run thousands of real random trials in your browser, right next to the theoretical answer.</p>
<p><strong>From named sources.</strong> Electric car running costs use the Australian Government's Green Vehicle Guide, real-world testing and the
regulated 2026-27 electricity price caps in each state. Mortgage examples use current average loan sizes and interest rates. Pages say where their
figures come from, so you can check them yourself.</p>
<p><strong>Kept current.</strong> When rates, prices or game rules change, the examples are updated. The mortgage guides moved to a $750,000 loan
at 6.75% in late November 2026 to match today's typical loan size and rate, for example.</p>
</div>
<h2>Recently added</h2>
<div class="prose"><ul class="new">${NEW.slice(0, 8).map(([d, u, t]) => `<li><time>${d}</time> <a href="${u}">${t}</a></li>`).join('')}</ul></div>`;

const about = `<h1>About ozbox</h1>
<div class="prose">
<p class="lede">ozbox is a small group of free websites, plus a growing set of <a href="/articles/">plain-English explainers</a>, that answer everyday Australian questions with real numbers: what are my lotto odds, what does
an electric car cost to run, how long will my mortgage take, why does switching doors win, and can I make that takeaway favourite at home?</p>
<h2>Why it exists</h2>
<p>Most of these questions have a definite answer, but it's often buried in jargon, rounded to uselessness or skewed by someone selling something.
ozbox does the working properly and shows it: the calculations run in your browser, the assumptions are written down, and the guides explain the
reasoning rather than just the result.</p>
<h2>How it's made</h2>
<p>ozbox is run independently in Australia by a numbers enthusiast. Every calculation is built from the underlying rules and data rather than
copied from elsewhere, and figures are checked against official sources before they're published. When something changes, such as interest rates or
electricity prices, the affected pages are updated and dated.</p>
<h2>Independence</h2>
<p>ozbox isn't affiliated with any lottery operator, bank, lender, car maker or restaurant, and nobody pays to be featured or ranked. The sites may
show advertising to cover running costs; ads are always clearly separate from the content.</p>
<h2>Not advice</h2>
<p>The guides are general information to help you understand the numbers. They aren't financial, tax or legal advice, and they don't take your
circumstances into account. For decisions about a loan, a car purchase or tax, talk to a licensed professional.</p>
<h2>Corrections</h2>
<p>If you spot an error, an out-of-date figure or a rule change, please <a href="/contact/">get in touch</a>. Corrections are made promptly.</p>
<p><small>Last updated ${UPDATED}.</small></p>
</div>`;

const contact = `<h1>Contact</h1>
<div class="prose">
<p class="lede">The best way to reach ozbox is by email: <a href="mailto:contact@ozbox.org">contact@ozbox.org</a>.</p>
<h2>Good reasons to get in touch</h2>
<ul>
<li>You've found a mistake, or a figure that's out of date.</li>
<li>A lottery's rules, an electricity price or a lending rule has changed.</li>
<li>You'd like a calculator or guide to cover something it doesn't.</li>
<li>You have a question about how a number was worked out.</li>
</ul>
<p>Emails are usually answered within a few days. ozbox can't give personal financial advice or tell you which loan, car or lottery entry to choose.</p>
</div>`;

const privacy = `<h1>Privacy policy</h1>
<div class="prose">
<p><small>Last updated ${UPDATED}. This policy covers ozbox.org and its sites: lotto.ozbox.org, ev.ozbox.org, mortgage.ozbox.org,
paradox.ozbox.org and fakeaway.ozbox.org.</small></p>
<h2>What we collect</h2>
<p>The calculators and simulations run entirely in your browser. The numbers you enter are never sent to us or stored. We don't ask for accounts,
names or contact details.</p>
<p>Our host, Cloudflare, processes standard technical data such as IP addresses and browser type to deliver and protect the sites.</p>
<h2>Visitor statistics</h2>
<p>We use Cloudflare Web Analytics to count page views and see which pages are popular. It doesn't use cookies, doesn't track you across other
websites and doesn't collect personal information. It reports only aggregate figures such as page views, referring sites, countries and device types.</p>
<h2>Advertising and cookies</h2>
<p>The sites may use Google AdSense to show ads. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to
these and other websites. Google's advertising cookies let it and its partners serve ads to you based on those visits.</p>
<p>You can opt out of personalised advertising at <a href="https://adssettings.google.com/">Google Ad Settings</a>, or opt out of some
third-party vendors' cookies at <a href="https://www.aboutads.info/">aboutads.info</a>. Learn more in
<a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</a>.
Visitors in the European Economic Area and UK are asked for consent before personalised ads are shown.</p>
<h2>Email</h2>
<p>If you email us, we use your address only to reply.</p>
<h2>Contact</h2>
<p>Questions about this policy: <a href="mailto:contact@ozbox.org">contact@ozbox.org</a>.</p>
</div>`;

const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'ozbox sites', itemListElement: SITES.map(([url, , name], i) => ({ '@type': 'ListItem', position: i + 1, url, name })) };
writeFileSync(`${OUT}/index.html`, page('/', 'ozbox: free, independent Australian calculators and guides',
  'Free Australian calculators and plain-English guides: lotto odds, electric car running costs, a mortgage payoff calculator, interactive paradoxes and fakeaway recipes.', home, [itemList]));
writeFileSync(`${OUT}/about/index.html`, page('/about/', 'About ozbox', 'What ozbox is, how its calculators and guides are made, and how it stays independent.', about));
writeFileSync(`${OUT}/contact/index.html`, page('/contact/', 'Contact ozbox', 'How to contact ozbox about corrections, rule changes and suggestions.', contact));
writeFileSync(`${OUT}/privacy/index.html`, page('/privacy/', 'Privacy policy | ozbox', 'How ozbox and its sites handle data, analytics, advertising and cookies.', privacy));
writeFileSync(`${OUT}/404.html`, page('/404', "Page not found | ozbox", 'That page isn\'t here.', `<h1>That page isn't here</h1><p>Try one of the sites below.</p>` + home.slice(home.indexOf('<h2>The sites</h2>'))).replace('<link rel="canonical" href="https://ozbox.org/404">', '<meta name="robots" content="noindex">'));

const fmtDate = d => new Date(d + 'T00:00:00+10:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
mkdirSync(`${OUT}/articles`, { recursive: true });
writeFileSync(`${OUT}/articles/index.html`, page('/articles/', 'Explainers: the numbers behind everyday decisions | ozbox',
  'Plain-English explainers from ozbox on odds and probability, money, cars and energy, food, and history and science, with worked examples and free tools.',
  `<p class="crumbs"><a href="/">ozbox</a> › Explainers</p><h1>Explainers</h1><div class="prose"><p class="lede">Plain-English guides to the numbers behind everyday Australian decisions, with worked examples, tables and links to free tools for working out your own figures.</p>
<p>Each explainer takes one question that people usually answer with a guess, such as whether a lotto ticket of 1-2-3-4-5-6 is a waste or what a car really costs to run each week, and works it through with real Australian numbers. You'll find the sums laid out step by step, so you can check them or swap in your own figures.</p></div>
${articlesIndex()}
<div class="prose"><h2>How these explainers are written</h2>
<p><strong>Worked out, not copied.</strong> Every figure is calculated for the article, from the rules of the game, the loan or the product, and the working is shown.</p>
<p><strong>Australian numbers.</strong> Prices, rates and rules are Australian ones, in Australian dollars, checked against official sources before publishing.</p>
<p><strong>Dated and kept current.</strong> Each explainer shows the date it was written. When rates, prices or rules change, the examples are updated.</p>
<p><strong>Nobody pays to be mentioned.</strong> No product, lender or retailer pays to appear in an explainer. Spotted a mistake? Email <a href="mailto:contact@ozbox.org">contact@ozbox.org</a> and it will be fixed.</p></div>`));
for (const a of ARTICLES) {
  mkdirSync(`${OUT}/articles/${a.slug}`, { recursive: true });
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.modified || a.date,
    author: { '@type': 'Organization', name: 'ozbox', url: 'https://ozbox.org/about/' }, publisher: { '@type': 'Organization', name: 'ozbox', logo: { '@type': 'ImageObject', url: 'https://ozbox.org/logo.svg' } },
    mainEntityOfPage: `https://ozbox.org/articles/${a.slug}/` };
  const crumbs = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['ozbox', 'https://ozbox.org/'], ['Explainers', 'https://ozbox.org/articles/'], [a.short, `https://ozbox.org/articles/${a.slug}/`]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) };
  const more = ARTICLES.filter(b => b !== a).slice(0, 4);
  writeFileSync(`${OUT}/articles/${a.slug}/index.html`, page(`/articles/${a.slug}/`, `${a.title} | ozbox`, a.desc,
    `<p class="crumbs"><a href="/">ozbox</a> › <a href="/articles/">Explainers</a> › ${a.cat}</p><article class="prose"><h1>${a.title}</h1><p class="meta">${a.cat} · ${fmtDate(a.date)}</p>
${a.body}
<aside class="tools"><h2>${a.toolsTitle || 'Work out your own numbers'}</h2><ul>${a.tools.map(([u, t]) => `<li><a href="${u}">${t}</a></li>`).join('')}</ul></aside>
${more.length ? `<h2>More explainers</h2><ul>${more.map(b => `<li><a href="/articles/${b.slug}/">${b.title}</a></li>`).join('')}</ul>` : ''}
<p class="small">General information only, not financial advice. Spotted an error? <a href="/contact/">Let us know</a>.</p></article>`, [ld, crumbs]));
}
writeFileSync(`${OUT}/ads.txt`, 'google.com, pub-3136341800882537, DIRECT, f08c47fec0942fa0\n');
writeFileSync(`${OUT}/robots.txt`, 'User-agent: *\nAllow: /\nSitemap: https://ozbox.org/sitemap.xml\n');
writeFileSync(`${OUT}/sitemap.xml`, '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  + ['/', '/articles/', ...ARTICLES.map(a => `/articles/${a.slug}/`), '/about/', '/contact/', '/privacy/'].map(p => `<url><loc>https://ozbox.org${p}</loc></url>`).join('') + '</urlset>\n');
writeFileSync(`${OUT}/_redirects`, '');
console.log('Built hub');
