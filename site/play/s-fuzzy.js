// The Case of the Fuzzy Tray: four trays, each with a problem. The reader gathers clues, then makes a call. One point per good call.
export default (D) => {
  const { C } = D, W = 640, H = 400;
  const bg = (c = '#FBE6E1') => D.rect(0, 0, W, H, c);
  const shelf = (y) => D.rect(30, y, 580, 14, C.cardDark, { r: 4 });
  const tag = (x, y, n, done) => D.circle(x, y, 20, done ? C.leaf : C.ink) + (done ? D.check(x, y, 0.8, '#fff') : D.text(x, y + 8, n, { size: 24, weight: 700, fill: '#fff' }));
  const fuzzRoot = (x, y, len, flat) => D.root(x, y, len, { w: 12, hairs: false, bend: 8 }) + (flat ? '' : Array.from({ length: len > 150 ? 15 : 7 }, (_, i) => { const t = 0.3 + (i * 0.6) / (len > 150 ? 15 : 7), yy = y + len * t, xx = x + 8 * Math.sin(t * Math.PI * 1.6), hw = Math.min(30, len * 0.2); return D.line(xx - hw, yy, xx + hw, yy, '#fff', len > 150 ? 3 : 1.6); }).join(''));
  const web = (pts) => pts.map(([a, b, c, d], i) => D.path(`M${a} ${b} Q${(a + c) / 2 + (i % 2 ? 14 : -14)} ${(b + d) / 2 - 20} ${c} ${d}`, 'none', { stroke: '#B8BDBB', sw: 3 })).join('');
  const lensView = (inner, label) => bg() + D.lens(300, 190, 160, D.rect(-170, -170, 340, 340, C.coirLight) + inner, { handle: 40 }) + (label ? D.pill(320, 372, label, { size: 20 }) : '');
  const smallTray = (x, y, opt) => D.tray(x, y, 240, { n: 7, plantH: 46, ...opt });
  const art = {
    shelf: (s) => bg() + shelf(180) + shelf(360)
      + smallTray(50, 134, { n: 0, seeds: 9 }) + smallTray(350, 134, { species: 'broccoli', plantH: 40 }) + web([[390, 120, 450, 126], [450, 126, 520, 118], [420, 132, 560, 130]])
      + smallTray(50, 314, { pale: true, plantH: 96, jitter: 0.1 }) + smallTray(350, 314, { n: 0, seeds: 9 }) + D.thermometer(600, 250, 0.15, { h: 60, color: C.water })
      + tag(64, 120, 1, s.t1) + tag(364, 120, 2, s.t2) + tag(64, 290, 3, s.t3) + tag(364, 290, 4, s.t4),
    t1: () => bg() + D.dish(320, 200, 170, { fill: C.coirLight, inside: [[240, 150], [330, 120], [400, 180], [270, 240], [370, 260]].map(([x, y], i) => fuzzRoot(x, y, 70, false) + D.seed(x, y, 'radish', 1.3, i * 50)).join('') }),
    hairs: () => lensView(fuzzRoot(0, -150, 300, false) + D.seed(0, -150, 'radish', 2.4), 'Fuzz only behind the root tip, all one length'),
    flat: () => lensView(fuzzRoot(0, -150, 300, true) + D.seed(0, -150, 'radish', 2.4) + [[-70, -60], [60, -20], [-40, 60], [80, 90]].map(([x, y]) => D.drop(x, y, 0.6)).join(''), 'Misted: the fuzz lies flat'),
    t2: () => bg() + D.tray(90, 280, 460, { species: 'broccoli', plantH: 130, n: 15 }) + web([[130, 190, 220, 210], [220, 210, 320, 180], [320, 180, 420, 206], [420, 206, 510, 186], [170, 250, 330, 240], [300, 256, 480, 246], [200, 170, 300, 230]]) + D.circle(300, 286, 20, '#D5D9D7', { op: 0.95 }),
    web: () => lensView(D.rect(-170, 60, 340, 110, C.coir) + [-90, -10, 80].map((x) => D.sprout(x, 64, { species: 'broccoli', h: 190, leaf: 40 })).join('') + web([[-90, -40, -10, -70], [-10, -70, 80, -30], [-90, 10, 80, 20], [-60, 50, 40, 40], [-10, -10, 80, -60]]) + D.circle(-40, 70, 26, '#D5D9D7', { op: 0.9 }) + D.seed(-40, 70, 'broccoli', 1.2), 'Threads from stem to stem, and a cotton ball on a dead seed'),
    bag: () => bg() + D.zipBag(170, 90, 300, 220, D.g(D.tray(0, 0, 220, { species: 'broccoli', n: 7, plantH: 60 }), { x: 210, y: 210 })) + D.check(530, 200, 2),
    t3: () => bg('#E9E4D8') + D.box(60, 40, 520, 320, D.g(D.tray(0, 0, 320, { pale: true, n: 9, plantH: 150, jitter: 0.12 }), { x: 160, y: 270 })),
    sun: () => bg() + D.windowPane(420, 40, 170, 200) + D.tray(60, 290, 330, { n: 9, plantH: 150, lean: 30, jitter: 0.12 }),
    t4: () => bg('#DFF0F8') + D.windowPane(380, 30, 200, 220) + D.tray(60, 300, 300, { n: 0, seeds: 11 }) + D.thermometer(330, 60, 0.12, { h: 150, color: C.water, label: '6 °C' }),
    warm: () => bg() + D.tray(60, 300, 330, { n: 9, stage: 2, plantH: 46 }) + D.thermometer(500, 90, 0.5, { h: 150, label: '21 °C' }),
    end: (s) => bg() + shelf(300) + [60, 340].map((x, i) => D.tray(x, 254, 240, { n: 7, plantH: 80, species: i ? 'broccoli' : 'radish' })).join('') + D.text(320, 110, `${s.good} of 4`, { size: 64, weight: 700 }) + D.text(320, 150, 'good calls', { size: 24, weight: 700, fill: C.soft }),
  };
  const done = (k) => (s) => { s[k] = true; }, win = (k) => (s) => { s[k] = true; s.good++; };
  const hubText = (s) => {
    const n = ['t1', 't2', 't3', 't4'].filter((k) => s[k]).length;
    return n === 0 ? ['Monday morning. Four trays sit on the class shelf, and every one of them has a problem.', 'Your teacher hands you a hand lens and a clipboard. "You are the tray detective today. Look first. Decide second."', 'Which tray do you check first?']
      : n < 4 ? [`${n} of 4 trays checked. Which one next?`] : ['All four trays are checked. Time to report.'];
  };
  const hubArt = 'shelf', all = (s) => s.t1 && s.t2 && s.t3 && s.t4;
  const back = { t: 'Back to the shelf', to: 'hub' };
  return {
    start: 'hub', cover: 'shelf', art, state: { good: 0, t1: false, t2: false, t3: false, t4: false },
    teach: 'Each tray is a short case: gather evidence, rule things out, then act. The cases use the three-question check for white fuzz, the look of sprouts kept from light, and the way cold pauses sprouting. Pause before each decision and ask students which clue they would want next. Moldy trays in the story are sealed and binned without sniffing, as in class.',
    nodes: {
      hub: { art: hubArt, text: hubText, choices: [
        { t: 'Tray 1: radish with white fuzz on the roots', to: 'a1', show: (s) => !s.t1 },
        { t: 'Tray 2: broccoli with gray threads', to: 'b1', show: (s) => !s.t2 },
        { t: 'Tray 3: tall yellow sprouts from the cupboard', to: 'c1', show: (s) => !s.t3 },
        { t: 'Tray 4: nothing has sprouted', to: 'd1', show: (s) => !s.t4 },
        { t: 'Give your report', to: (s) => (s.good === 4 ? 'best' : s.good >= 2 ? 'ok' : 'again'), any: ['best', 'ok', 'again'], show: all },
      ] },

      a1: { art: 't1', text: ['Tray 1 was sown three days ago. The radish seeds have roots, and every root is wrapped in white fuzz.', 'Someone has written MOLD?? on a sticky note.'], choices: [{ t: 'Look at one root with the lens', to: 'a2' }, { t: 'Sniff it to check for a musty smell', to: 'a_sniff' }, { t: 'Bin the tray now, to be safe', to: 'a_bin', set: done('t1') }] },
      a_sniff: { art: 't1', text: ['You lean in. Your partner puts a hand out. "We never sniff something that might be mold."', 'Mold makes spores, and spores are not for breathing in. Your eyes can do this job.'], choices: [{ t: 'Look at one root with the lens', to: 'a2' }] },
      a2: { art: 'hairs', text: ['Through the lens, the fuzz is only on the root, in a band just behind the tip. There is none on the seed, the stem or the coir.', 'The threads are short and all the same length, like a bottle brush.', 'That is two clues. There is one more test you could run.'], choices: [{ t: 'Mist one root and watch', to: 'a3' }, { t: 'Decide now: root hairs. Keep the tray', to: 'a_keep', set: win('t1') }, { t: 'Decide now: mold. Bag the tray', to: 'a_bin', set: done('t1') }] },
      a3: { art: 'flat', text: ['Two sprays from the bottle. The fuzz sticks flat against the root, the way wet hair sticks to your head.', 'Ten minutes later, with the lid on, it is standing out again.'], choices: [{ t: 'Root hairs. Keep the tray', to: 'a_keep', set: win('t1') }, { t: 'Mold. Bag the tray', to: 'a_bin', set: done('t1') }] },
      a_keep: { art: 'hairs', text: ['You cross out MOLD?? and write ROOT HAIRS. The tray stays.', 'Each hair grows from one cell on the outside of the root. Together they give the root far more surface for taking in water.'], why: { t: 'Fuzz only on the roots, short and even, that lies flat when misted is root hairs.', lesson: '35-20' }, choices: [back] },
      a_bin: { art: 't1', text: ['The tray goes in the trash. Later, your teacher looks at your notes.', '"Fuzz only on the roots, all one length? Those were root hairs. That tray was healthy."', 'Nobody was harmed, but a good tray is gone.'], why: { t: 'White fuzz on microgreen roots is most often root hairs. Check where it grows and its pattern before you decide.', lesson: '35-20' }, choices: [back] },

      b1: { art: 't2', text: ['Tray 2 is broccoli, sown six days ago. It was sown very thick, and the coir is soggy.', 'Thin gray threads stretch across the tray.'], choices: [{ t: 'Look with the lens, without touching', to: 'b2' }, { t: 'Mist it to see if the fuzz lies flat', to: 'b_mist' }] },
      b_mist: { art: 't2', text: ['You reach for the spray bottle, then stop and read the chart again.', 'The mist test comes last. This fuzz is not only on the roots, so it has already failed the first question. Water could spread spores across the tray.'], choices: [{ t: 'Put the bottle down and look with the lens', to: 'b2' }] },
      b2: { art: 'web', text: ['The threads run from stem to stem above the coir. They are tangled and uneven, like a spider web.', 'One seed never sprouted. It sits inside a ball of cottony fluff.'], choices: [{ t: 'Seal the whole tray in a bag and put it in the trash', to: 'b_bag', set: win('t2') }, { t: 'Pick out the fuzzy parts and keep the rest', to: 'b_pick', set: done('t2') }, { t: 'Leave it and see what happens', to: 'b_pick', set: done('t2') }] },
      b_bag: { art: 'bag', text: ['You slide the tray into a bag, seal it and carry it to the trash without opening it again. Then you wash your hands with soap.', 'On the clipboard you write what to change next time: sow thinner, water less, give the tray more air.'], why: { t: 'Mold grows on stems, seeds or the surface in a tangled web. It feeds on dead or weak material, such as a seed that did not sprout.', lesson: '35-20' }, choices: [back] },
      b_pick: { art: 'web', text: ['By lunch the threads have reached the next row of stems.', 'Your teacher seals the tray in a bag and bins it. "With mold we do not sort the good bits from the bad. The whole tray goes."'], why: { t: 'Thick sowing, still air and soggy coir raise the risk. A moldy tray goes straight into a sealed bag.', lesson: '35-20' }, choices: [back] },

      c1: { art: 't3', text: ['Tray 3 was found in the back of the cupboard. It was sown five days ago and nobody took it out.', 'The sprouts are twice as tall as the ones on the shelf. They are thin and pale yellow, with small folded leaves. There is no fuzz and no smell.'], choices: [{ t: 'They are sick. Bin them', to: 'c_bin', set: done('t3') }, { t: 'They are hungry. Add plant food', to: 'c_food', set: done('t3') }, { t: 'They have had no light. Move them to the window', to: 'c_sun', set: win('t3') }] },
      c_bin: { art: 't3', text: ['The tray goes in the trash. Your partner frowns.', '"They were not sick. They were looking for light. A sprout in the dark spends its seed food on getting taller."'], why: { t: 'Sprouts grown without light are tall, thin and yellow. They turn green within a day or two of light.', lesson: '35-10' }, choices: [back] },
      c_food: { art: 't3', text: ['You water in some plant food. Two days later, still in the cupboard, the sprouts are taller, paler and starting to flop.', 'Young sprouts run on the food stored in the seed. Food was never what they were missing.'], why: { t: 'Less light gives taller, thinner, paler sprouts. The fix is light.', lesson: '35-10' }, choices: [back] },
      c_sun: { art: 'sun', text: ['You set the tray by the window. By the next afternoon the leaves have opened and started to turn green. A day later they are leaning toward the glass.', 'The stems stay long. The plant cannot take back the stretching it has already done.'], why: { t: 'Sprouts grown without light are tall, thin and yellow. They turn green within a day or two of light.', lesson: '35-10' }, choices: [back] },

      d1: { art: 't4', text: ['Tray 4 was sown on Friday with seed from the same packet as Tray 1. It sat on the windowsill all weekend with the heating off.', 'Nothing has come up. The seeds look plump, and the coir is damp.'], choices: [{ t: 'Read the thermometer on the windowsill', to: 'd2' }, { t: 'The seeds are dead. Tip them out and sow again', to: 'd_dump', set: done('t4') }, { t: 'They need more water. Soak the tray', to: 'd_soak', set: done('t4') }] },
      d2: { art: 't4', text: ['The thermometer keeps the lowest reading. Over the weekend the windowsill fell to 6 °C.', 'Tray 1 had the same seed and the same water, and it sprouted on the warm shelf. One thing was different.'], choices: [{ t: 'Move Tray 4 to the warm shelf and check again in two days', to: 'd_warm', set: win('t4') }, { t: 'The seeds are dead. Tip them out and sow again', to: 'd_dump', set: done('t4') }, { t: 'They need more water. Soak the tray', to: 'd_soak', set: done('t4') }] },
      d_warm: { art: 'warm', text: ['Two days on the warm shelf, and most of the seeds have roots and bent green necks.', 'The seeds had already soaked up water. The cold paused them. It did not kill them.', 'Because only the place was different between Tray 1 and Tray 4, you can say what made the difference.'], why: { t: 'Radish seeds sprout slowly or not at all near 4 °C. Warmed up again, many usually sprout.', lesson: '35-04' }, choices: [back] },
      d_dump: { art: 't4', text: ['You tip the seeds into the bin and sow again. The new seeds go back on the same cold windowsill.', 'On Thursday, nothing has come up there either. The seeds were never the problem.'], why: { t: 'Cold pauses sprouting. To find the cause, compare with a tray where only one thing was different.', lesson: '35-01' }, choices: [back] },
      d_soak: { art: 't4', text: ['You pour in water until it pools. The coir was already damp, so now the seeds are sitting in a puddle on a cold sill.', 'By Thursday a few have rotted and none have sprouted. Water was not what they were missing.'], why: { t: 'Radish seeds sprout slowly or not at all near 4 °C. Tray 1 shows the water was already enough.', lesson: '35-04' }, choices: [back] },

      best: { art: 'end', end: { title: 'Case closed', kind: 'best' }, text: ['Four trays, four good calls. Two trays were healthy all along, one needed light, and one had to go.', 'Your report has one line for each tray: what you saw, what you ruled out, what you did. That is how a grower works.'] },
      ok: { art: 'end', end: { title: 'Most of the way there', kind: 'ok' }, text: [(s) => `You made ${s.good} good calls out of 4.`, 'The trays you missed all had the same trap: deciding before looking. Try the case again and gather one more clue each time.'] },
      again: { art: 'end', end: { title: 'Look first, decide second', kind: 'again' }, text: [(s) => `You made ${s.good} good ${s.good === 1 ? 'call' : 'calls'} out of 4.`, 'A fast decision feels safe, but it cost the class some healthy trays. Try again, and take the lens to every tray before you choose.'] },
    },
  };
};
