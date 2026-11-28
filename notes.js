// One entry per slide. [brackets] = action, not spoken. → = press the arrow key. t = target end time of the slide (seconds from start).
window.NOTES = [
{who:"Aryan · Matei · Ilian", title:"Title", t:30, say:
"ARYAN: Good morning everyone. We are grAIn. In one sentence: we put your garden on autopilot.<br>MATEI: I'm Matei, CEO and CFO: strategy, market and numbers.<br>ARYAN: I'm Aryan, COO and CMO: customers, business model and launch.<br>ILIAN: And I'm Ilian, CTO: the product, which you will test yourselves in a few minutes."},
{who:"Aryan", title:"Hook", t:45, say:
"Picture this. August in Madrid, 38 degrees. [→] You're away for the weekend, and your plants aren't. Or the opposite: it rained all night and the sprinkler still turns on at seven a.m."},
{who:"Aryan", title:"Executive summary", t:90, say:
"Here is our plan on one slide. The problem: in our survey, 69 percent of plant owners lost or damaged a plant because of watering in just three months. Our solution: one app that waters with the weather forecast and diagnoses a sick plant from a photo. The market: smart irrigation reaches 2.65 billion dollars by 2030, and we start with Spain. We earn money with a 2.99 euro subscription, a 59 euro kit and commissions. And we are raising 200,000 euros to break even in 2029."},
{who:"Aryan", title:"Problem", t:130, say:
"Let's start with the problem. [→] First, people water by habit: 42 percent of the people we asked water on fixed days, and only 6 percent have any automatic system. [→] Second, water is scarce: the US Environmental Protection Agency says up to half of outdoor watering is wasted, and in 2024 Catalonia's drought emergency restricted garden watering. [→] Third, there is no expert help: yellow leaves, brown spots, people just guess."},
{who:"Aryan", title:"Primary research", t:165, say:
"To check this, we ran our own survey: 52 plant owners in Madrid, students and young professionals. [→] 69 percent lost or damaged a plant from bad watering in three months. [→] A third say their plants just suffer when they travel. [→] 75 percent would use a free app that solves this, [→] and almost half would pay two euros or more a month. [→] But saying is not paying, so our plan assumes only 7 to 11 percent of users pay, and the pilot will measure it.<br><b>HAND-OFF:</b> So what did we build? Ilian."},
{who:"Ilian", title:"Solution", t:200, say:
"Thanks Aryan. grAIn is one app with two jobs. Smart watering: every hour it reads the forecast and the soil, skips before rain and waters more before a heatwave. And a plant doctor: take a photo of a leaf, and grAIn tells you the likely problem and what to do. [→] You connect a sensor or our kit, [→] grAIn calculates a daily water balance, the method agronomists use, [→] and you just relax."},
{who:"Ilian", title:"Live demo", t:285, say:
"But don't believe me: try it. Scan this code with your phone. [wait 5 s; meanwhile on the laptop: tap 'Try a sample photo' in the phone frame, or use your own phone] I take a photo of a plant. grAIn finds the healthy green, the yellow and the brown parts, and gives a health score. I answer three quick questions: tomato, balcony pot, soil is wet. Result: likely overwatering, and three actions. And here is the plan for the week, with today's real Madrid forecast: water on these days, skip when rain is coming, and the litres we save compared with a timer."},
{who:"Ilian", title:"Product, technology & operations", t:320, say:
"Behind the demo: the app is free with a Premium plan, built on free weather data, the FAO water model and an image model trained on open plant-disease photos. Bluetooth only reaches about 10 metres, so the optional Wi-Fi kit keeps watering while you're away. We grow with the Ansoff matrix: home gardens in Spain first, then larger gardens and small farms, then Portugal, Italy and France.<br><b>HAND-OFF:</b> How big is this? Matei."},
{who:"Matei", title:"Market", t:360, say:
"Thank you Ilian. Smart irrigation is a 1.6 billion dollar market today and will reach 2.65 billion by 2030, growing almost 11 percent a year. Our serviceable market is Spain: 5.9 million households in single-family houses. Our goal is 70,000 users by 2029, about 1 percent, with 7,700 paying. And the timing is right: drought rules, higher water bills, cheap sensors: everything in the PESTEL pushes for us."},
{who:"Matei", title:"Competition & strategy", t:395, say:
"Who are we up against? Gardena, B-hyve and Rain Bird water smartly, but only with their own 90 to 260 euro hardware. Planta and Greg give plant advice, but can't water. Nobody does both. [→] With the Blue Ocean grid: we eliminate hardware lock-in, reduce the price, raise water savings and create a new category. [→] In Porter's terms: differentiation focus.<br><b>HAND-OFF:</b> And how do we make money? Aryan."},
{who:"Aryan", title:"Business model", t:430, say:
"Three revenue streams. Premium at 2.99 a month or 24.99 a year: that's 41 percent of our 2029 revenue. The Wi-Fi kit at 59 euros, with a 33 euro margin each: 54 percent. And commissions when the plant doctor recommends a product: 5 percent. The price comes from the survey: just below the band most people accept, less than a coffee a month."},
{who:"Aryan", title:"Go-to-market & roadmap", t:480, say:
"How we launch: build, measure, learn. In early 2027 we set up the company and build the MVP. [→] In spring, a pilot with 200 gardens around Madrid, with clear targets: 25 percent water saved, 40 percent weekly users, 7 percent paying. [→] In summer we launch in Spain through garden centres and gardening creators, [→] grow with Amazon and installers in 2028, [→] and break even in 2029 with 70,000 users. [→] If the pilot misses the 7 percent, we change the offer before we spend on marketing.<br><b>HAND-OFF:</b> Who makes this happen? Ilian."},
{who:"Ilian", title:"Team & organisation", t:510, say:
"Three founders, each owning one part. Matei runs strategy and the money, Aryan runs operations and growth, I build the product. We will add two advisors, an agronomist and a hardware engineer, hire a developer in 2028 and a marketer in 2029. We are a Spanish S.L.; after the pre-seed, the founders keep 85 percent.<br><b>HAND-OFF:</b> Now the numbers. Matei."},
{who:"Matei", title:"P&L", t:555, say:
"Revenue grows from 44,000 euros in 2027 to 174,000 and then 393,000 in 2029. Every line is a calculation: for example, in 2029, 5,425 paying users on average times 29 euros 35 gives 159,000 euros of subscriptions. Gross margin is around 60 percent. We lose money for two years, and in 2029 we make an EBITDA of about 39,000 euros."},
{who:"Matei", title:"Cash flow & funding", t:595, say:
"To get there, we raise 200,000 euros: 150,000 from business angels for 15 percent, and a 50,000 euro ENISA loan, a Spanish public loan for young founders, with no dilution. Cash drops to 54,000 euros at the end of 2028, about three months of costs, then grows again. The money goes 45 percent to product and the kit, 30 percent to marketing and the pilot, 15 percent to kit stock and 10 percent to legal and a buffer."},
{who:"Matei", title:"Unit economics & sensitivity", t:630, say:
"Each paying user brings 58 euros over their lifetime. Winning one costs 42 euros at first, falling to 12, so LTV over CAC goes from 1.4 to 4.7. And if we're wrong? In a prudent case where only half the users pay and we sell 30 percent fewer kits, we would run out of cash. So we have levers: hire later and cut marketing. With them, cash never goes below 22,000 euros, without new money."},
{who:"Ilian · Aryan · Matei", title:"Risks", t:665, say:
"ILIAN: The tech risks: some sensors won't connect, so we start with open brands and our kit works anywhere; and a diagnosis can be wrong, so we always say 'likely' and learn from pilot photos. Legally: GDPR by design and budget for CE marking.<br>ARYAN: The market risk: people may not pay. Freemium shows the savings first, and the pilot is our go or no-go.<br>MATEI: And financially, the prudent plan you just saw keeps us alive."},
{who:"Aryan · Matei · Ilian", title:"Closing", t:695, say:
"ARYAN: To sum up: water is scarce, gardeners need help, and nobody combines smart watering and plant care in one app.<br>MATEI: With 200,000 euros we run the pilot, launch in Spain and break even in 2029.<br>ILIAN: grAIn: water smarter, grow better. Thank you, we're happy to take your questions."},
{who:"Appendix", title:"Appendix", t:695, say:"[Only for questions. Jump here with End, then ← to the slide you need.]"},
{who:"Appendix", title:"A1 Survey", t:695, say:"[Survey: all answers. Method + limits at the bottom.]"},
{who:"Appendix", title:"A2 Statements", t:695, say:"[P&L, cash flow and balance sheet. Assets = liabilities + equity every year.]"},
{who:"Appendix", title:"A3 Assumptions", t:695, say:"[Every driver of the model and the check line.]"},
{who:"Appendix", title:"A4 PESTEL", t:695, say:""},
{who:"Appendix", title:"A5 Porter & SWOT", t:695, say:""},
{who:"Appendix", title:"A6 Canvas", t:695, say:""},
{who:"Appendix", title:"A7 Watering model", t:695, say:""},
{who:"Appendix", title:"A8 Sources", t:695, say:""}
];
