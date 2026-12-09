// Original explainer articles for ozbox.org. Newest first.
// cat: one of 'Money', 'Odds & Probability', 'Cars & Energy', 'Food'
export const ARTICLES = [
{
  slug: 'everyday-odds-explained',
  title: 'How likely is it really? Everyday odds explained',
  short: 'Everyday odds explained',
  desc: 'What "1 in 8 million", "30% chance of rain" and "95% accurate" really mean, with a ladder of everyday odds and five rules for thinking clearly about chance.',
  cat: 'Odds & Probability',
  date: '2026-12-09',
  tools: [
    ['https://lotto.ozbox.org/', 'Lotto odds calculator'],
    ['https://paradox.ozbox.org/gamblers-fallacy/', 'Gambler\'s fallacy simulator'],
    ['https://paradox.ozbox.org/false-positive-paradox/', 'False positive simulator'],
    ['https://paradox.ozbox.org/birthday-paradox/', 'Birthday paradox simulator'],
  ],
  body: `<p class="lede">We make decisions based on chance every day: whether to take an umbrella, whether a lotto ticket is worth $10, how worried to be about a test result. Yet most of us find probabilities slippery. This guide turns the common ways chance is described into something you can picture, and gives you a handful of rules that cover most everyday situations.</p>

<h2>Three ways of saying the same thing</h2>
<p>Chance gets written in three different styles, and switching between them is half the battle.</p>
<ul>
<li><strong>A percentage:</strong> "a 25% chance".</li>
<li><strong>"1 in X":</strong> "a 1 in 4 chance". Divide 100 by the percentage to get X.</li>
<li><strong>Odds:</strong> "3 to 1 against". This compares the ways it doesn't happen with the ways it does: three losing outcomes for every winning one, which is again 1 in 4.</li>
</ul>
<p>Bookmakers and racing use odds; lotteries, health information and insurance use "1 in X"; weather forecasts use percentages. They're all describing the same thing.</p>
<div class="tablewrap"><table>
<thead><tr><th>Percentage</th><th>1 in…</th><th>Odds against</th><th>Out of 1,000 people</th></tr></thead>
<tbody>
<tr><td>50%</td><td>1 in 2</td><td>1 to 1 (evens)</td><td>500</td></tr>
<tr><td>25%</td><td>1 in 4</td><td>3 to 1</td><td>250</td></tr>
<tr><td>10%</td><td>1 in 10</td><td>9 to 1</td><td>100</td></tr>
<tr><td>1%</td><td>1 in 100</td><td>99 to 1</td><td>10</td></tr>
<tr><td>0.1%</td><td>1 in 1,000</td><td>999 to 1</td><td>1</td></tr>
</tbody></table></div>
<p>The last column is the most useful. Researchers who study risk communication have found that people reason far better with counts ("10 out of 1,000 people") than with percentages ("1%"). When a number feels abstract, turn it into a crowd.</p>

<h2>A ladder of everyday odds</h2>
<p>Here are some chances you can calculate exactly, from the fairly likely to the vanishingly rare. They make useful reference points when someone quotes you a probability.</p>
<div class="tablewrap"><table>
<thead><tr><th>Event</th><th>Chance</th></tr></thead>
<tbody>
<tr><td>At least two people share a birthday in a group of 23</td><td>about 51%</td></tr>
<tr><td>At least one six in four rolls of a die</td><td>about 52%</td></tr>
<tr><td>Drawing an ace from a shuffled deck</td><td>1 in 13</td></tr>
<tr><td>Five heads in a row with a fair coin</td><td>1 in 32</td></tr>
<tr><td>Rolling a double six with two dice</td><td>1 in 36</td></tr>
<tr><td>A royal flush in a five-card poker hand</td><td>1 in 649,740</td></tr>
<tr><td>Division 1 in Saturday Lotto with one game (6 numbers from 45)</td><td>1 in 8,145,060</td></tr>
<tr><td>Division 1 in Powerball with one standard game</td><td>1 in 134,490,400</td></tr>
</tbody></table></div>
<p>Two things stand out. First, some events that sound unlikely, like a shared birthday among 23 people, are actually better than even money. Second, the gap between "rare" and "lotto rare" is enormous. A Powerball jackpot is about 200 times less likely than being dealt a royal flush, a hand many card players never see in their lives.</p>
<p>To picture 1 in 8 million, imagine a ticket for every person living in Sydney and Melbourne combined, with exactly one winner. Buying ten games makes you ten tickets out of that crowd.</p>

<h2>What "30% chance of rain" actually means</h2>
<p>Weather forecasts are probably the percentages we see most often, and they're widely misread. In Australia, the Bureau of Meteorology's "chance of any rain" is the chance of at least 0.2 mm of rain falling at a given point in the forecast area during the forecast period.</p>
<p>So 30% doesn't mean it will rain for 30% of the day, or over 30% of the city. It means that on days with a forecast like this, rain reaches any particular spot about three times in ten. Whether to pack an umbrella depends on how much you'd mind getting wet: a 30% chance is easy to ignore on a walk to the shops, less so on the morning of an outdoor wedding.</p>

<h2>Small chances add up</h2>
<p>A risk that's tiny on any one occasion can become likely when it's repeated. If something has a 1% chance of happening each day, the chance it happens at least once is:</p>
<div class="tablewrap"><table>
<thead><tr><th>Over…</th><th>Chance it happens at least once</th></tr></thead>
<tbody>
<tr><td>1 day</td><td>1%</td></tr>
<tr><td>30 days</td><td>26%</td></tr>
<tr><td>100 days</td><td>63%</td></tr>
<tr><td>365 days</td><td>97%</td></tr>
</tbody></table></div>
<p>The trick is to work out the chance it <em>never</em> happens (99% each day, multiplied together) and subtract from 100%. This is why "it's never happened to me" isn't much comfort for things done every day, like skipping a seatbelt on short trips, and why insurers can predict claims so well even though each individual claim is rare.</p>

<h2>Coins and wheels don't remember</h2>
<p>The opposite mistake is thinking a run of one result makes the other "due". After five heads in a row, the next flip of a fair coin is still exactly 50/50. Roulette wheels, dice and lottery machines have no memory either, so "cold" lotto numbers aren't any more likely to come up. This is called the gambler's fallacy, and you can test it with a million simulated flips on our <a href="https://paradox.ozbox.org/gamblers-fallacy/">gambler's fallacy page</a>.</p>
<p>What <em>is</em> rare is a streak judged from the start: five heads in a row happens 1 time in 32 before you begin flipping. Once four heads have already happened, the fifth is just one more coin toss.</p>

<h2>"95% accurate" can still be wrong most of the time</h2>
<p>Suppose a screening test is 95% accurate in both directions: it catches 95% of people who have a condition and clears 95% of people who don't. The condition affects 1 in 200 people. You test positive. How worried should you be?</p>
<p>Picture 10,000 people. About 50 have the condition, and the test catches about 47 of them. Of the 9,950 who don't, 5% (about 498) also test positive. That's about 545 positive results, of which only 47 are real: <strong>about 9%</strong>.</p>
<p>The test isn't bad. The condition is just rare, so the small error rate applied to the large healthy group swamps the true cases. That's why a positive screening result is usually followed by a second, different test before anything is decided. Our <a href="https://paradox.ozbox.org/false-positive-paradox/">false positive simulator</a> lets you change the numbers and watch the crowd.</p>

<h2>Expected value: what a bet is worth on average</h2>
<p>To judge a gamble, multiply each prize by its chance and add them up. A raffle with 1,000 tickets at $2 and a single $500 prize is worth $500 × 1/1,000 = 50 cents per ticket on average, so each $2 ticket "costs" $1.50 in expectation. That's fine when the money goes to the local footy club: you're making a donation with a small chance of a prize.</p>
<p>Lotteries work the same way. Part of every ticket goes to government, running costs and other funds before prizes are paid, so the average return on a ticket is well below what you paid. Buying more games raises your chances, but the expected loss grows at the same rate. Play for the fun of the draw, with money you're happy to spend. Our <a href="https://lotto.ozbox.org/">lotto odds calculator</a> shows the exact chances for every Australian game and system entry.</p>

<h2>Five rules for thinking about chance</h2>
<ol>
<li><strong>Turn percentages into people.</strong> "2% of 1,000 people" is 20 people, which is easier to picture than 2%.</li>
<li><strong>Ask "out of how many?"</strong> "Risk doubles" might mean 1 in 10,000 becoming 2 in 10,000. Relative changes sound dramatic; absolute numbers tell you whether to care.</li>
<li><strong>Remember the base rate.</strong> How common something is to begin with matters as much as how good the test or evidence is.</li>
<li><strong>Repeated small risks add up.</strong> Daily habits deserve more thought than one-off risks of the same size.</li>
<li><strong>Random things have no memory.</strong> Streaks in coins, dice, wheels and lotto draws say nothing about the next result.</li>
</ol>
<p>None of this needs advanced maths, just the habit of asking what a number really means. The <a href="https://paradox.ozbox.org/">Paradox Lab</a> has more puzzles like these, each with a simulation you can run yourself.</p>
<p class="small">If gambling is affecting you or someone you know, free and confidential help is available from <a href="https://www.gamblinghelponline.org.au/">Gambling Help Online</a> or on 1800 858 858.</p>`,
},
];
