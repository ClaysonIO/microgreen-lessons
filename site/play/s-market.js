// Ten Days to Market: a planning story with a budget. Choices change cash, harvest, quality and whether the greens can be sold at all.
// All prices and yields are invented for the story.
export default (D) => {
  const { C } = D, W = 640, H = 400;
  const bg = (c = '#E4EEE0') => D.rect(0, 0, W, H, c);
  const money = (v) => `$${v.toFixed(2).replace(/\.00$/, '')}`;
  const CROP = { radish: { name: 'radish', seed: 8, grams: 170 }, pea: { name: 'pea', seed: 14, grams: 600 } };
  const RATE = { thin: [0.5, 12], guide: [1, 20], thick: [2, 24] }; // [seed cost factor, bags from four trays]
  const trays = (s, y = 300, opt = {}) => [0, 1, 2, 3].map((i) => D.tray(40 + i * 145, y, 125, { species: s.crop || 'radish', n: 5, plantH: 60, ...opt })).join('');
  const note = (x, y, lines) => D.rect(x, y, 200, 34 + lines.length * 30, '#fff', { r: 12 }) + lines.map((l, i) => D.text(x + 16, y + 38 + i * 30, l, { size: 20, weight: i ? 400 : 700, anchor: 'start' })).join('');
  const stall = (inner) => D.rect(60, 250, 520, 20, C.cardDark, { r: 4 }) + D.rect(80, 270, 16, 110, C.cardDark) + D.rect(544, 270, 16, 110, C.cardDark) + D.path('M40 90 L600 90 L570 40 L70 40Z', C.pink) + D.rect(70, 90, 10, 160, C.soft) + D.rect(560, 90, 10, 160, C.soft) + inner;
  const bags = (n, pale) => Array.from({ length: Math.min(n, 12) }, (_, i) => D.g(D.rect(-18, -44, 36, 44, C.glass, { r: 6, stroke: C.soft, sw: 2 }) + D.bunch(0, -6, { h: 30, n: 3, pale }), { x: 120 + (i % 6) * 80, y: 250 - Math.floor(i / 6) * 60 })).join('');
  const art = {
    plan: () => bg() + D.windowPane(410, 40, 180, 190) + trays({}, 310, { n: 0 }) + note(40, 40, ['Market: 10 days', 'Cash: $40', '4 trays']),
    seeds: () => bg('#F6EBD9') + [['radish', 'Radish', '8 to 12 days'], ['pea', 'Pea', '8 to 14 days'], ['basil', 'Basil', '3 weeks or more']].map(([k, n, d], i) => D.rect(40 + i * 195, 70, 170, 260, '#fff', { r: 14 }) + D.seed(125 + i * 195, 150, k, 2) + D.text(125 + i * 195, 240, n, { size: 26, weight: 700 }) + D.text(125 + i * 195, 276, d, { size: 19, max: 150 })).join(''),
    rules: () => bg('#E7EDF6') + D.rect(190, 50, 260, 300, '#fff', { r: 10, stroke: C.soft, sw: 3 }) + D.rect(260, 34, 120, 34, C.metal, { r: 8 }) + ['May we sell food?', 'Who must agree?', 'Allergy notice?'].map((t, i) => D.rect(215, 110 + i * 70, 26, 26, '#fff', { r: 5, stroke: C.ink, sw: 3 }) + D.text(254, 131 + i * 70, t, { size: 21, anchor: 'start' })).join(''),
    sow: (s) => bg() + [['thin', 14], ['guide', 30], ['thick', 70]].map(([k, n], i) => D.rect(40 + i * 195, 90, 170, 220, C.coir, { r: 10, stroke: s.rate === k ? C.pink : C.tray, sw: s.rate === k ? 8 : 6 }) + Array.from({ length: n }, (_, j) => D.seed(60 + i * 195 + ((j * j * 31 + j * 17) % 130), 110 + ((j * 67 + j * j * 13) % 180), s.crop === 'pea' ? 'pea' : 'radish', s.crop === 'pea' ? 0.3 : 0.55, j * 40)).join('') + D.text(125 + i * 195, 350, ['Half rate', 'Guide rate', 'Double rate'][i], { size: 22, weight: 700 })).join(''),
    light: (s) => bg() + D.windowPane(430, 40, 170, 180) + (s.light && s.light !== 'window' ? D.lamp(220, 80, { w: 300, beam: 210, spread: 30 }) : '') + trays(s, 300, s.light === 'window' ? { pale: true, plantH: 68, lean: 22 } : { stage: 2, plantH: 40 }),
    fuzz: () => bg('#FBE6E1') + D.lens(300, 190, 160, D.rect(-170, -170, 340, 340, C.coirLight) + D.root(0, -150, 300, { w: 12, bend: 8 }) + Array.from({ length: 15 }, (_, i) => D.line(-26, -60 + i * 12, 26, -60 + i * 12, '#fff', 2.5)).join('') + D.seed(0, -150, 'radish', 2.4), { handle: 40 }),
    mold: (s) => bg('#FBE6E1') + trays(s, 280) + [[200, 240, 250, 250], [250, 250, 300, 236], [210, 262, 296, 258]].map(([a, b, c, d]) => D.path(`M${a} ${b} Q${(a + c) / 2} ${b - 18} ${c} ${d}`, 'none', { stroke: '#B8BDBB', sw: 3 })).join('') + D.pill(250, 190, 'Tray 2', { size: 20 }),
    cut: (s) => bg() + D.tray(60, 290, 360, { species: s.crop, n: 11, plantH: 100 }) + D.scissors(470, 250, { s: 0.9, rot: 8 }) + D.line(60, 262, 430, 262, C.pink, 3, { dash: '8 8' }) + D.text(520, 330, 'Cut above the coir', { size: 20, weight: 700, max: 150 }),
    sign: () => bg('#FFF3CF') + D.rect(60, 70, 240, 250, '#fff', { r: 12, stroke: C.pink, sw: 5 }) + D.text(180, 150, '40x MORE NUTRIENTS!', { size: 30, weight: 700, max: 200, fill: C.pink }) + D.rect(340, 70, 240, 250, '#fff', { r: 12, stroke: C.leafDark, sw: 5 }) + D.text(460, 122, 'Cut this morning', { size: 24, weight: 700, max: 200 }) + D.text(460, 170, 'Contains radish or pea. Radish is in the mustard family.', { size: 18, max: 200 }) + D.text(460, 262, 'What one study found, in plain words', { size: 18, max: 200, fill: C.soft }),
    market: (s) => bg('#DFF0F8') + stall(bags(s.bags || 12, s.light === 'window')),
    closed: () => bg('#ECEFEA') + stall(D.rect(190, 130, 260, 80, '#fff', { r: 10, stroke: C.ink, sw: 4 }) + D.text(320, 182, 'Not for sale', { size: 30, weight: 700 })),
  };
  const spend = (n) => (s) => { s.cash -= n; };
  const total = (s) => { // works out market day from every earlier choice
    let b = RATE[s.rate][1]; if (s.rate === 'thick') b -= 6; if (s.binned) b = Math.round(b / 2);
    const sold = Math.round(b * (s.light === 'window' ? 0.6 : 1) * (s.hype ? 0.8 : 1));
    s.bags = b; s.sold = sold; s.income = sold * 3; s.spent = 40 - s.cash; s.profit = s.income - s.spent;
  };
  const sums = (s) => `You packed ${s.bags} bags and sold ${s.sold} at $3 each: ${money(s.income)} in. You spent ${money(s.spent)}. The club is ${s.profit >= 0 ? 'up' : 'down'} ${money(Math.abs(s.profit))}.`;
  const why = (s) => [s.rate === 'thin' && 'Half-rate sowing left bare patches, so there were fewer bags.', s.rate === 'thick' && 'Double-rate sowing cost twice the seed, and the tray that molded took six bags with it.', s.binned && 'Half the crop went in the bin on day 4, and it was healthy.', s.light === 'window' && 'The window-grown greens were pale and floppy, and some shoppers walked past.', s.light === 'bought' && 'The $30 lamp did the same job as the free one.', s.hype && 'The sign had to come down, and a few shoppers left with it.'].filter(Boolean).join(' ');
  return {
    start: 'plan', cover: 'market', art,
    state: { cash: 40, day: 1, crop: '', rate: '', light: '', ok: false, binned: false, safe: true, hype: false, bags: 12, sold: 0, income: 0, spent: 0, profit: 0 },
    meters: [{ k: 'day', name: 'Day', fmt: (v) => `${v} of 10` }, { k: 'cash', name: 'Cash', fmt: money }],
    note: 'Prices and harvests in this story are invented.',
    teach: 'The story strings together decisions the lessons treat one at a time: crop timing, seeding rate, light and its electricity cost, telling root hairs from mold, safe harvest, and honest claims. Students can play alone and then compare final sums, or the class can vote at each step. Prices, harvests and sales are invented for the story. Real food sales need your school\'s approval and your local rules.',
    nodes: {
      plan: { art: 'plan', text: ['The spring market is in ten days. Your club has a table, $40 from the last bake sale, four empty trays and a shelf by a north window.', 'The plan is to sell bags of microgreens at $3 each. First you need seed for four trays.'], choices: [
        { t: 'Radish seed sold for microgreens: $8', to: 'rules', set: (s) => { s.crop = 'radish'; } },
        { t: 'Pea seed sold for shoots: $14', to: 'rules', set: (s) => { s.crop = 'pea'; } },
        { t: 'Basil seed: $6', to: 'basil' },
        { t: 'The free packet of garden radish seed in the shed', to: 'shed' },
      ] },
      basil: { art: 'seeds', text: ['Before you pay, your partner reads the growing guide aloud. "Basil: three weeks or more to harvest."', 'The market is in ten days. Radish takes 8 to 12 days and pea shoots take 8 to 14.'], choices: [{ t: 'Choose again', to: 'plan' }] },
      shed: { art: 'seeds', text: ['The seeds in the shed packet are coated bright pink. The small print says: "Treated seed. Do not use for food, feed or oil."', 'Garden seed can be coated with fungicide. Seed sold for sprouting or microgreens is untreated.'], why: { t: 'A control at the very start of the chain protects everything grown from it.', lesson: '68-20' }, choices: [{ t: 'Choose again', to: 'plan' }] },
      rules: { art: 'rules', text: [(s) => `You pick ${CROP[s.crop].name}. Scaling the guide rate up to four trays gives about ${CROP[s.crop].grams} g of seed.`, 'Your adviser looks up from her desk. "Before you sow anything: has anyone checked that we are allowed to sell food at the market?"'], why: { t: 'Seed mass scales with tray area, and each crop has its own rate.', lesson: '68-04' }, choices: [
        { t: 'Ask the office and the cafeteria manager today', to: 'sow', set: (s) => { s.ok = true; } },
        { t: 'Skip it. It is only salad', to: 'sow' },
      ] },
      sow: { art: 'sow', text: [(s) => (s.ok ? 'The office says yes, with two conditions: an adult checks the harvest, and the table shows an allergy notice.' : 'You decide the paperwork can wait.'), 'Time to sow. How thick?'], choices: [
        { t: (s) => `Half the guide rate, to save money: ${money(CROP[s.crop].seed / 2)}`, to: 'light', set: (s) => { s.rate = 'thin'; s.cash -= CROP[s.crop].seed / 2; s.day = 2; } },
        { t: (s) => `The guide rate: ${money(CROP[s.crop].seed)}`, to: 'light', set: (s) => { s.rate = 'guide'; s.cash -= CROP[s.crop].seed; s.day = 2; } },
        { t: (s) => `Double the guide rate, for a bigger harvest: ${money(CROP[s.crop].seed * 2)}`, to: 'light', set: (s) => { s.rate = 'thick'; s.cash -= CROP[s.crop].seed * 2; s.day = 2; } },
      ] },
      light: { art: 'light', text: ['The seeds are sown, misted and covered. In two or three days the covers come off and the trays will need light.', 'The shelf faces north. The science room has a 24 W LED bar and a timer you could borrow. A garden shop sells a "pro grow light" for $30.', 'Your partner does the sum for the borrowed lamp: 24 W for 18 hours a day for 7 days is about 3 kWh. At 15 cents a kWh, that is about 45 cents.'], why: { t: 'Power in watts times hours gives energy. Work out the cost before you guess it.', lesson: 'hs-16' }, choices: [
        { t: 'The window is free. Use that', to: 'day4', set: (s) => { s.light = 'window'; s.day = 4; } },
        { t: 'Borrow the LED bar and pay for the electricity: $0.45', to: 'day4', set: (s) => { s.light = 'lamp'; s.cash -= 0.45; s.day = 4; } },
        { t: 'Buy the pro grow light: $30', to: 'day4', show: (s) => s.cash >= 34.45, set: (s) => { s.light = 'bought'; s.cash -= 30.45; s.day = 4; } },
      ] },
      day4: { art: 'fuzz', text: ['Day 4. You lift a corner of the first tray and your stomach drops. The roots are covered in white fuzz.', 'Six days to go. There is no time to sow again.'], choices: [
        { t: 'Check it: where is the fuzz, and what is its pattern?', to: 'hairs' },
        { t: 'Bin the two fuzziest trays before it spreads', to: 'binned', set: (s) => { s.binned = true; } },
      ] },
      hairs: { art: 'fuzz', text: ['The fuzz is only on the roots, in a band behind each tip. It is short and even. A light mist makes it lie flat.', 'Root hairs. The trays are healthy.'], why: { t: 'Fuzz only on the roots, short and even, that lies flat when misted is root hairs.', lesson: '35-20' }, choices: [{ t: 'Carry on', to: (s) => (s.rate === 'thick' ? 'mold' : 'harvest'), any: ['mold', 'harvest'], set: (s) => { s.day = s.rate === 'thick' ? 6 : 9; } }] },
      binned: { art: 'fuzz', text: ['Two trays go in the trash. That evening you look up white fuzz, and wish you had looked first.', 'It was only on the roots, short and even. Those were root hairs, and the trays were healthy.'], why: { t: 'White fuzz on microgreen roots is most often root hairs. Check before you decide.', lesson: '35-20' }, choices: [{ t: 'Carry on with what is left', to: (s) => (s.rate === 'thick' ? 'mold' : 'harvest'), any: ['mold', 'harvest'], set: (s) => { s.day = s.rate === 'thick' ? 6 : 9; } }] },
      mold: { art: 'mold', text: ['Day 6. The thick trays are a solid mat of stems, and the coir under them never dries.', 'In tray 2, gray threads run from stem to stem above the surface. This is not root hair. It is mold.'], why: { t: 'Very thick, wet stands move less air, which raises the risk of seedling disease.', lesson: 'hs-03' }, choices: [
        { t: 'Seal tray 2 in a bag and bin it. Give the others more air', to: 'harvest', set: (s) => { s.day = 9; } },
        { t: 'Cut around the bad patch on market day. Nobody will know', to: 'harvest', set: (s) => { s.safe = false; s.day = 9; } },
      ] },
      harvest: { art: 'cut', text: [(s) => (s.light === 'window' ? 'Day 9. The window trays are tall, pale and leaning hard toward the glass. They are ready, but they do not look like the photo on the seed packet.' : 'Day 9. The trays are short, thick and deep green. The seed leaves are fully open.'), 'Tomorrow is market day. How will you harvest?'], choices: [
        { t: 'Wash hands, clean the scissors, cut above the coir into new containers, and chill them: $4', to: 'label', set: (s) => { s.cash -= 4; s.day = 10; } },
        { t: 'Pull the plants up whole. Roots make the bags look fuller, and it is free', to: 'label', set: (s) => { s.safe = false; s.day = 10; } },
      ] },
      label: { art: 'sign', text: ['Market morning. The bags are packed. The table needs a sign.', 'Your partner found a slogan online: "Up to 40 times more nutrients than regular vegetables!"'], choices: [
        { t: 'Use the slogan. It will sell', to: 'result', set: (s) => { s.hype = true; total(s); } },
        { t: 'Write your own: what it is, when it was cut, what it contains, and what one study did find', to: (s) => (!s.ok ? 'closed' : !s.safe ? 'pulled' : s.profit >= 20 ? 'good' : 'thin'), any: ['closed', 'pulled', 'good', 'thin'], set: total },
      ] },
      result: { art: 'sign', text: ['The sign goes up in big letters.'], choices: [{ t: 'Open the stall', to: (s) => (!s.ok ? 'closed' : !s.safe ? 'pulled' : 'hype'), any: ['closed', 'pulled', 'hype'] }] },
      closed: { art: 'closed', end: { title: 'The table stays closed', kind: 'again' }, text: ['Ten minutes before opening, the principal stops at your table. "Who approved food sales here?" Nobody did.', 'The bags cannot be sold. Whatever else went right, the first question was the one that mattered.', (s) => `You spent ${money(40 - s.cash)} and took in nothing.`] },
      pulled: { art: 'closed', end: { title: 'Pulled before the sale', kind: 'again' }, text: ['Your adviser checks the bags, as the office required. She holds one up to the light.', 'Microgreens are cut above the growing medium and sold without roots or seed, from trays with no mold. These bags do not pass.', 'Nothing is sold. Nobody gets sick, either, and that is the point of the check.'], why: { t: 'No single control covers every source, so growers act at more than one step.', lesson: '68-20' } },
      hype: { art: 'market', end: { title: 'Sold, with a correction', kind: 'ok' }, text: ['Sales start well. Then a parent who works as a dietitian reads the sign and asks which nutrients, compared with what, per gram or per serving.', 'You cannot answer. The sign comes down, and you write an honest one.', sums, why], why: { t: '"Up to" describes the most extreme pairing in one study of certain vitamins. It is not a fact about every nutrient.', lesson: 'hs-17' } },
      good: { art: 'market', end: { title: 'In the black', kind: 'best' }, text: [(s) => `The honest sign gets questions, and you can answer every one. ${s.sold === s.bags ? 'By noon the table is bare.' : 'By noon most of the bags are gone.'}`, sums, why, 'The club votes to do it again, and to keep the notebook.'], why: { t: 'A claim you can explain is worth more than a slogan you cannot.', lesson: 'hs-17' } },
      thin: { art: 'market', end: { title: 'Open for business, just', kind: 'ok' }, text: ['The honest sign gets questions, and you can answer every one. The greens are safe and the sale is approved.', sums, why, 'Try again and see which single choice moves the total most.'] },
    },
  };
};
