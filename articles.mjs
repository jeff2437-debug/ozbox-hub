// Original explainer articles for ozbox.org. Newest first.
// cat: one of 'Money', 'Odds & Probability', 'Cars & Energy', 'Food'
export const ARTICLES = [
{
  slug: 'is-cooking-takeaway-at-home-cheaper',
  title: 'Is cooking takeaway at home really cheaper?',
  short: 'Takeaway vs home cooking',
  desc: 'Eight popular Australian takeaway dishes costed against home versions: price per serve, time in the kitchen, what you save per hour, and when buying it wins.',
  cat: 'Food',
  date: '2026-12-28',
  toolsTitle: 'The recipes',
  tools: [
    ['https://fakeaway.ozbox.org/', 'All the Fakeaway Oz recipes, with costs per serve'],
    ['https://fakeaway.ozbox.org/recipes/roast-pork-banh-mi-rolls/', 'Roast pork banh mi rolls'],
    ['https://fakeaway.ozbox.org/recipes/air-fryer-chicken-schnitzel/', 'Air fryer chicken schnitzel'],
    ['https://fakeaway.ozbox.org/healthier-swaps/', 'Healthier swaps'],
  ],
  body: `<p class="lede">Yes, for every dish we've costed. Across eight takeaway favourites, the ingredients for a home version came to a little over a third of the shop price. But the saving runs from about $3 a serve to nearly $14, and once you count your time, some dishes are far better value to make than others.</p>

<h2>Eight dishes, side by side</h2>
<p>These figures come from our own recipe site, <a href="https://fakeaway.ozbox.org/">Fakeaway Oz</a>. The home cost uses typical Coles and Woolworths prices in late 2026 for the version closest to the original.</p>
<div class="tablewrap"><table>
<thead><tr><th>Dish (one serve)</th><th>Takeaway</th><th>At home</th><th>You save</th></tr></thead>
<tbody>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/air-fryer-chicken-schnitzel/">Chicken schnitzel</a></td><td>$17.00</td><td>$3.28</td><td>$13.72</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/roast-pork-banh-mi-rolls/">Roast pork banh mi</a></td><td>$16.90</td><td>$4.63</td><td>$12.27</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/char-siu-pork-with-rice/">Char siu pork with rice</a></td><td>$17.00</td><td>$4.82</td><td>$12.18</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/bondi-burger/">Bondi-style chicken burger</a></td><td>$14.95</td><td>$5.82</td><td>$9.13</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/lemon-chicken/">Lemon chicken</a></td><td>$11.00</td><td>$4.48</td><td>$6.52</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/sweet-and-sour-pork/">Sweet and sour pork</a></td><td>$11.00</td><td>$5.57</td><td>$5.43</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/chicken-burritos/">Chicken burrito</a></td><td>$9.50</td><td>$6.25</td><td>$3.25</td></tr>
<tr><td><a href="https://fakeaway.ozbox.org/recipes/char-siu-pork-rice-paper-rolls/">Rice paper roll (each)</a></td><td>$4.70</td><td>$1.77</td><td>$2.93</td></tr>
</tbody></table></div>
<p>One of each would cost $102.05 to buy and $36.62 in ingredients to make.</p>

<h2>How fair is the comparison?</h2>
<p>Takeaway prices vary a lot between suburbs, and between ordering at the counter and through an app. Some of ours need explaining:</p>
<ul>
<li><strong>Schnitzel and char siu pork</strong> use our own estimates of a typical shop price. The schnitzel price is for a shop meal, while the home cost is for the schnitzel alone, so sides would shrink that gap.</li>
<li><strong>The banh mi and burger</strong> are delivery-app prices. A suburban bakery usually charges less for a banh mi.</li>
<li><strong>Lemon chicken and sweet and sour pork</strong> are half of a $22 dish that feeds two. Rice isn't included on the takeaway side.</li>
<li><strong>The burrito</strong> is up against a mini burrito from a value menu. Ours is a much bigger serve, at about 590 g, so the $3.25 saving undersells it.</li>
</ul>
<p>Delivery and service fees aren't included. If you order through an app, add those to the takeaway side.</p>

<h2>What your time is worth</h2>
<p>Ingredients are only half the story. This table takes the saving on a whole batch and divides it by the time spent preparing and cooking. Marinating and resting are left out, because you can do something else.</p>
<div class="tablewrap"><table>
<thead><tr><th>Batch</th><th>Prep and cooking</th><th>Saved per batch</th><th>Saved per hour (about)</th></tr></thead>
<tbody>
<tr><td>Roast pork banh mi (8 rolls)</td><td>30 min</td><td>$98</td><td>$196</td></tr>
<tr><td>Chicken schnitzel (makes 4)</td><td>30 min</td><td>$55</td><td>$110</td></tr>
<tr><td>Char siu pork with rice (3 serves)</td><td>40 min</td><td>$37</td><td>$55</td></tr>
<tr><td>Rice paper rolls (10 rolls)</td><td>45 min</td><td>$29</td><td>$39</td></tr>
<tr><td>Bondi-style burger (makes 2)</td><td>30 min</td><td>$18</td><td>$37</td></tr>
<tr><td>Lemon chicken (3 serves)</td><td>40 min</td><td>$20</td><td>$29</td></tr>
<tr><td>Sweet and sour pork (3 serves)</td><td>45 min</td><td>$16</td><td>$22</td></tr>
<tr><td>Chicken burritos (makes 4)</td><td>50 min</td><td>$13</td><td>$16</td></tr>
</tbody></table></div>
<p>The order changes. What matters most is <strong>batch size</strong>. The banh mi uses ready-roasted pork, so half an hour gives you eight rolls. The burger saves more per serve than a rice paper roll, but one batch only makes two.</p>
<p>These numbers assume you would have bought every serve. Eight banh mi for one person isn't a $98 saving if you'd only have bought one. And takeaway takes time as well: ordering, driving, parking and waiting can easily use up 20 minutes.</p>

<h2>The costs people forget</h2>
<h3>Whole packets</h3>
<p>Our home costs count only what a recipe uses: two tablespoons of a sauce, not the bottle. That's fair if you'll use the rest. It isn't if the bottle sits in the fridge door until you throw it out.</p>
<p>Say you make the burritos for the first time and spend $15 on spices and sauces you didn't have. The batch saves $13, so you're $2 behind. Make them again from the same jars and you're ahead. The first go is the dear one.</p>
<h3>Food you don't finish</h3>
<p>Half a lettuce and most of a bunch of coriander can cancel out a small saving. Choosing two dishes in the same week that share ingredients helps. Our rice paper rolls and char siu pork with rice both start with the same marinated pork.</p>
<h3>Power</h3>
<p>This one is smaller than most people expect. A 1,500-watt air fryer running flat out for 15 minutes uses 0.375 kWh. At 35 cents a kWh, that's about 13 cents for the whole batch. If those units are a mystery, see <a href="/articles/kw-vs-kwh-explained/">kW vs kWh explained</a>.</p>

<h2>Is it healthier?</h2>
<p>Not automatically. A home burger with the same mayo, cheese and salt is still that burger. The difference is that you decide what goes in. Each Fakeaway Oz recipe has a second, healthier version, and for most dishes the sodium drops sharply:</p>
<div class="tablewrap"><table>
<thead><tr><th>Dish (one serve)</th><th>Closest to the original</th><th>Healthier version</th><th>Change in sodium</th></tr></thead>
<tbody>
<tr><td>Sweet and sour pork</td><td>1,257 mg</td><td>138 mg</td><td>89% less</td></tr>
<tr><td>Bondi-style burger</td><td>1,581 mg</td><td>416 mg</td><td>74% less</td></tr>
<tr><td>Chicken schnitzel</td><td>564 mg</td><td>216 mg</td><td>62% less</td></tr>
<tr><td>Char siu pork with rice</td><td>1,077 mg</td><td>475 mg</td><td>56% less</td></tr>
<tr><td>Chicken burrito</td><td>1,610 mg</td><td>1,249 mg</td><td>22% less</td></tr>
</tbody></table></div>
<p>Both columns are our own home recipes, estimated from typical product labels. They don't show what's in any shop's version. Serving sizes differ a little too: the healthier burrito is smaller, for example. The suggested upper limit for Australian adults is 2,000 mg of sodium a day, so the saltier burger alone would use up more than three-quarters of it.</p>
<p>The healthier versions aren't dearer, either. Seven of the eight cost less than the original style, and the burger costs 6 cents more.</p>

<h2>When buying it wins</h2>
<ul>
<li><strong>You're cooking for one</strong> and won't eat or freeze the leftovers.</li>
<li><strong>The recipe needs several things you'll never use again.</strong></li>
<li><strong>The shop has a good value menu.</strong> The burrito was one of our smallest savings because we compared it with a cheap one.</li>
<li><strong>You're worn out.</strong> A night off has a value that doesn't fit in a table.</li>
</ul>

<h2>What it adds up to</h2>
<p>Swap one takeaway night a week for home-made Bondi-style burgers for two and you'd save about $18 each time, or roughly $950 over a year. Swap one lemon chicken for two a fortnight and it's about $340.</p>
<p>If you want the most back for the least effort, start with something that makes a big batch, uses a shortcut like ready-roasted pork or pre-sliced chicken, and shares its ingredients with another meal. Then check your own numbers. What you normally pay and what's already in your pantry matter more than our averages.</p>
<p class="small">Prices are estimates from late 2026 and will vary by shop and suburb. We're not affiliated with any of the restaurants or brands behind the originals.</p>`,
},
{
  slug: 'australian-inventions-quiz',
  title: 'Australian inventions quiz: true, partly true or false?',
  short: 'Australian inventions quiz',
  desc: 'Did Australia invent Wi-Fi, the black box, MRI or GPS? Ten popular claims, and you decide which are true, partly true or false.',
  cat: 'History & Science',
  date: '2026-12-26',
  toolsTitle: 'Related reading',
  tools: [
    ['/articles/australian-inventions-true-or-false/', 'Australian inventions FAQ: all 21 answers explained'],
    ['/articles/how-to-spot-a-misleading-statistic/', 'How to spot a misleading statistic'],
    ['https://paradox.ozbox.org/', 'Paradox Lab: puzzles where intuition gets it wrong'],
  ],
  body: `<p class="lede">Do you know which inventions come from Australia? Lists of "great Australian inventions" get shared a lot, and some of the claims on them don't hold up. Try these 10 and see how you go. A claim is partly true when there's a real Australian link but the claim goes too far.</p>

<div id="iq" class="quiz" aria-live="polite"><p>The quiz needs JavaScript. You can <a href="/articles/australian-inventions-true-or-false/">read all the answers</a> instead.</p></div>
<script>
(function(){
var D=[["Australia invented the black box flight recorder.", 0, "David Warren developed it in Melbourne in the 1950s."], ["Australia invented the bionic ear (the multi-channel cochlear implant).", 0, "Graeme Clark's Melbourne team fitted the first multi-channel implant in 1978."], ["Australia invented the polymer banknote.", 0, "The Reserve Bank, CSIRO and the University of Melbourne issued the first one in 1988."], ["Australia invented the flu drug Relenza.", 0, "CSIRO scientists in Melbourne first made it in 1989."], ["Australia invented the ute.", 0, "Lew Bandt designed it at Ford in Geelong, and it went on sale in 1934."], ["Australia invented the wine cask.", 0, "Tom Angove of Renmark came up with the bag-in-a-box cask in 1964."], ["Australia invented the dual-flush toilet.", 0, "Caroma released the first practical one in 1980."], ["Australia invented the rotary clothesline.", 0, "Rotary hoists were made in Geelong from 1911, and the Hills Hoist in Adelaide from 1945."], ["Australia invented spray-on skin for burns.", 0, "Fiona Wood and Marie Stoner developed it in Perth from 1993."], ["Australia invented atomic absorption spectroscopy.", 0, "A CSIRO team led by Alan Walsh developed it in Melbourne in the 1950s."], ["Australia invented grey-scale ultrasound imaging.", 0, "The Ultrasonics Institute in Sydney made it a world first from 1970."], ["Australia invented Wi-Fi.", 1, "A CSIRO team invented a key part of it, but Wi-Fi as a whole was an international effort."], ["Australia invented Google Maps.", 1, "It began in Sydney, but the idea came from two Danish brothers."], ["Australia invented the pacemaker.", 1, "Sydney doctors built an early external one in 1926. The implanted kind came from Sweden in 1958."], ["Australia invented ultrasound scanning.", 1, "Scanning began in Glasgow in 1958. Australia added grey-scale imaging."], ["Australia invented penicillin.", 1, "Adelaide-born Howard Florey turned it into a medicine, but the work was done in Oxford."], ["Australia invented refrigeration.", 1, "James Harrison made ice by machine in Geelong in 1851, but an American patented a refrigerating machine in the 1830s."], ["Australia invented the cervical cancer vaccine.", 1, "Its key technology came from the University of Queensland, and drug companies turned it into the vaccine."], ["Australia invented the tank.", 1, "Lancelot de Mole's 1912 design was rejected, and Britain built its own tanks separately."], ["Australia invented MRI scanning.", 2, "It was developed in the United States and Britain."], ["Australia invented GPS.", 2, "The United States Department of Defense built it."]];
var L=['True','Partly true','False'];
var box=document.getElementById('iq'),qs,i,score,picked;
function start(){qs=D.slice();for(var k=qs.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=qs[k];qs[k]=qs[j];qs[j]=t}qs=qs.slice(0,10);i=0;score=0;show()}
function show(){picked=false;var q=qs[i];box.innerHTML='<p class="qn">Question '+(i+1)+' of 10 · Score '+score+'</p><p class="qc">'+q[0]+'</p><div class="qb">'+L.map(function(l,n){return '<button type="button" data-n="'+n+'">'+l+'</button>'}).join('')+'</div><p class="qf" id="qf"></p>'}
function end(){var m=score>=9?'Expert level.':score>=6?'Well done.':score>=3?'Some of these are trickier than they look.':'These claims fool a lot of people.';box.innerHTML='<p class="qc">You scored '+score+' out of 10.</p><p>'+m+'</p><p><a href="/articles/australian-inventions-true-or-false/">See all 21 answers explained</a></p><button type="button" id="qagain" class="qgo">Play again</button>';document.getElementById('qagain').focus()}
box.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
if(b.id==='qnext'){i++;if(i<10)show();else end();return}
if(b.id==='qagain'){start();return}
if(picked)return;picked=true;var n=+b.dataset.n,q=qs[i],ok=n===q[1];if(ok)score++;
box.querySelectorAll('.qb button').forEach(function(x){x.disabled=true;if(+x.dataset.n===q[1])x.classList.add('right');else if(x===b)x.classList.add('wrong')});
document.getElementById('qf').innerHTML='<strong>'+(ok?'Correct.':'Not quite. The answer is '+L[q[1]].toLowerCase()+'.')+'</strong> '+q[2]+'<button type="button" id="qnext" class="qgo">'+(i<9?'Next question':'See your score')+'</button>';
document.getElementById('qnext').focus()});
start();
})();
</script>
<p><a href="/articles/australian-inventions-true-or-false/">Skip the quiz and read the answers</a></p>`,
},
{
  slug: 'australian-inventions-true-or-false',
  title: 'Australian inventions FAQ: what is true, partly true and false',
  short: 'Australian inventions FAQ',
  desc: 'Did Australia invent Wi-Fi, the black box, MRI or GPS? 21 popular Australian invention claims checked and sorted into true, partly true and false.',
  cat: 'History & Science',
  date: '2026-12-26',
  toolsTitle: 'Related reading',
  tools: [
    ['/articles/australian-inventions-quiz/', 'Australian inventions quiz'],
    ['/articles/how-to-spot-a-misleading-statistic/', 'How to spot a misleading statistic'],
    ['https://paradox.ozbox.org/', 'Paradox Lab: puzzles where intuition gets it wrong'],
    ['https://ev.ozbox.org/ev-myths/', 'EV myths and concerns: what the evidence says'],
  ],
  body: `<p class="lede">Lists of "great Australian inventions" get shared a lot, and some of the claims on them don't hold up. Here are 21 popular claims checked against the record. True means it was first made in Australia by people living and working here. Partly true means there's a real Australian link but the claim goes too far. False means it was made elsewhere. Want to test yourself first? <a href="/articles/australian-inventions-quiz/">Try the quiz</a>.</p>

<h2>True: invented in Australia</h2>

<details class="faq"><summary>Did an Australian invent the black box flight recorder?</summary>
<p><strong>True.</strong> David Warren, born on Groote Eylandt in the Northern Territory, came up with the idea in Melbourne while working at the Aeronautical Research Laboratories on the 1953 Comet airliner crashes. His recorder captured both cockpit voices and instrument readings, and could be reused. Some earlier devices logged a few flight readings, but they were single-use, recorded no voices and weren't practical for everyday airline flights.</p>
</details>

<details class="faq"><summary>Did Australia invent the bionic ear?</summary>
<p><strong>True, for the multi-channel cochlear implant used today.</strong> Graeme Clark, born in Camden, New South Wales, led the University of Melbourne team behind the first multi-channel implant, fitted at the Royal Victorian Eye and Ear Hospital in 1978. An American, William House, had earlier made a simpler single-channel implant, so "Australia invented the cochlear implant" goes slightly too far.</p>
</details>

<details class="faq"><summary>Were plastic banknotes invented in Australia?</summary>
<p><strong>True.</strong> The Reserve Bank of Australia, CSIRO and the University of Melbourne developed the polymer banknote, first issued in 1988 for the bicentenary. A few countries had tried notes printed on a paper-like plastic fabric in the early 1980s, but the Australian note is widely described as the first true polymer banknote.</p>
</details>

<details class="faq"><summary>Was the flu drug Relenza invented in Australia?</summary>
<p><strong>True.</strong> Zanamivir, sold as Relenza, was first made in 1989 by scientists at CSIRO working with the Victorian College of Pharmacy (now part of Monash University), led by Peter Colman and Joseph Varghese, with funding from the Australian company Biota.</p>
</details>

<details class="faq"><summary>Is the ute an Australian invention?</summary>
<p><strong>True.</strong> Lew Bandt, a designer at Ford Australia in Geelong, designed the coupé utility after a farmer's wife reportedly asked for a car she could drive to church on Sunday and use to take pigs to market on Monday. Ford released it in 1934. Similar American models came later, from 1936.</p>
</details>

<details class="faq"><summary>Did an Australian invent the wine cask?</summary>
<p><strong>True.</strong> Tom Angove of Angove's winery in Renmark, South Australia, came up with the bag-in-a-box wine cask in 1964 and patented it. Others later improved the design, but the idea started with him.</p>
</details>

<details class="faq"><summary>Is the dual-flush toilet Australian?</summary>
<p><strong>True.</strong> The Australian company Caroma released the first practical dual-flush toilet in 1980. A Japanese two-lever design from 1960 didn't catch on, so Caroma's is the one that spread around the world.</p>
</details>

<details class="faq"><summary>Was the rotary clothesline invented in Australia?</summary>
<p><strong>True.</strong> The rotary clothesline grew up in South Australia and Victoria. An Adelaide foundry applied for a patent on a rotary drying rack in 1895, Gilbert Toyne of Geelong sold rotary hoists from 1911, and Lance Hill began making the Hills Hoist in his Adelaide backyard in 1945.</p>
</details>

<details class="faq"><summary>Did an Australian invent spray-on skin?</summary>
<p><strong>True.</strong> Fiona Wood and Marie Stoner developed spray-on skin cells for burns patients in Perth from 1993. Wood was born in England and moved to Perth in 1987, so the invention was made here by an Australian surgeon.</p>
</details>

<details class="faq"><summary>What is atomic absorption spectroscopy, and is it Australian?</summary>
<p><strong>True.</strong> It is a way of measuring tiny amounts of metals in a sample, used in labs around the world for testing water, soil, food and blood. A CSIRO team in Melbourne led by Alan Walsh developed the modern method in the 1950s.</p>
</details>

<details class="faq"><summary>Did Australia invent grey-scale ultrasound?</summary>
<p><strong>True.</strong> From 1970, the Ultrasonics Institute in Sydney, led by George Kossoff, added grey-scale imaging to its scanners. It was a world first, and it is why ultrasound can show soft tissue such as a baby in the womb in clear detail.</p>
</details>

<h2>Partly true: a real link, but the claim goes too far</h2>

<details class="faq"><summary>Did Australia invent Wi-Fi?</summary>
<p><strong>Partly true.</strong> A CSIRO team led by John O'Sullivan solved a key problem with fast indoor wireless networking: radio signals bounce off walls and arrive at slightly different times, scrambling the data. Their fix, patented in 1992, splits data across many frequencies at once, and it became part of the wireless standards that Wi-Fi uses. Wi-Fi as a whole, including the standards and the name, was put together internationally. So the fair claim is that a crucial part of Wi-Fi was invented in Australia.</p>
</details>

<details class="faq"><summary>Was Google Maps invented in Australia?</summary>
<p><strong>Partly true.</strong> Google Maps began in 2003 in a spare bedroom in Sydney, at a start-up called Where 2 Technologies. The idea came from two Danish brothers, Lars and Jens Rasmussen, who built it with Noel Gordon, an Australian, and Stephen Ma. Google bought the company in 2004. It started in Australia, but it wasn't an all-Australian invention.</p>
</details>

<details class="faq"><summary>Did Australia invent the pacemaker?</summary>
<p><strong>Partly true.</strong> In 1926, Mark Lidwill of Royal Prince Alfred Hospital and physicist Edgar Booth of the University of Sydney built a portable, mains-powered device to keep a failing heart beating. It was a genuine early pacemaker. The implanted pacemaker that people think of today was first fitted in Sweden in 1958.</p>
</details>

<details class="faq"><summary>Did Australia invent ultrasound?</summary>
<p><strong>Partly true.</strong> Medical ultrasound scanning was first used in hospitals in Glasgow, Scotland, in 1958. The Australian contribution came soon after: a Sydney team built Australia's first practical scanner in 1961 and then made grey-scale imaging a world first (see above).</p>
</details>

<details class="faq"><summary>Did an Australian invent penicillin?</summary>
<p><strong>Partly true.</strong> Alexander Fleming discovered penicillin in London. Howard Florey, born in Adelaide, led the Oxford team that turned it into a medicine in about 1939 to 1943, which saved millions of lives. So an Australian was central to it, but the work was done in England.</p>
</details>

<details class="faq"><summary>Was refrigeration invented in Australia?</summary>
<p><strong>Partly true.</strong> James Harrison, a Scottish-born printer and engineer, had a mechanical ice-making machine running in Geelong in 1851, one of the earliest practical ones. But an American, Jacob Perkins, had patented a refrigerating machine in the 1830s.</p>
</details>

<details class="faq"><summary>Was the cervical cancer vaccine invented in Australia?</summary>
<p><strong>Partly true.</strong> Ian Frazer and Jian Zhou developed the basic technology behind Gardasil at the University of Queensland. Frazer was born in Scotland and Zhou in China. The vaccine was then made into a product and sold by the drug companies Merck and CSL under licence.</p>
</details>

<details class="faq"><summary>Did an Australian invent the tank?</summary>
<p><strong>Partly true at best.</strong> Lancelot de Mole of South Australia sent a design for a tracked armoured vehicle to the British War Office in 1912, and it was rejected. Britain developed its own tanks separately during World War I. A 1919 inquiry praised his design and repaid his costs, but it made no award for the invention itself.</p>
</details>

<h2>False: not Australian</h2>

<details class="faq"><summary>Did Australia invent MRI?</summary>
<p><strong>False.</strong> Magnetic resonance imaging was developed in the United States and Britain in the 1970s. Paul Lauterbur in New York and Peter Mansfield in Nottingham shared the 2003 Nobel Prize for it, and the American doctor Raymond Damadian patented an early use of the idea for detecting cancer.</p>
</details>

<details class="faq"><summary>Did Australia invent GPS?</summary>
<p><strong>False.</strong> GPS was built by the United States Department of Defense from the 1970s. The nearest Australian link is Google Maps, which started in Sydney (see above), but that is a mapping app that uses GPS, not GPS itself.</p>
</details>

<h2>The short version</h2>
<ol>
<li>Australia has a strong record in medical devices and science: the bionic ear, spray-on skin, grey-scale ultrasound and Relenza all started here.</li>
<li>Everyday inventions like the ute, the wine cask, the Hills Hoist and the dual-flush toilet are Australian too.</li>
<li>Wi-Fi and Google Maps have real Australian roots, but each was a wider effort.</li>
<li>MRI and GPS are not Australian inventions.</li>
</ol>

<h2>Sources</h2>
<ul class="sources">
<li>National Museum of Australia, <a href="https://www.nma.gov.au/defining-moments/resources/wi-fi">Wi-Fi</a></li>
<li>National Health and Medical Research Council, <a href="https://www.nhmrc.gov.au/sites/default/files/documents/attachments/resources/Medical-ultrasound-Impact-case-Study.pdf">Medical ultrasound impact case study</a></li>
<li>Atlassian, <a href="https://www.atlassian.com/blog/teamwork/why-google-maps-almost-didnt-reach-its-destination">Why Google Maps almost didn't reach its destination</a></li>
<li>BBC Science Focus, <a href="https://www.sciencefocus.com/science/who-really-invented-the-mri-machine/">Who really invented the MRI machine?</a></li>
<li>Wikipedia, <a href="https://en.wikipedia.org/wiki/List_of_Australian_inventions">List of Australian inventions</a>, with the individual articles on each invention and inventor</li>
</ul>

<p class="note">Spotted a claim we've got wrong, or one we've missed? Email <a href="mailto:contact@ozbox.org">contact@ozbox.org</a> and we'll check it.</p>`,
},
{
  slug: 'compound-interest-explained',
  title: 'Compound interest: the number that runs your finances',
  short: 'Compound interest explained',
  desc: 'How compounding works, the rule of 72, and why it builds savings and super but makes credit card debt snowball. Worked Australian examples and a calculator.',
  cat: 'Money',
  date: '2026-12-22',
  tools: [
    ['https://mortgage.ozbox.org/', 'Mortgage payoff calculator'],
    ['https://mortgage.ozbox.org/extra-repayments/', 'Extra repayments calculator'],
    ['https://mortgage.ozbox.org/pay-off-mortgage-in-10-15-or-20-years/', 'Pay off a mortgage in 10, 15 or 20 years'],
    ['/articles/paying-off-a-loan-faster/', 'The maths of paying off a loan faster'],
  ],
  body: `<p class="lede">Compound interest is interest on interest. On its own that sounds minor, but over decades it decides how big your super gets, how long your home loan takes and how fast a credit card balance grows. It works the same way in both directions. Here's how it works, with worked Australian examples and a calculator to try your own numbers.</p>

<h2>Simple interest vs compound interest</h2>
<p>Put $10,000 somewhere that pays 5% a year.</p>
<p>With <strong>simple interest</strong>, you earn 5% of the original $10,000, which is $500, every year. After 30 years you have $10,000 + 30 × $500 = $25,000.</p>
<p>With <strong>compound interest</strong>, each year's interest is added to the balance, and next year's 5% is worked out on the bigger amount. Year one pays $500, year two pays $525, year three about $551, and so on.</p>
<div class="tablewrap"><table>
<thead><tr><th>After</th><th>Simple interest</th><th>Compound interest</th><th>Difference</th></tr></thead>
<tbody>
<tr><td>1 year</td><td>$10,500</td><td>$10,500</td><td>$0</td></tr>
<tr><td>5 years</td><td>$12,500</td><td>$12,763</td><td>$263</td></tr>
<tr><td>10 years</td><td>$15,000</td><td>$16,289</td><td>$1,289</td></tr>
<tr><td>20 years</td><td>$20,000</td><td>$26,533</td><td>$6,533</td></tr>
<tr><td>30 years</td><td>$25,000</td><td>$43,219</td><td>$18,219</td></tr>
</tbody>
</table></div>
<p>For the first few years the two are almost the same. Then the gap opens up quickly. Simple interest grows in a straight line, while compound interest grows by the same <em>percentage</em> each year, so the dollar amounts keep getting bigger. The formula is:</p>
<p class="formula">balance = starting amount × (1 + rate)<sup>years</sup> = $10,000 × 1.05<sup>30</sup> = $43,219</p>

<h2>How often it compounds</h2>
<p>Interest can be added yearly, quarterly, monthly or daily. The more often it's added, the sooner it starts earning interest of its own. Here's $10,000 at 5% a year for 10 years:</p>
<div class="tablewrap"><table>
<thead><tr><th>Interest added</th><th>After 10 years</th><th>Effective yearly rate</th></tr></thead>
<tbody>
<tr><td>Yearly</td><td>$16,289</td><td>5.00%</td></tr>
<tr><td>Quarterly</td><td>$16,436</td><td>5.09%</td></tr>
<tr><td>Monthly</td><td>$16,470</td><td>5.12%</td></tr>
<tr><td>Daily</td><td>$16,487</td><td>5.13%</td></tr>
</tbody>
</table></div>
<p>The difference is real but small. The rate and the number of years matter far more than how often interest is added. When comparing savings accounts, look at the rate first, and remember that a high "bonus" rate often depends on conditions such as depositing a set amount each month.</p>

<h2>The rule of 72</h2>
<p>A handy shortcut: divide 72 by the yearly interest rate to get roughly how many years it takes for money to double.</p>
<div class="tablewrap"><table>
<thead><tr><th>Rate per year</th><th>Rule of 72</th><th>Exact doubling time</th></tr></thead>
<tbody>
<tr><td>2%</td><td>36 years</td><td>35.0 years</td></tr>
<tr><td>3%</td><td>24 years</td><td>23.4 years</td></tr>
<tr><td>4%</td><td>18 years</td><td>17.7 years</td></tr>
<tr><td>6%</td><td>12 years</td><td>11.9 years</td></tr>
<tr><td>8%</td><td>9 years</td><td>9.0 years</td></tr>
<tr><td>10%</td><td>7.2 years</td><td>7.3 years</td></tr>
<tr><td>20%</td><td>3.6 years</td><td>3.8 years</td></tr>
</tbody>
</table></div>
<p>It's accurate to within a few months for everyday rates. (The exact figure comes from logarithms; 72 is used because it's close to the right answer and divides neatly by 2, 3, 4, 6, 8, 9 and 12.)</p>
<p>The rule works for anything that grows by a steady percentage. At 3% inflation, prices double in about 24 years. A credit card balance at 20% doubles in under four years if nothing is paid off. And at 6% a year, money doubles roughly every 12 years, so over 36 years it doubles three times: $10,000 becomes about $80,000.</p>

<h2>Time is the biggest ingredient</h2>
<p>Because compounding speeds up as the years go on, <em>when</em> money goes in matters more than almost anything else. Compare two savers who each put $200 a month into an investment earning 7% a year:</p>
<ul>
<li><strong>Saver A</strong> starts at 25, stops at 35 and never adds another cent. Total paid in: $24,000.</li>
<li><strong>Saver B</strong> starts at 35 and keeps going until 67. Total paid in: $76,800.</li>
</ul>
<div class="tablewrap"><table>
<thead><tr><th></th><th>Paid in</th><th>Balance at 67</th></tr></thead>
<tbody>
<tr><td>Saver A (age 25 to 35 only)</td><td>$24,000</td><td>$323,000</td></tr>
<tr><td>Saver B (age 35 to 67)</td><td>$76,800</td><td>$286,000</td></tr>
<tr><td>Both (age 25 to 67)</td><td>$100,800</td><td>$609,000</td></tr>
</tbody>
</table></div>
<p>Saver A paid in less than a third as much and still ends up ahead, because A's money had an extra ten years to compound. Real investments don't earn a smooth 7% every year, but the pattern holds: early dollars do the heavy lifting.</p>

<h2>Super: compounding over a whole career</h2>
<p>Superannuation is where most Australians feel compounding most. Since 1 July 2025 employers pay 12% of ordinary earnings into super. On an $80,000 salary that's $9,600 a year, or about $8,160 after the 15% contributions tax.</p>
<p>Keep that up for 40 years (ignoring pay rises and inflation to keep it simple) and the contributions add up to $326,400. Here's what the balance could look like at two different rates of return after fees and tax:</p>
<div class="tablewrap"><table>
<thead><tr><th>Return per year</th><th>Contributions</th><th>Balance after 40 years</th><th>Earned by compounding</th></tr></thead>
<tbody>
<tr><td>6%</td><td>$326,400</td><td>$1,262,900</td><td>$936,500</td></tr>
<tr><td>5%</td><td>$326,400</td><td>$985,700</td><td>$659,300</td></tr>
</tbody>
</table></div>
<p>Two things stand out. Most of the final balance is growth, not contributions. And a single percentage point, which is roughly the gap between a low-fee fund and a high-fee one, is worth about $277,000 by the end. Fees compound too, against you, which is why a small-looking yearly fee can matter so much over a career.</p>

<h2>When compounding works against you</h2>
<p>Everything above applies in reverse when you owe money. Interest that isn't paid off gets added to the balance, and then it attracts interest of its own.</p>
<h3>Credit cards</h3>
<p>Australian credit cards commonly charge around 20% a year on purchases, worked out daily and charged monthly. Once you carry a balance, the interest-free days usually stop as well. Here's a $5,000 balance at 20%, with no new spending, paid off in different ways:</p>
<div class="tablewrap"><table>
<thead><tr><th>Monthly repayment</th><th>Time to clear $5,000</th><th>Interest paid</th></tr></thead>
<tbody>
<tr><td>Minimum: 2% of the balance (at least $25)</td><td>40 years 6 months</td><td>$18,500</td></tr>
<tr><td>Minimum: 3% of the balance (at least $25)</td><td>14 years 10 months</td><td>$5,400</td></tr>
<tr><td>Fixed $200 a month</td><td>2 years 9 months</td><td>$1,500</td></tr>
<tr><td>Fixed $500 a month</td><td>1 year</td><td>$500</td></tr>
</tbody>
</table></div>
<p>At 20% a year, interest is about 1.7% of the balance each month. A 2% minimum repayment barely gets ahead of it, so the balance shrinks very slowly and the minimum shrinks with it. That's why your credit card statement shows how long it would take to pay off the balance making only minimum repayments. Paying a fixed amount, even a modest one, cuts years off.</p>
<h3>Home loans</h3>
<p>A home loan charges interest on the balance each month too, but your regular repayment covers that interest plus a bit of principal, so the interest never piles up on itself. That's the point of a principal and interest loan. Even so, at 6% over 30 years, total interest can be more than the amount borrowed. Every extra dollar you pay stops that dollar being charged interest for the rest of the loan, which is compounding working for you. <a href="/articles/paying-off-a-loan-faster/">The maths of paying off a loan faster</a> walks through this, and the <a href="https://mortgage.ozbox.org/">ozbox mortgage calculator</a> shows it for your own loan.</p>

<h2>Inflation: the quiet compounding</h2>
<p>Prices compound as well. At 3% inflation, in 10 years $100 will buy only what about $74 buys today, and in 20 years only what about $55 buys today. Cash that earns less than inflation is shrinking in real terms, even while the balance goes up.</p>
<p>A useful rough guide is the <strong>real return</strong>: your interest rate minus inflation. A savings account at 5% with 3% inflation grows your buying power by about 2% a year, and a little less once tax on the interest is taken out. In Australia, interest on savings is taxed at your marginal rate, which slows compounding. Super's lower tax rate is a big part of why it grows faster.</p>

<h2>Try your own numbers</h2>
<div id="ci-calc" style="background:#fff;border:1px solid #d8e0ea;border-radius:12px;padding:.9rem 1.1rem;margin:1rem 0">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:.7rem">
<label>Starting amount ($)<br><input id="ci-p" type="number" inputmode="decimal" min="0" step="100" value="10000" style="width:100%;padding:.4rem;font:inherit"></label>
<label>Added each month ($)<br><input id="ci-m" type="number" inputmode="decimal" min="0" step="10" value="200" style="width:100%;padding:.4rem;font:inherit"></label>
<label>Interest rate (% a year)<br><input id="ci-r" type="number" inputmode="decimal" min="0" max="50" step="0.1" value="5" style="width:100%;padding:.4rem;font:inherit"></label>
<label>Years<br><input id="ci-y" type="number" inputmode="numeric" min="1" max="60" step="1" value="20" style="width:100%;padding:.4rem;font:inherit"></label>
</div>
<p id="ci-out" aria-live="polite" style="margin:.9rem 0 0"></p>
<div class="tablewrap"><table id="ci-tab"></table></div>
<p class="small">Interest is added monthly at a steady rate. Real returns go up and down, and fees and tax are not included.</p>
</div>
<script>
(function(){
  var $=function(id){return document.getElementById(id)};
  var fmt=function(x){return '$'+Math.round(x).toLocaleString('en-AU')};
  function run(){
    var p=Math.max(0,+$('ci-p').value||0), m=Math.max(0,+$('ci-m').value||0),
        r=Math.max(0,+$('ci-r').value||0)/100, y=Math.min(60,Math.max(1,Math.round(+$('ci-y').value||1)));
    var i=r/12, b=p, rows=[], step=y<=10?1:(y<=30?5:10);
    for(var k=1;k<=y*12;k++){
      b=b*(1+i)+m;
      if(k%12===0&&((k/12)%step===0||k/12===y)){var yr=k/12, paid=p+m*k; rows.push('<tr><td>'+yr+'</td><td>'+fmt(paid)+'</td><td>'+fmt(b-paid)+'</td><td>'+fmt(b)+'</td></tr>');}
    }
    var paid=p+m*y*12;
    var dbl=r>0?' At this rate, money doubles in about '+(Math.log(2)/(12*Math.log(1+i))).toFixed(1)+' years.':'';
    $('ci-out').innerHTML='After '+y+' years: <strong>'+fmt(b)+'</strong>. You put in '+fmt(paid)+' and interest added '+fmt(b-paid)+'.'+dbl;
    $('ci-tab').innerHTML='<thead><tr><th>Year</th><th>Paid in</th><th>Interest</th><th>Balance</th></tr></thead><tbody>'+rows.join('')+'</tbody>';
  }
  ['ci-p','ci-m','ci-r','ci-y'].forEach(function(id){$(id).addEventListener('input',run)});
  run();
})();
</script>

<h2>The short version</h2>
<ol>
<li>Compounding grows by a percentage, so it starts slowly and speeds up. Time matters more than anything.</li>
<li>Divide 72 by the rate to estimate how many years it takes to double.</li>
<li>Small rate differences, including fees, become large dollar differences over decades.</li>
<li>Debt compounds too. Pay more than the minimum on credit cards, and clear high-rate debts first.</li>
<li>Compare returns with inflation to see whether your money is really growing.</li>
</ol>

<p class="note">This article is general information, not financial advice. The figures are illustrative, calculated at steady rates with no fees or tax unless stated. Real investment returns vary from year to year, and your own super fund, card and loan terms will differ. Consider your own situation, or speak with a licensed adviser, before making decisions.</p>`,
},
{
  slug: 'how-to-spot-a-misleading-statistic',
  title: 'How to spot a misleading statistic',
  short: 'Spotting misleading statistics',
  desc: 'Relative vs absolute risk, averages vs medians, cherry-picked time frames, survivorship bias, Simpson\'s paradox and truncated chart axes, each with a simple example.',
  cat: 'Odds & Probability',
  date: '2026-12-21',
  tools: [
    ['https://paradox.ozbox.org/simpsons-paradox/', "Simpson's paradox simulator"],
    ['https://paradox.ozbox.org/false-positive-paradox/', 'The false positive paradox'],
    ['https://paradox.ozbox.org/regression-to-the-mean/', 'Regression to the mean'],
    ['https://paradox.ozbox.org/will-rogers-phenomenon/', 'The Will Rogers phenomenon'],
  ],
  body: `<p class="lede">Most misleading statistics aren't false. The numbers are usually right, but they're chosen, framed or drawn in a way that points you towards the wrong conclusion. Here are six of the most common tricks, each with a simple made-up example, and the question to ask when you see one.</p>

<h2>1. Relative risk without absolute risk</h2>
<p>"Eating X <strong>doubles</strong> your risk of disease Y." It sounds alarming. But double what?</p>
<p>If the risk goes from 1 in 10,000 to 2 in 10,000, that's a 100% increase in <em>relative</em> risk, but the <em>absolute</em> risk has gone up by just 1 in 10,000, or 0.01 percentage points. If the risk goes from 10% to 20%, that's the same "doubling" and a much bigger deal.</p>
<table>
<thead><tr><th></th><th>Before</th><th>After</th><th>Relative change</th><th>Absolute change</th></tr></thead>
<tbody>
<tr><td>Rare outcome</td><td>1 in 10,000</td><td>2 in 10,000</td><td>+100%</td><td>+1 person in 10,000</td></tr>
<tr><td>Common outcome</td><td>1,000 in 10,000</td><td>2,000 in 10,000</td><td>+100%</td><td>+1,000 people in 10,000</td></tr>
</tbody>
</table>
<p>The same trick works in reverse: a medicine that "cuts the risk by 50%" might take it from 2% to 1%. Both numbers are true, but the absolute one tells you how much it matters to you.</p>
<p><strong>Ask:</strong> out of how many people, before and after?</p>

<h2>2. The average that nobody earns</h2>
<p>Ten people work at a small company. Nine earn $60,000 and the owner earns $1,060,000. The <strong>average (mean)</strong> salary is $160,000, which is true, and also more than nine of the ten people earn.</p>
<p>The <strong>median</strong>, the middle value when everyone is lined up in order, is $60,000. That's much closer to what a typical person there earns.</p>
<p>Whenever a few very large values pull a total up, as with incomes, house prices, wealth or the size of insurance claims, the average and the median can tell completely different stories. That's why house prices are usually reported as medians.</p>
<p><strong>Ask:</strong> is that the mean or the median, and are a few huge values dragging it?</p>

<h2>3. The cherry-picked time frame</h2>
<p>A fund advertises "up 40% since March!" Here's its made-up history:</p>
<table>
<thead><tr><th>Date</th><th>Unit price</th></tr></thead>
<tbody>
<tr><td>January</td><td>$1.50</td></tr>
<tr><td>March (the low point)</td><td>$1.00</td></tr>
<tr><td>December</td><td>$1.40</td></tr>
</tbody>
</table>
<p>From March to December it really did rise 40%. From January to December it fell about 7%. Choosing the starting point after a crash makes almost anything look like a winner, and choosing a peak makes almost anything look like a failure.</p>
<p><strong>Ask:</strong> why does the period start and end there, and what does a longer window show?</p>

<h2>4. Survivorship bias</h2>
<p>"Old houses were built to last. Look how many 100-year-old Queenslanders are still standing." But you only see the old houses that survived. The badly built ones from 1925 fell down, rotted or were demolished decades ago.</p>
<p>The same thing happens with investment funds (the worst ones close, so the survivors' average looks great), business advice ("successful founders all dropped out of uni", but so did many who failed), and even WWII bombers. Engineers studying bullet holes on planes that came back realised the armour belonged where the holes <em>weren't</em>, because planes hit there didn't return.</p>
<p><strong>Ask:</strong> what happened to the ones you can't see?</p>

<h2>5. Simpson's paradox: the trend that flips</h2>
<p>Two surgeons each did 300 operations. Here are their (made-up) success rates:</p>
<table>
<thead><tr><th></th><th>Routine cases</th><th>Complex cases</th><th>Overall</th></tr></thead>
<tbody>
<tr><td>Dr A</td><td>95 of 100 (95%)</td><td>120 of 200 (60%)</td><td>215 of 300 (72%)</td></tr>
<tr><td>Dr B</td><td>180 of 200 (90%)</td><td>50 of 100 (50%)</td><td>230 of 300 (77%)</td></tr>
</tbody>
</table>
<p>Dr A has the better success rate on routine cases <em>and</em> on complex cases, yet Dr B has the better rate overall. There's no mistake in the numbers. Dr A takes on twice as many complex cases, and complex cases fail more often, which drags Dr A's overall figure down.</p>
<p>A league table of "overall success rates" would rank the better surgeon second. The same reversal turns up in university admissions, drug trials and school results.</p>
<p><strong>Ask:</strong> are the groups being compared made up of the same mix? <a href="https://paradox.ozbox.org/simpsons-paradox/">Try Simpson's paradox for yourself</a>.</p>

<h2>6. The truncated chart axis</h2>
<p>Two charts of the same numbers: sales rose from 102 to 106 units, about 4%.</p>
<div class="charts" style="display:flex;gap:1rem;flex-wrap:wrap;margin:1rem 0">
<figure style="margin:0;flex:1;min-width:220px"><svg viewBox="0 0 220 170" role="img" aria-label="Bar chart with the axis starting at 100: the second bar looks three times taller">
<line x1="40" y1="140" x2="210" y2="140" stroke="#888"/><line x1="40" y1="10" x2="40" y2="140" stroke="#888"/>
<text x="34" y="144" font-size="11" text-anchor="end">100</text><text x="34" y="14" font-size="11" text-anchor="end">107</text>
<rect x="65" y="102.9" width="50" height="37.1" fill="#4cc3ff"/><rect x="140" y="28.6" width="50" height="111.4" fill="#0d2340"/>
<text x="90" y="158" font-size="11" text-anchor="middle">Last year</text><text x="165" y="158" font-size="11" text-anchor="middle">This year</text>
</svg><figcaption>Axis starts at 100: looks like sales tripled.</figcaption></figure>
<figure style="margin:0;flex:1;min-width:220px"><svg viewBox="0 0 220 170" role="img" aria-label="Bar chart with the axis starting at zero: the two bars look almost the same">
<line x1="40" y1="140" x2="210" y2="140" stroke="#888"/><line x1="40" y1="10" x2="40" y2="140" stroke="#888"/>
<text x="34" y="144" font-size="11" text-anchor="end">0</text><text x="34" y="14" font-size="11" text-anchor="end">110</text>
<rect x="65" y="19.5" width="50" height="120.5" fill="#4cc3ff"/><rect x="140" y="14.7" width="50" height="125.3" fill="#0d2340"/>
<text x="90" y="158" font-size="11" text-anchor="middle">Last year</text><text x="165" y="158" font-size="11" text-anchor="middle">This year</text>
</svg><figcaption>Axis starts at 0: a small rise, as it really was.</figcaption></figure>
</div>
<p>Starting a bar chart's axis above zero exaggerates differences, because readers judge bars by their length. (Line charts are different: they can reasonably zoom in, because readers look at the slope, but the axis labels should still make the scale obvious.)</p>
<p><strong>Ask:</strong> where does the axis start, and what are the actual numbers?</p>

<h2>Two more worth knowing</h2>
<ul>
<li><strong>Ignoring the base rate.</strong> A test that's "99% accurate" can still be wrong most of the time it says yes, if the thing it tests for is rare. See <a href="https://paradox.ozbox.org/false-positive-paradox/">the false positive paradox</a>.</li>
<li><strong>Regression to the mean.</strong> Speed cameras installed after a record year of crashes will usually "work", because an unusually bad year tends to be followed by a more normal one anyway. See <a href="https://paradox.ozbox.org/regression-to-the-mean/">regression to the mean</a>.</li>
</ul>

<h2>A quick checklist</h2>
<ol>
<li>Out of how many? Look for the absolute numbers, not just percentages.</li>
<li>Mean or median? Could a few extreme values be pulling it?</li>
<li>Why this time period? What does a longer view show?</li>
<li>Who's missing from the data?</li>
<li>Are the groups being compared actually alike?</li>
<li>Where does the chart's axis start?</li>
</ol>
<p>None of these require advanced maths, just the habit of asking one more question before accepting the headline.</p>`,
},
{
  slug: 'why-lottery-jackpots-jackpot',
  title: 'Why lottery jackpots jackpot, and what it means for your odds',
  short: 'Why lottery jackpots jackpot',
  desc: 'How Australian lottery jackpots roll over, why huge jackpots sell far more tickets and get split more often, and how much each dollar is really worth at $5 million vs $150 million.',
  cat: 'Odds & Probability',
  date: '2026-12-18',
  tools: [
    ['https://lotto.ozbox.org/', 'Lotto odds calculator'],
    ['https://lotto.ozbox.org/powerball/', 'Powerball odds'],
    ['https://lotto.ozbox.org/oz-lotto/', 'Oz Lotto odds'],
  ],
  body: `<p class="lede">When the Powerball jackpot hits $100 million, queues form at newsagents that are empty in a normal week. Your chance of winning hasn't changed at all. What has changed is how much a winning ticket is worth, and how many other people are likely to be holding one too.</p>

<h2>How a jackpot builds</h2>
<p>Every lottery game sets aside part of each ticket's price as a prize pool, and splits that pool between divisions. In Powerball, Division 1 gets the biggest slice, about 31.5% of the prize pool. The rest is spread across the lower divisions, from matching all seven numbers without the Powerball down to two numbers plus the Powerball.</p>
<p>If nobody matches all seven numbers and the Powerball, the Division 1 money isn't paid out. It rolls into the next draw and the next draw's Division 1 share is added on top. That is a <strong>jackpot</strong>. Lower divisions are paid every draw. Only the top prize keeps growing.</p>
<p>The organisers also manage the advertised jackpot so it moves in round, attention-grabbing steps ($30 million, $50 million, $80 million), sometimes adding a big jump after a run of unwon draws. In October 2026, Powerball climbed to $100 million after five draws in a row without a Division 1 winner.</p>

<h2>Why jackpots happen so often</h2>
<p>A standard Powerball game has a <strong>1 in 134,490,400</strong> chance of winning Division 1. Even if millions of games are sold, there's a good chance nobody wins in any one draw.</p>
<p>Suppose 12 million games are sold for a $5 million draw. If everyone picked numbers at random, the chance that <em>anyone</em> wins is only about 8.5%. Roughly eleven draws in twelve would roll over. So jackpots are not bad luck. With odds this long and a few million entries, rolling over is the normal outcome, and that's by design. Big jackpots sell tickets.</p>

<h2>Bigger jackpots, more tickets, more sharing</h2>
<p>Sales rise steeply with the jackpot. People who never play buy a ticket "because it's so big", syndicates form at work, and regular players buy more games. More tickets means:</p>
<ul>
<li>The jackpot is more likely to be won, because more combinations are covered.</li>
<li>If <em>you</em> win, you're more likely to <strong>share</strong> the prize with other winners.</li>
</ul>
<p>The prize is split equally between everyone who wins Division 1. Two winners got $50 million each when Powerball's pool reached $100 million in August 2018. So a ticket's real value isn't the advertised jackpot. It's the jackpot divided by however many people you'd share it with.</p>

<h2>Australia's biggest lottery jackpots</h2>
<p>All of Australia's biggest jackpots have been Powerball, and they show the sharing effect clearly: the largest prizes were often split.</p>
<table>
<thead><tr><th>Draw</th><th>Division 1 jackpot</th><th>Winning entries</th></tr></thead>
<tbody>
<tr><td>February 2024</td><td>$200 million (the record)</td><td>2, $100 million each</td></tr>
<tr><td>October 2022</td><td>$160 million</td><td>3</td></tr>
<tr><td>May 2024</td><td>$150 million</td><td>1, in Adelaide: the biggest individual win</td></tr>
<tr><td>December 2026</td><td>$150 million</td><td>2, $75 million each</td></tr>
<tr><td>January 2019</td><td>$107 million</td><td>1, in Sydney</td></tr>
<tr><td>June 2025</td><td>$100 million</td><td>1, an unregistered ticket that had still not been claimed late in 2026</td></tr>
</tbody>
</table>
<p>The record $200 million draw came after six weeks in a row with no Division 1 winner. One winning entry was a 50-game QuickPick bought online by a couple from Singleton in NSW; the other belonged to a Queensland woman. If you buy a ticket for a big draw, registering it with your account means you can't miss a prize like the unclaimed one from June 2025.</p>

<h2>What a dollar is really worth</h2>
<p>Here's a rough model of one Powerball game at different jackpot sizes. Ticket sales are our own illustrative estimates, and we assume everyone picks random numbers. A standard game costs about $1.58 including the retailer's commission (the base price is $1.40 per game).</p>
<table>
<thead><tr><th>Advertised jackpot</th><th>Games sold (estimate)</th><th>Chance someone wins</th><th>Your expected prize if you win</th><th>Division 1 value per $1 spent</th></tr></thead>
<tbody>
<tr><td>$5 million</td><td>12 million</td><td>8.5%</td><td>$4.8 million</td><td>2c</td></tr>
<tr><td>$20 million</td><td>20 million</td><td>14%</td><td>$18.6 million</td><td>9c</td></tr>
<tr><td>$50 million</td><td>40 million</td><td>26%</td><td>$43 million</td><td>20c</td></tr>
<tr><td>$100 million</td><td>90 million</td><td>49%</td><td>$73 million</td><td>34c</td></tr>
<tr><td>$150 million</td><td>140 million</td><td>65%</td><td>$93 million</td><td>44c</td></tr>
</tbody>
</table>
<p>How to read it: at a $100 million jackpot, the chance of winning Division 1 is still 1 in 134 million. If you did win, you'd expect to share with some other winners about half the time, so the expected payout is about $73 million rather than $100 million. Multiply the chance by the payout, and each dollar you spend "buys" about 34 cents of Division 1 value.</p>
<p>Two things stand out:</p>
<ul>
<li><strong>Big jackpots really are better value</strong>, per dollar, than small ones. The prize grows much faster than the sharing does.</li>
<li><strong>They still lose money on average.</strong> Even at $150 million, Division 1 returns well under half of what you pay. The lower divisions add some more back, but the whole prize pool is only a share of sales. In the long run, every ticket costs more than it returns.</li>
</ul>

<h2>Popular numbers make sharing worse</h2>
<p>The model above assumes everyone picks at random. Real players don't. Thousands of people play birthdays (numbers 1 to 31), lucky 7s, patterns on the ticket, or last week's winning numbers. If the winning numbers happen to be popular ones, the jackpot can be split many ways.</p>
<p>You can't change your odds of winning. Every combination is equally likely. But you can slightly improve your <em>expected share</em> by avoiding popular picks: use numbers above 31, avoid neat patterns, or take a QuickPick, which is random. It's a small edge on a very small chance, but it's the only legitimate one there is.</p>

<h2>What about tax?</h2>
<p>In Australia, lottery prizes are generally not taxed as income, and Division 1 is paid as a lump sum rather than an annual instalment. That's one reason Australian jackpots compare well with US ones, where an advertised "billion dollar" prize is an annuity paid over decades and shrinks a lot after tax. The interest earned once you invest the winnings is taxable as usual.</p>

<h2>Putting the odds in perspective</h2>
<p>A 1 in 134 million chance is hard to picture. If you played one Powerball game every week for 60 years, about 3,100 games in all, your chance of ever winning Division 1 would be about <strong>1 in 43,000</strong>. Buying ten games a week for 60 years only brings that to around 1 in 4,300.</p>
<p>So the healthiest way to see a lottery ticket is as a few dollars of entertainment, a chance to daydream, rather than a financial plan. A bigger jackpot makes the daydream bigger and each ticket slightly better value, but it doesn't make playing profitable.</p>

<h2>Check the odds for each game</h2>
<p>The <a href="https://lotto.ozbox.org/">lotto odds calculator</a> shows the chance of every division for Powerball, Oz Lotto, Saturday Lotto and Set for Life, for standard and system entries.</p>

<p class="note"><strong>Gamble responsibly.</strong> Lotteries should be fun and affordable. If gambling is causing problems for you or someone you know, free, confidential help is available 24/7 from Gambling Help Online on <strong>1800 858 858</strong> or at <a href="https://www.gamblinghelponline.org.au/">gamblinghelponline.org.au</a>.</p>

<h2>Sources</h2>
<ul class="sources">
<li>Powerball Division 1 odds and prize pool shares: <a href="https://www.powerball.net/australia/prizes">powerball.net</a>; <a href="https://lotterywest.wa.gov.au/games/powerball">Lotterywest</a></li>
<li>Powerball game price: <a href="https://www.lotterywest.wa.gov.au/games/powerball-update">Lotterywest Powerball update</a></li>
<li>October 2026 $100 million jackpot: <a href="https://www.ibtimes.co.uk/australia-powerball-jackpot-reaches-100-million-1824676">IBTimes</a></li>
<li>Past Powerball jackpots: <a href="https://en.wikipedia.org/wiki/Powerball_(Australia)">Wikipedia</a>; <a href="https://lotterywest.wa.gov.au/lotterywest/media-centre/powerball-makes-history-with-tonight2019s-200-million-jackpot">Lotterywest</a>; <a href="https://www.ozlotteries.com/blog/powerball-jackpots-to-150-million">Oz Lotteries</a>; <a href="https://thenightly.com.au/lifestyle/powerball-results-draw-1594-pair-of-aussies-win-75-million-each-after-splitting-record-150m--c-23249617">The Nightly</a></li>
</ul>`,
},
{
  slug: 'cost-to-run-a-car-australia',
  title: 'What it really costs to run a car in Australia',
  short: 'What it costs to run a car',
  desc: 'Fuel or charging, rego, insurance, servicing, tyres and depreciation, added up per year and per km for a petrol, hybrid and electric small SUV, using December 2026 prices.',
  cat: 'Cars & Energy',
  date: '2026-12-16',
  tools: [
    ['https://ev.ozbox.org/total-cost/', 'EV vs petrol total cost calculator'],
    ['https://ev.ozbox.org/running-costs/', 'EV running costs calculator'],
    ['https://ev.ozbox.org/charging-cost-by-state/', 'EV charging cost by state'],
    ['https://ev.ozbox.org/novated-lease/', 'Novated lease calculator'],
  ],
  body: `<p class="lede">Most people judge a car's running cost by what they pay at the bowser. Fuel is a big cost, but it usually isn't the biggest. Once you add rego, insurance, servicing, tyres and the value the car loses each year, a typical small SUV costs <strong>around $7,500 to $8,200 a year</strong> to own, or roughly 50 to 55 cents for every kilometre driven.</p>

<h2>The three cars</h2>
<p>To compare like with like, we use three similar small SUVs, each driven 15,000 km a year and registered in Queensland:</p>
<ul>
<li><strong>Petrol:</strong> bought for $35,000, using 7.5 litres per 100 km.</li>
<li><strong>Hybrid (self-charging):</strong> bought for $40,000, using 4.5 litres per 100 km.</li>
<li><strong>Electric:</strong> bought for $42,000, using 17 kWh per 100 km from the wall, including charging losses.</li>
</ul>
<p>These are representative figures, not any particular model. Your own car, driving and location will shift every line below, so treat this as a framework rather than a quote.</p>

<h2>Fuel and charging</h2>
<p>Australian petrol prices have swung hard in 2026. Wholesale prices hit record highs earlier in the year during the Middle East conflict, then fell back. In the week to 6 December, the national average for regular unleaded was <strong>194.4 cents a litre</strong>. We use $1.95 a litre.</p>
<ul>
<li>Petrol: 1,125 litres a year × $1.95 = <strong>$2,194</strong></li>
<li>Hybrid: 675 litres a year × $1.95 = <strong>$1,316</strong></li>
</ul>
<p>For electricity, household rates in 2026 mostly sit between 30 and 35 cents per kWh on a standard flat-rate plan. What an EV costs to charge depends heavily on <em>where</em> and <em>when</em> you charge:</p>
<ul>
<li>Home, flat rate 32c/kWh: 2,550 kWh × $0.32 = <strong>$816</strong></li>
<li>Home, off-peak or solar-soaked, about 15c/kWh: <strong>$383</strong></li>
<li>Mostly public fast chargers, about 60c/kWh: <strong>$1,530</strong></li>
</ul>
<p>An EV owner who can't charge at home and relies on fast chargers pays more than the hybrid owner does for fuel. Charging at home, especially off-peak or from your own solar, is where most of an EV's running-cost advantage comes from.</p>

<h2>Registration</h2>
<p>Queensland charges rego by cylinder count, and electric cars go in the cheapest group. As at 1 October 2026, a four-cylinder car costs <strong>$864.50 to $880.50</strong> a year including CTP insurance, and an electric car costs <strong>$782.15 to $798.15</strong>. We use $870 for the petrol and hybrid and $790 for the EV. Other states set rego differently, so the gap may be smaller or larger where you live.</p>

<h2>Insurance</h2>
<p>Comprehensive insurance varies enormously with your age, postcode, driving history and excess, so any single figure is a guess. We assume $1,300 a year for the petrol car, $1,350 for the hybrid and $1,500 for the EV. EVs often cost a little more to insure because repairs and parts can be dearer. Get quotes on the exact model before you buy. The difference between insurers can be larger than the difference between cars.</p>

<h2>Servicing and tyres</h2>
<p>EVs have no oil, spark plugs or timing belts, so scheduled servicing is cheaper. We assume about $450 a year for the petrol and hybrid and $250 for the EV. Hybrids often need little more servicing than a petrol car, and their brakes last longer because regenerative braking does much of the work.</p>
<p>Tyres go the other way. EVs are heavier and deliver torque instantly, so tyres tend to wear faster. Assuming a set of four costs $800, and lasts 45,000 km on the petrol and hybrid but 35,000 km on the EV, tyres cost about <strong>$267</strong> and <strong>$343</strong> a year respectively.</p>

<h2>Depreciation: the cost nobody sees</h2>
<p>Depreciation is the value your car loses each year. You don't pay it as a bill, but you feel it when you sell. For most new cars it is the <strong>largest single cost</strong>.</p>
<p>We assume over five years the petrol car loses 45% of its value, the hybrid 40% (hybrids have held value well), and the EV 50% (EV resale values have been weaker as new models get cheaper and better). Spread over five years, that's about <strong>$3,150</strong>, <strong>$3,200</strong> and <strong>$4,200</strong> a year. These percentages are assumptions. Used-car prices move with the market, and EV resale in particular is hard to predict.</p>

<h2>Adding it all up</h2>
<table>
<thead><tr><th>Per year, 15,000 km</th><th>Petrol</th><th>Hybrid</th><th>EV (home, 32c)</th></tr></thead>
<tbody>
<tr><td>Fuel or charging</td><td>$2,194</td><td>$1,316</td><td>$816</td></tr>
<tr><td>Rego incl. CTP (Qld)</td><td>$870</td><td>$870</td><td>$790</td></tr>
<tr><td>Insurance</td><td>$1,300</td><td>$1,350</td><td>$1,500</td></tr>
<tr><td>Servicing</td><td>$450</td><td>$450</td><td>$250</td></tr>
<tr><td>Tyres</td><td>$267</td><td>$267</td><td>$343</td></tr>
<tr><td><strong>Running costs</strong></td><td><strong>$5,081</strong></td><td><strong>$4,253</strong></td><td><strong>$3,699</strong></td></tr>
<tr><td>Depreciation</td><td>$3,150</td><td>$3,200</td><td>$4,200</td></tr>
<tr><td><strong>Total per year</strong></td><td><strong>$8,231</strong></td><td><strong>$7,453</strong></td><td><strong>$7,899</strong></td></tr>
<tr><td><strong>Cents per km</strong></td><td><strong>55c</strong></td><td><strong>50c</strong></td><td><strong>53c</strong></td></tr>
</tbody>
</table>
<p>A few things stand out:</p>
<ul>
<li><strong>On running costs alone, the EV is cheapest</strong>: about $1,400 a year less than the petrol car. With off-peak or solar charging, the gap grows to about $1,800.</li>
<li><strong>Depreciation evens things out.</strong> The EV's higher price and faster value loss cancel much of its running-cost saving. In this example the hybrid comes out cheapest overall, but the three are within about $800 a year of each other.</li>
<li><strong>Fuel is less than a third of the total</strong> for the petrol car, and under a seventh for the EV.</li>
</ul>
<p>Finance isn't included. If you borrow to buy the car, interest adds to all three, and more to the dearer ones. A five-year $40,000 car loan at 8% costs roughly $2,900 in interest in its first year.</p>

<h2>What changes the answer</h2>
<ul>
<li><strong>How far you drive.</strong> Depreciation, rego and insurance barely change with distance, while fuel scales with it. The more you drive, the more a cheap-to-run car pays off. At 25,000 km a year, the EV and hybrid pull further ahead of petrol.</li>
<li><strong>Where you charge.</strong> As shown above, the EV's charging bill can be anywhere from under $400 to over $1,500 a year.</li>
<li><strong>Fuel prices.</strong> Every 20-cent rise in petrol adds about $225 a year to the petrol car and $135 to the hybrid.</li>
<li><strong>Road user charges.</strong> EV drivers currently pay no fuel excise. Several states, including NSW and WA, have proposed per-kilometre charges for EVs of roughly 2.5 to 3 cents per km, although timing keeps shifting. At 3c/km that would add about $450 a year to our EV.</li>
<li><strong>Novated leasing.</strong> Battery EVs under the luxury car tax threshold are currently exempt from fringe benefits tax when salary packaged, which can change the picture dramatically for employees who can use it. <a href="https://ev.ozbox.org/ev-fbt-changes-2027/">Changes to that exemption are planned from 2027</a>.</li>
<li><strong>Buying used.</strong> A two- or three-year-old car has already taken the steepest part of its depreciation, which can make the total much lower for any type.</li>
</ul>

<h2>Work out your own numbers</h2>
<p>Swap in your own price, distance, fuel price and electricity rate with the <a href="https://ev.ozbox.org/total-cost/">EV vs petrol total cost calculator</a>. To see how much charging would cost on your power plan, try the <a href="https://ev.ozbox.org/running-costs/">running costs calculator</a> or the <a href="https://ev.ozbox.org/charging-cost-by-state/">charging cost by state</a> page.</p>

<h2>Sources</h2>
<ul class="sources">
<li>Australian Institute of Petroleum, national average unleaded price for the week ending 6 December 2026, as reported by <a href="https://wisevoter.com/world/au/2026/12/10/australia-unleaded-petrol-price-falls-december-2026">WiseVoter</a>; <a href="https://aip.com.au/pricing/terminal-gate-prices/">AIP terminal gate prices</a></li>
<li>Electricity usage rates of 30–35c/kWh in 2026: <a href="https://www.mozo.com.au/best/energy.html">Mozo, citing AER reference data</a></li>
<li>Queensland registration fees as at 1 October 2026: <a href="https://www.qld.gov.au/transport/registration/costs/fees">Queensland Government</a></li>
<li>Proposed EV road user charges: <a href="https://www.nsw.gov.au/driving-boating-and-transport/road-user-charge">NSW Government</a>; <a href="https://www.whichcar.com.au/?p=522211">WhichCar on the WA charge</a></li>
<li>Whole-of-life running costs for specific models: <a href="https://www.racq.com.au/articles/car-reviews/2026-racq-vehicle-operating-costs-report">RACQ 2026 Vehicle Operating Costs report</a></li>
</ul>

<p class="note">This article is general information, not financial advice. Insurance, servicing, tyre and depreciation figures are illustrative assumptions, not quotes. Prices are as at mid-December 2026 and change often.</p>`,
},
{
  slug: 'probability-puzzles-that-fool-everyone',
  title: 'Four probability puzzles that fool almost everyone',
  short: 'Four probability puzzles',
  desc: 'Two children, shared birthdays, a box of gold coins and two coin-flip patterns: four short probability puzzles where intuition says one thing and the maths says another, each with a worked answer.',
  cat: 'Odds & Probability',
  date: '2026-12-14',
  tools: [
    ['https://paradox.ozbox.org/boy-or-girl-paradox/', 'Boy or girl paradox simulator'],
    ['https://paradox.ozbox.org/birthday-paradox/', 'Birthday paradox simulator'],
    ['https://paradox.ozbox.org/bertrands-box-paradox/', "Bertrand's box simulator"],
    ['https://paradox.ozbox.org/penneys-game/', "Penney's game"],
  ],
  body: `<p class="lede">Probability is full of questions where your gut gives a confident answer and the maths says otherwise. Here are four of the best. Try each one before you read the answer.</p>

<h2>1. The two children</h2>
<p>A family has two children.</p>
<ul>
<li><strong>(a)</strong> You learn that at least one is a boy. What's the chance both are boys?</li>
<li><strong>(b)</strong> You learn that the <em>oldest</em> is a boy. What's the chance both are boys?</li>
<li><strong>(c)</strong> You learn that at least one is a boy <em>born on a Tuesday</em>. Now what's the chance?</li>
</ul>
<p><strong>Answers: (a) 1/3, (b) 1/2, (c) 13/27.</strong></p>
<p>In (a) there are four equally likely families: boy-boy, boy-girl, girl-boy and girl-girl. Knowing there's a boy rules out girl-girl, so one of the remaining three is boy-boy. In (b) the older child is a boy, which leaves boy-boy or boy-girl, so it's 1/2.</p>
<p>For (c), picture each child as a sex plus a day of the week. That's 14 possibilities per child and 196 for the pair. Pairs with at least one Tuesday boy number 14 + 14 − 1 = 27. Of those, 7 + 7 − 1 = 13 are boy-boy. Mentioning the weekday gives you extra information, which is why the answer moves from 1/3 to nearly 1/2.</p>
<p class="formula">P(both boys | a Tuesday boy) = 13 ÷ 27 ≈ 0.48</p>

<h2>2. The birthday problem</h2>
<p>How many people do you need in a room before there's a better-than-even chance that two of them share a birthday?</p>
<p><strong>Answer: just 23.</strong></p>
<p>It's easier to work out the chance that <em>nobody</em> shares one: 365/365 × 364/365 × 363/365 and so on, down to 343/365 for the 23rd person. That comes to about 49.3%, so a shared birthday is about 50.7% likely. The surprise is that 23 people make 253 different pairs, and any one of them could match.</p>
<div class="tablewrap"><table>
<thead><tr><th>People in the room</th><th>Chance two share a birthday</th></tr></thead>
<tbody>
<tr><td>10</td><td>12%</td></tr>
<tr><td>23</td><td>51%</td></tr>
<tr><td>30</td><td>71%</td></tr>
<tr><td>40</td><td>89%</td></tr>
<tr><td>57</td><td>99%</td></tr>
</tbody>
</table></div>

<h2>3. The three boxes</h2>
<p>One box holds two gold coins, one holds two silver coins, and one holds one of each. You pick a box at random, pull out a coin without looking, and it's gold. What's the chance the other coin in that box is also gold?</p>
<p><strong>Answer: 2/3, not 1/2.</strong></p>
<p>There are three gold coins in total, and you were equally likely to have drawn any of them. Two of those coins are in the gold-gold box and only one is in the mixed box. So in two cases out of three, the other coin is gold too. The tempting answer of 1/2 counts boxes, when it should count coins.</p>

<h2>4. Two coin-flip patterns</h2>
<p>Flip a fair coin until you see heads followed by heads (HH). On average, how many flips does that take? How about heads followed by tails (HT)?</p>
<p><strong>Answer: HH takes 6 flips on average, but HT takes only 4.</strong></p>
<p>HT never wastes progress. Once you've flipped a head, a tail finishes the job, and another head just keeps you waiting with a head already in hand. With HH, a tail after your first head sends you right back to the start. Working it through, the average comes to 4 for HT and 6 for HH, even though both patterns are equally likely on any given pair of flips.</p>

<h2>The common thread</h2>
<p>In each puzzle, extra information or hidden structure changes the odds in a way our intuition misses: which child you were told about, how many pairs a room really holds, whether you're counting boxes or coins, and how much progress a miss throws away. The same habit helps with real-world odds, such as lottery draws, where it's easy to feel that a pattern is "due". Each draw is independent, and no number is ever owed.</p>
<p class="note">Each puzzle has an interactive version on Paradox Lab where you can run thousands of trials and watch the answer appear. If gambling is causing you problems, free and confidential help is available from Gambling Help Online on 1800 858 858.</p>`,
},
{
  slug: 'kw-vs-kwh-explained',
  title: 'kW vs kWh: the difference behind your power bill and an electric car',
  short: 'kW vs kWh explained',
  desc: 'What the difference between a kilowatt and a kilowatt-hour really is, and how it explains your electricity bill, EV charging times, battery sizes and why electric cars use so much less energy than petrol cars. Worked Australian examples.',
  cat: 'Cars & Energy',
  date: '2026-12-11',
  tools: [
    ['https://ev.ozbox.org/charging/', 'EV home charging calculator'],
    ['https://ev.ozbox.org/running-costs/', 'EV vs petrol running costs'],
    ['https://ev.ozbox.org/charging-cost-by-state/', 'EV charging cost by state'],
  ],
  body: `<p class="lede">An electricity bill charges you in kilowatt-hours. A wall charger is sold in kilowatts. A car battery is measured in kilowatt-hours, and the car's motor in kilowatts. The two units sound almost the same, but they measure different things, and once the difference clicks, a lot of energy maths becomes simple. This explainer walks through it with real numbers.</p>

<h2>Power and energy: speed and distance</h2>
<p>A <strong>kilowatt (kW)</strong> is a rate: how fast energy is being used or delivered right now. A <strong>kilowatt-hour (kWh)</strong> is an amount: how much energy has been used or stored in total.</p>
<p>The easiest comparison is a car trip. Speed (km/h) tells you how fast you are going; distance (km) tells you how far you went. Drive at 100 km/h for 2 hours and you cover 200 km. Energy works the same way:</p>
<p class="formula">energy (kWh) = power (kW) × time (hours)</p>
<p>So 1 kWh is what you use running something at 1 kW for 1 hour, or at 2 kW for half an hour, or at 100 W for 10 hours. (1 kW = 1,000 W.)</p>
<p>There is no such unit as a "kW per hour" or "kW/h". If you see it, the writer almost always meant kWh.</p>

<h2>Household examples</h2>
<p>The power rating on an appliance (in watts or kilowatts) tells you how fast it draws energy while it runs. How long it runs decides how much energy it uses, and that is what you pay for. At 30c per kWh:</p>
<table>
<thead><tr><th>Appliance</th><th>Power</th><th>Time running</th><th>Energy used</th><th>Cost at 30c/kWh</th></tr></thead>
<tbody>
<tr><td>LED light</td><td>10 W</td><td>5 hours</td><td>0.05 kWh</td><td>1.5c</td></tr>
<tr><td>Kettle</td><td>2,400 W</td><td>3 minutes</td><td>0.12 kWh</td><td>3.6c</td></tr>
<tr><td>TV</td><td>100 W</td><td>4 hours</td><td>0.4 kWh</td><td>12c</td></tr>
<tr><td>Clothes dryer</td><td>2,400 W</td><td>1.5 hours</td><td>3.6 kWh</td><td>$1.08</td></tr>
<tr><td>Air conditioner</td><td>1,500 W (electricity drawn)</td><td>6 hours</td><td>9 kWh</td><td>$2.70</td></tr>
<tr><td>Electric car on a normal power point</td><td>2,300 W</td><td>10 hours</td><td>23 kWh</td><td>$6.90</td></tr>
</tbody>
</table>
<p>The kettle is one of the most powerful things in the house, yet it barely shows up on the bill, because it only runs for a few minutes. The air conditioner and an electric car draw less power, but for hours at a time, so they use far more energy.</p>

<h2>Reading your electricity bill</h2>
<p>Most Australian bills have two main parts:</p>
<ul>
<li>a <strong>usage charge</strong> in cents per kWh, which depends on how much energy you used, and</li>
<li>a <strong>daily supply charge</strong> in cents or dollars per day, which you pay regardless of what you use.</li>
</ul>
<p>On a time-of-use plan the usage charge changes through the day, so the same kWh can cost several times more in the evening peak than overnight or in the middle of the day. That is why <em>when</em> you run big loads such as a dryer, pool pump or car charger matters as much as how much they use. Some retailers also charge "demand" tariffs based on your highest kW in a period, which is one of the few times your bill depends on power rather than energy.</p>

<h2>Electric cars: the battery is the tank, the charger is the pump</h2>
<p>An EV's <strong>battery size in kWh</strong> is like the size of a petrol tank: it says how much energy the car can hold. Its <strong>energy use in kWh per 100 km</strong> is like fuel economy. A car with a 60 kWh usable battery that uses 15.3 kWh/100 km (about a Tesla Model Y) can travel about <strong>390 km</strong> on a full battery, in ideal conditions.</p>
<p>A <strong>charger's power in kW</strong> is like the speed of the petrol pump: it decides how long the fill takes. Adding 36 kWh (from 20% to 80% of that 60 kWh battery), assuming about 10% is lost as heat when charging from household power:</p>
<table>
<thead><tr><th>Charger</th><th>Range added per hour</th><th>Time to add 36 kWh</th></tr></thead>
<tbody>
<tr><td>Normal 10 A power point (2.3 kW)</td><td>about 14 km</td><td>about 17 hours</td></tr>
<tr><td>Single-phase wall charger (7.2 kW)</td><td>about 42 km</td><td>about 5½ hours</td></tr>
<tr><td>Three-phase wall charger (11 kW)</td><td>about 65 km</td><td>about 3½ hours</td></tr>
<tr><td>Public DC fast charger (50 kW)</td><td>about 330 km</td><td>about 45 minutes</td></tr>
</tbody>
</table>
<p>Two things limit the real speed. First, a car can only accept as much AC power as its built-in (onboard) charger allows. Many cars take only 7 kW from a wall box, so an 11 kW or 22 kW charger doesn't speed them up. Second, on DC fast chargers the car slows the charge as the battery fills, especially above about 80%. A "350 kW" fast charger only delivers that power to cars built to take it, and only for part of the session.</p>
<p>The charger's power affects how <em>long</em> charging takes, not how much it costs. The cost depends on the energy:</p>
<ul>
<li>Putting 36 kWh into the battery from household power draws about 40 kWh from the grid. At 30c/kWh that is about <strong>$12</strong>.</li>
<li>Driving 100 km uses 15.3 kWh in the car, or about 17 kWh from the grid, so about <strong>$5.10 per 100 km</strong> at 30c/kWh.</li>
</ul>
<p>Charging faster from a wall charger costs the same per kWh as charging slowly from a power point. The only thing that changes the price is the rate you pay per kWh: cheap off-peak or solar hours, a standard rate, or public fast charging, which usually costs two to three times more than home.</p>

<h2>Petrol in kilowatt-hours</h2>
<p>Petrol stores energy too. The Australian Government's National Greenhouse Accounts factors put petrol at 34.2 megajoules per litre, which is <strong>9.5 kWh per litre</strong>. That lets you compare a petrol car and an EV on the same scale:</p>
<table>
<thead><tr><th></th><th>Energy per 100 km</th></tr></thead>
<tbody>
<tr><td>Petrol car using 7.5 L/100 km</td><td>71 kWh</td></tr>
<tr><td>EV using 15.3 kWh/100 km (17 kWh from the grid)</td><td>15 to 17 kWh</td></tr>
</tbody>
</table>
<p>The petrol car uses roughly <strong>four times as much energy</strong> to cover the same distance. Most of the energy in petrol becomes heat in the engine and exhaust rather than movement, while an electric motor turns most of its energy into motion.</p>
<p>Here is the surprise: per kWh of energy, petrol isn't especially expensive. At $2.00 to $2.40 a litre, petrol costs about <strong>21c to 25c per kWh</strong>, which is similar to grid electricity. The EV's running cost advantage comes almost entirely from using a quarter of the energy, not from cheaper energy, and it grows when the car is charged at cheap rates.</p>

<h2>Other places the two units turn up</h2>
<ul>
<li><strong>Car motors</strong> are rated in kW too, as power. A 150 kW motor is about 200 horsepower. That says how quickly the car can accelerate, not how far it can go.</li>
<li><strong>Rooftop solar</strong> systems are sold by their peak power in kW, such as 6.6 kW. How many kWh they actually make each day depends on the sun, the season and which way the panels face.</li>
<li><strong>Home batteries</strong> have two numbers: how much they store (kWh) and how much they can deliver at once (kW). A battery can hold plenty of energy but still not be able to run an oven, a kettle and the air conditioner at the same time if its kW limit is too low.</li>
<li><strong>Portable power stations</strong> are often rated in watt-hours (Wh), where 1,000 Wh = 1 kWh. A 1,000 Wh unit running a 60 W camping fridge lasts about 14 hours, allowing for around 15% lost in its inverter.</li>
</ul>

<h2>Try it with your own numbers</h2>
<p>The <a href="https://ev.ozbox.org/charging/">EV home charging calculator</a> works out charging time and cost for your battery, charger and electricity rate. The <a href="https://ev.ozbox.org/running-costs/">running cost calculator</a> compares a year of EV charging with petrol, and <a href="https://ev.ozbox.org/charging-cost-by-state/">EV charging cost by state</a> shows what a kWh costs around Australia.</p>

<p class="note">The figures in this article are illustrative. They use round prices (30c per kWh, $2.00 to $2.40 a litre), a car using 15.3 kWh/100 km, and about 10% charging losses on household power. Your appliances, tariff and car will give different numbers. Electrical work such as installing a wall charger must be done by a licensed electrician.</p>`,
},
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
