// Original explainer articles for ozbox.org. Newest first.
// cat: one of 'Money', 'Odds & Probability', 'Cars & Energy', 'Food'
export const ARTICLES = [
{
  slug: 'paying-off-a-loan-faster',
  title: 'The maths of paying off a loan faster',
  short: 'Paying off a loan faster',
  desc: 'Why early extra repayments save so much interest, how offset and redraw compare, and whether fortnightly repayments really help. Worked Australian examples.',
  cat: 'Money',
  date: '2026-12-11',
  tools: [
    ['https://mortgage.ozbox.org/', 'Mortgage payoff calculator'],
    ['https://mortgage.ozbox.org/extra-repayments/', 'Extra repayments calculator'],
    ['https://mortgage.ozbox.org/offset-vs-redraw/', 'Offset vs redraw'],
    ['https://mortgage.ozbox.org/fortnightly-vs-monthly-repayments/', 'Fortnightly vs monthly repayments'],
  ],
  body: `<p class="lede">An extra $200 a month on a typical Australian home loan can cut more than four years off it and save over $100,000 in interest. That sounds too good to be true, but it falls straight out of how loan interest works. This explainer walks through the maths with real numbers.</p>

<h2>The example loan</h2>
<p>All the examples below use the same loan, so they can be compared directly:</p>
<ul>
<li>$600,000 borrowed</li>
<li>6.0% a year, variable, with interest charged monthly</li>
<li>30-year principal and interest loan</li>
</ul>
<p>The minimum repayment is about <strong>$3,597 a month</strong>. Over 30 years you would pay back about $1.295 million: the $600,000 you borrowed plus roughly <strong>$695,000 in interest</strong>. Real lenders calculate interest daily and the numbers move a little with rate changes, but the patterns below hold for any loan.</p>

<h2>Why the early years are mostly interest</h2>
<p>Each month the lender charges interest on whatever you still owe. In the first month that is 6% ÷ 12 = 0.5% of $600,000, or $3,000. Your $3,597 repayment covers the $3,000 of interest first, and only the remaining $597 reduces the balance.</p>
<p>As the balance shrinks, the interest each month shrinks too, so more of the same repayment goes to the principal. By the last few years almost the whole repayment is principal. This is why a loan balance drops painfully slowly at first and then quickly at the end.</p>
<p>It is also the key to paying a loan off faster. Any extra dollar you pay goes <em>entirely</em> to principal, and that dollar then stops attracting 0.5% interest every month for the rest of the loan. The earlier it goes in, the more months of interest it avoids.</p>

<h2>Extra monthly repayments</h2>
<p>Here is what happens when you add a fixed extra amount to every monthly repayment from the start:</p>
<table>
<thead><tr><th>Extra per month</th><th>Loan paid off in</th><th>Total interest</th><th>Interest saved</th></tr></thead>
<tbody>
<tr><td>$0</td><td>30 years</td><td>$695,000</td><td>–</td></tr>
<tr><td>$100</td><td>27 years 11 months</td><td>$636,600</td><td>$58,400</td></tr>
<tr><td>$200</td><td>26 years 1 month</td><td>$588,300</td><td>$106,700</td></tr>
<tr><td>$500</td><td>22 years 1 month</td><td>$482,300</td><td>$212,700</td></tr>
<tr><td>$1,000</td><td>17 years 8 months</td><td>$374,400</td><td>$320,600</td></tr>
</tbody>
</table>
<p>Paying an extra $200 a month adds up to about $75,000 over 26 years, yet it saves about $107,000 in interest. The saving is bigger than the extra money paid because each extra dollar avoids years of compounding interest.</p>
<p>Notice the returns shrink a little as the extra grows ($100 saves $58,000, but $1,000 saves $321,000, not $584,000). That is simply because a bigger extra finishes the loan sooner, leaving fewer years of interest to save.</p>

<h2>When a lump sum goes in matters</h2>
<p>Suppose you get a $10,000 windfall: a tax refund, a bonus or an inheritance. Putting it on the loan always helps, but how much depends on when:</p>
<table>
<thead><tr><th>$10,000 paid in</th><th>Time saved</th><th>Interest saved</th></tr></thead>
<tbody>
<tr><td>Year 1</td><td>15 months</td><td>$45,000</td></tr>
<tr><td>Year 5</td><td>12 months</td><td>$33,600</td></tr>
<tr><td>Year 10</td><td>9 months</td><td>$22,600</td></tr>
<tr><td>Year 20</td><td>5 months</td><td>$8,100</td></tr>
</tbody>
</table>
<p>The same $10,000 is worth more than five times as much in interest saved if it goes in during the first year rather than the twentieth. In year one, that $10,000 would otherwise have been charged interest for 29 more years.</p>
<p>A useful way to think about it: money on your home loan "earns" the loan's interest rate, tax-free and risk-free, because every dollar there avoids being charged that rate. At 6%, that is hard to beat with a savings account, where the interest you earn is also taxed. It is not the whole picture, though. Money in the loan is less flexible than cash, and investments such as super may grow faster over the long run. Which is better for you depends on your situation.</p>

<h2>Offset vs redraw</h2>
<p>Many Australian loans let you park spare money against the loan without losing access to it. There are two common ways.</p>
<p><strong>An offset account</strong> is a transaction or savings account linked to the loan. Interest is charged on the loan balance <em>minus</em> the offset balance. If you owe $600,000 and keep $50,000 in offset, you are charged interest on $550,000, while your minimum repayment stays the same. The difference goes to principal, so the loan shrinks faster.</p>
<p>In our example, keeping a steady $50,000 in offset from the start would cut the loan to about <strong>25 years 4 months</strong> and save around <strong>$202,000</strong> in interest. That assumes the $50,000 stays there the whole time; in real life offset balances go up and down.</p>
<p><strong>Redraw</strong> means paying extra money straight into the loan, with the option of taking it back out later. While it sits there, the interest saving is the same as an offset. The differences are practical:</p>
<ul>
<li>Offset money stays in a normal account, usually with a card, so it is easy to spend from day to day. Redraw often needs a request through the lender's app, and some lenders set minimum amounts or fees.</li>
<li>Lenders can change or limit redraw terms. Offset money is your deposit, not part of the loan.</li>
<li>If you later move out and rent the property, money in offset can be moved without changing the loan. Pulling money out of redraw counts as new borrowing for tax purposes, which can reduce the interest you can claim. This is worth checking with an accountant before you rely on it.</li>
<li>Loans with a full offset often have a slightly higher rate or an annual package fee. On a small balance, the fee can outweigh the benefit.</li>
</ul>
<p>For interest saved, offset and redraw are equal. The choice is about flexibility, fees and future plans.</p>

<h2>Fortnightly vs half-monthly repayments</h2>
<p>A common tip is "pay fortnightly and you'll pay off your loan years earlier." It's partly true, and the reason is often misunderstood.</p>
<p>There are 26 fortnights in a year but only 24 half-months. If you pay <strong>half the monthly repayment every fortnight</strong>, you make 26 half-payments a year, which equals 13 monthly repayments instead of 12. That extra month each year is what does the work.</p>
<table>
<thead><tr><th>How you pay</th><th>Per payment</th><th>Paid off in</th><th>Interest saved</th></tr></thead>
<tbody>
<tr><td>Monthly</td><td>$3,597</td><td>30 years</td><td>–</td></tr>
<tr><td>Half-monthly (24 a year)</td><td>$1,799</td><td>30 years</td><td>about $1,600</td></tr>
<tr><td>Fortnightly, "true" equivalent (12 months' worth spread over 26)</td><td>$1,660</td><td>30 years</td><td>about $1,700</td></tr>
<tr><td>Fortnightly, half the monthly amount</td><td>$1,799</td><td>24 years 6 months</td><td>about $149,000</td></tr>
</tbody>
</table>
<p>Paying more often saves only a small amount on its own, because the balance comes down a little sooner each month. Almost all the benefit of the fortnightly trick comes from the extra month's repayment each year, about $3,600, and you'd get much the same result by adding $300 a month to monthly repayments.</p>
<p>Check how your lender sets fortnightly repayments. Some use half the monthly amount, which gives the big saving. Others use the "true" fortnightly equivalent, which saves almost nothing.</p>

<h2>What can get in the way</h2>
<ul>
<li><strong>Fixed-rate loans</strong> often cap extra repayments (for example $10,000 a year) and may charge break costs if you pay more. Variable loans usually allow unlimited extra repayments.</li>
<li><strong>Rate changes</strong> shift all these numbers. When rates rise, the same extra repayment saves even more interest. When they fall, many lenders lower your minimum repayment. If you keep paying the old, higher amount, you get a free extra repayment every month.</li>
<li><strong>Higher-interest debts first.</strong> A credit card at 20% or a car loan at 9% costs more than a 6% home loan, so extra money usually does more good there.</li>
<li><strong>An emergency buffer</strong> matters. An offset or redraw balance can serve as one, as long as you can actually reach it.</li>
</ul>

<h2>Try it on your own loan</h2>
<p>The examples above use one loan. The <a href="https://mortgage.ozbox.org/">mortgage payoff calculator</a> shows the balance graph for your own amount, rate and extra repayments, and the <a href="https://mortgage.ozbox.org/extra-repayments/">extra repayments page</a> compares several amounts side by side.</p>

<p class="note">This article is general information, not financial advice. The figures are illustrative, calculated with monthly interest at a constant 6% rate. Your lender's fees, rate changes and daily interest will give slightly different results. Consider your own situation, or speak with a licensed adviser, before making decisions.</p>`,
},
{
  slug: 'what-winning-lotto-numbers-look-like',
  title: 'Is 1-2-3-4-5-6 a bad lotto ticket? What winning numbers really look like',
  short: 'What winning numbers look like',
  desc: "Every lotto ticket has the same odds, but draws aren't shapeless. Exact counts of consecutive pairs, repeats, odd/even splits and birthday numbers in Australian lotto.",
  cat: 'Odds & Probability',
  date: '2026-12-11',
  tools: [
    ['https://lotto.ozbox.org/saturday-lotto/', 'Saturday Lotto odds calculator'],
    ['https://lotto.ozbox.org/guides/how-lottery-odds-work/', 'How lottery odds work'],
    ['https://paradox.ozbox.org/gamblers-fallacy/', 'Gambler\'s fallacy simulator'],
  ],
  body: `<p class="lede">Nobody has ever seen 1, 2, 3, 4, 5, 6 come up in Saturday Lotto, yet it has exactly the same chance as the ticket you played last week: 1 in 8,145,060. The difference is not in the ticket but in how many other tickets look like it. This guide counts them.</p>

<h2>Every ticket has the same odds</h2>
<p>Saturday Lotto (Gold Lotto in Queensland) draws six winning numbers from a barrel of 45, plus two supplementary numbers. The number of different sets of six you can choose from 45 is:</p>
<p class="formula">C(45, 6) = (45 × 44 × 43 × 42 × 41 × 40) ÷ (6 × 5 × 4 × 3 × 2 × 1) = 8,145,060</p>
<p>The barrel doesn't know which balls have friendly-looking numbers on them, so each of those 8,145,060 sets is equally likely to be the winning six. 1, 2, 3, 4, 5, 6 is one set. So is 7, 13, 22, 31, 38, 44. Each has a 1 in 8,145,060 chance on any Saturday.</p>
<p>So why does 1-2-3-4-5-6 feel so unlikely? Because we don't remember draws as exact sets. We remember them as shapes: "a bit spread out", "a couple close together", "mostly low". Some shapes cover millions of tickets and some cover a handful. The rest of this guide counts how many tickets fall into each shape, which is what really decides what a typical draw looks like.</p>

<h2>Counting a pattern: how often do two numbers sit side by side?</h2>
<p>Take one pattern and count it exactly: draws where at least two of the six winning numbers are consecutive, like 17 and 18.</p>
<p>It's easier to count the opposite, draws with no two numbers next to each other, and subtract. Here is the trick. Take a ticket with no neighbours and write it in order, say 3, 9, 15, 24, 30, 41. Now subtract 0 from the smallest, 1 from the next, 2 from the next, and so on up to 5 from the largest. You get 3, 8, 13, 21, 26, 36: six different numbers from 1 to 40.</p>
<p>That squeeze works in both directions. Every set of six from 1 to 40 stretches back out (add 0, 1, 2, 3, 4, 5) into exactly one Saturday Lotto ticket with no neighbours. So the number of tickets with no consecutive numbers is:</p>
<p class="formula">C(40, 6) = 3,838,380</p>
<p>That leaves 8,145,060 minus 3,838,380 = 4,306,680 tickets with at least one consecutive pair. That's 52.9% of all tickets, so a little more than half of all Saturday Lotto draws include two numbers side by side. Most people guess far lower, which is why so few hand-picked tickets include a pair.</p>
<p>The same squeeze works for any game: for k numbers chosen from n, the no-neighbours count is C(n − k + 1, k).</p>

<h2>What a typical Saturday Lotto draw looks like</h2>
<p>Counting every pattern the same way gives a clear picture of a normal draw. Each figure below is an exact count of tickets out of 8,145,060, so it is also the chance that a given Saturday's six winning numbers have that shape.</p>
<div class="tablewrap"><table>
<thead><tr><th>Pattern in the six winning numbers</th><th>Tickets with it</th><th>Share of draws</th></tr></thead>
<tbody>
<tr><td>At least one of last week's winning numbers comes up again</td><td>4,882,437</td><td>59.9% (about 6 in 10)</td></tr>
<tr><td>At least two consecutive numbers</td><td>4,306,680</td><td>52.9% (about half)</td></tr>
<tr><td>Two, three or four odd numbers</td><td>6,623,540</td><td>81.3% (about 4 in 5)</td></tr>
<tr><td>Numbers add up to between 108 and 168</td><td>5,562,590</td><td>68.3% (about 2 in 3)</td></tr>
<tr><td>All six numbers are 31 or lower ("birthday numbers")</td><td>736,281</td><td>9.0% (about 1 in 11)</td></tr>
<tr><td>All six numbers odd, or all six even</td><td>175,560</td><td>2.2% (about 1 in 46)</td></tr>
<tr><td>Six numbers in a row, like 1 to 6 or 22 to 27</td><td>40</td><td>1 in about 204,000</td></tr>
</tbody></table></div>
<p>A few of these deserve a closer look.</p>
<p><strong>Repeats are normal.</strong> C(39, 6) = 3,262,623 tickets avoid all six of last week's numbers, so 6 draws in 10 bring back at least one. A number that "just came up" is not less likely to come up again, and a number that hasn't appeared for months is not due. The barrel has no memory.</p>
<p><strong>Birthday tickets miss most draws.</strong> In about 10 Saturdays out of 11, at least one winning number is 32 or higher. A ticket made only of birthdays can still win, at the usual 1 in 8,145,060, but it can never match a draw like that.</p>
<p><strong>The sum clusters in the middle.</strong> Six numbers from 45 average 138 when added up. 105,690 tickets sum to exactly 138. Only one ticket sums to 21, the lowest total possible: 1, 2, 3, 4, 5, 6.</p>
<p><strong>Six in a row is the rarest shape here.</strong> There are only 40 runs of six consecutive numbers (1 to 6, up to 40 to 45). With one Saturday draw a week, you'd expect to wait around 3,900 years to see any of them.</p>

<h2>Oz Lotto and Powerball: bigger tickets, more clumping</h2>
<p>The same counts for the seven-number games show that the more numbers you draw from a smaller barrel, the more often patterns turn up. Powerball's figures are for its seven main numbers (7 from 35); the Powerball itself comes from a separate barrel.</p>
<div class="tablewrap"><table>
<thead><tr><th>Pattern in the winning numbers</th><th>Saturday Lotto (6 from 45)</th><th>Oz Lotto (7 from 47)</th><th>Powerball (7 from 35)</th></tr></thead>
<tbody>
<tr><td>At least two consecutive numbers</td><td>53%</td><td>64%</td><td>77%</td></tr>
<tr><td>At least one repeat from the previous draw</td><td>60%</td><td>70%</td><td>82%</td></tr>
<tr><td>All numbers 31 or lower</td><td>9%</td><td>4%</td><td>39%</td></tr>
</tbody></table></div>
<p>In Powerball, three draws in four include a consecutive pair, and four in five bring back a number from the week before. A ticket that carefully avoids both is betting against the most common shapes.</p>

<h2>So which numbers should you pick?</h2>
<p>It makes no difference to your chance of winning. Every set of numbers has the same odds, whether it looks random or not, and the counts above describe draws, not your ticket.</p>
<p>What your choice can change is how many people you'd share a prize with. Division 1 is split between every winning entry, so a set that lots of people play, such as 1 to 6 or a spread of birthdays, would pay less per winner if it came up. A Quick Pick avoids that without any effort. <a href="https://lotto.ozbox.org/guides/biggest-powerball-jackpots/">How often the Powerball jackpot is shared</a> looks at real draws.</p>
<p>The <a href="https://lotto.ozbox.org/saturday-lotto/">odds calculator</a> works out every division for standard games, Pick entries and System entries, and <a href="https://lotto.ozbox.org/guides/how-lottery-odds-work/">How lottery odds work</a> walks through the counting behind them. Lotto is entertainment: play with money you're happy to spend.</p>
<p class="small">If gambling is affecting you or someone you know, free and confidential help is available from <a href="https://www.gamblinghelponline.org.au/">Gambling Help Online</a> or on 1800 858 858.</p>`,
},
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
