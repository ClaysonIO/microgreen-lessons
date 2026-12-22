// Pip Wakes Up: a read-aloud story for Pre-K to grade 2. No path fails. A wrong turn is explained and leads back.
export default (D) => {
  const { C } = D, W = 640, H = 400;
  const sky = (c = '#EAF4F8') => D.rect(0, 0, W, H, c);
  const coir = (y = 250) => D.rect(0, y, W, H - y, C.coir) + Array.from({ length: 26 }, (_, i) => D.circle(18 + ((i * 97) % 610), y + 16 + ((i * 53) % (H - y - 26)), 3 + (i % 3), i % 2 ? C.coirDark : C.coirLight)).join('');
  const drops = (n = 5) => Array.from({ length: n }, (_, i) => D.drop(150 + i * 85, 215 + (i % 2) * 14, 0.7)).join('');
  const big = (s, x = 320, y = 244, rot = 0) => D.seed(x, y, 'radish', s, rot);
  const windowAt = (x) => D.windowPane(x, 40, 150, 170);
  const dark = () => D.rect(0, 0, W, 250, '#3A3F3D') + D.rect(40, 30, 560, 26, '#262B29', { r: 8 });
  const art = {
    packet: () => sky('#F6EBD9') + D.g(D.rect(-80, -110, 160, 220, '#fff', { r: 10, stroke: C.pink, sw: 6 }) + D.sprout(0, 60, { h: 80 }) + D.rect(-80, -110, 160, 44, C.pink, { r: 10 }), { x: 190, y: 190, rot: -18 }) + big(3, 420, 250, 20) + D.arrow(280, 160, 380, 210, { curve: -30, color: C.soft }),
    damp: () => sky() + coir() + drops() + big(2.6),
    swell: () => sky() + coir() + drops(3) + big(3.4) + D.path('M300 222 l14 16 l-10 12 l16 14', 'none', { stroke: '#F6E3D0', sw: 5 }),
    root: () => sky() + coir(170) + D.root(322, 190, 120, { w: 9, bend: 10 }) + big(2.6, 320, 176),
    uturn: () => sky() + coir(170) + D.path('M320 176 C320 120 380 120 380 190 C380 250 372 290 370 330', 'none', { stroke: C.rootLine, sw: 12 }) + D.path('M320 176 C320 120 380 120 380 190 C380 250 372 290 370 330', 'none', { stroke: C.root, sw: 8 }) + big(2.6, 320, 190, 180) + D.arrow(450, 150, 450, 300, { color: C.soft }),
    cover: () => sky() + dark() + coir() + D.root(322, 262, 100, { w: 7 }) + big(2, 320, 250),
    hook: () => sky() + dark() + coir() + D.root(302, 262, 110, { w: 7 }) + D.sprout(300, 256, { stage: 2, h: 150, pale: true }),
    light: () => sky() + windowAt(450) + coir() + D.root(262, 262, 110, { w: 7 }) + D.sprout(260, 256, { h: 170, pale: true, leaf: 50 }),
    green: () => sky() + windowAt(450) + coir() + D.root(262, 262, 110, { w: 7 }) + D.sprout(260, 256, { h: 170, lean: 46, leaf: 62 }),
    droop: () => sky('#FBF1DC') + windowAt(450) + D.rect(0, 250, W, 150, C.coirLight) + D.root(262, 262, 110, { w: 7, hairs: false }) + D.sprout(260, 256, { h: 170, wilt: true, leaf: 56 }),
    end: () => sky() + coir() + D.spray(500, 70, { s: 0.8 }) + [90, 160, 232, 306, 374].map((x, i) => D.sprout(x, 256, { h: 130 + ((i * 37) % 40), lean: 10, leaf: 48 })).join(''),
  };
  return {
    big: true, start: 'packet', cover: 'green', art, state: {},
    note: 'Read it aloud and let the children choose. No choice is a dead end.',
    teach: 'Pip meets the same needs the lessons test: water to start, a root before a shoot, a stretch in the dark and then light. Stop at each choice and ask children what they think will happen before you tap. The story squeezes about a week of growing into five minutes.',
    nodes: {
      packet: { art: 'packet', text: ['You are Pip. You are a radish seed, small and round and brown.', 'You are dry and fast asleep. Inside you is a tiny plant and a packed lunch.', 'A hand tips the packet. You tumble out and land on something soft and damp.'], choices: [{ t: 'Drink the water', to: 'swell' }, { t: 'Stay asleep', to: 'sleep' }] },
      sleep: { art: 'damp', text: ['You stay just as you are. Seeds are good at waiting.', 'But nothing happens. The water is still there, all around you.'], why: { t: 'A seed cannot start to grow until it takes in water.', lesson: 'pk-05' }, choices: [{ t: 'Drink the water', to: 'swell' }] },
      swell: { art: 'swell', text: ['You drink and drink. You swell up. Your brown coat gets tight, and then it splits.', 'Something is ready to come out. What will it be?'], choices: [{ t: 'A root', to: 'root' }, { t: 'A leaf', to: 'leaf' }] },
      leaf: { art: 'swell', text: ['You try to send out a leaf. It will not go.', 'A leaf with no root has nothing to drink with and nothing to hold on with. The root has to come first.'], why: { t: 'The root is the first part to come out of a sprouting seed.', lesson: 'pk-05' }, choices: [{ t: 'Send out a root', to: 'root' }] },
      root: { art: 'root', text: ['Out comes your root, white and thin. It is the first part of you to leave the seed.', 'Which way should it grow?'], choices: [{ t: 'Down', to: 'cover' }, { t: 'Up', to: 'uturn' }] },
      uturn: { art: 'uturn', text: ['Your root starts out pointing up at the sky. It does not stay that way. It makes a U-turn and heads down.', 'You did not have to think about it. A root can feel which way is down.'], why: { t: 'Roots grow down and shoots grow up, whichever way the seed lands.', lesson: 'k2-06' }, choices: [{ t: 'Keep growing', to: 'cover' }] },
      cover: { art: 'cover', text: ['Your root pushes down into the damp and drinks.', 'Then someone puts a cover over the tray. It is dark. You cannot see a thing.', 'You have no light. But you still have your packed lunch.'], choices: [{ t: 'Stretch up', to: 'hook' }, { t: 'Wait for the light to come', to: 'wait' }] },
      wait: { art: 'cover', text: ['You wait. It stays dark. Your packed lunch will not last for ever.', 'A seed in the dark cannot wait for the light to find it. It has to grow up and find the light.'], choices: [{ t: 'Stretch up', to: 'hook' }] },
      hook: { art: 'hook', text: ['You stretch. Your stem grows long and thin, with a bent neck like a hook.', 'You are pale yellow, because you have not met the light yet.', 'Then the cover lifts. There is a window on one side of you.'], choices: [{ t: 'Lean toward the window', to: 'green' }, { t: 'Lean away from the window', to: 'away' }] },
      away: { art: 'light', text: ['You try to lean away. Your stem will not do it.', 'Sprouts bend toward the light. Light is what your leaves will use to make food.'], why: { t: 'Sprouts kept in the dark are tall and yellow. In the light they turn green.', lesson: 'pk-08' }, choices: [{ t: 'Lean toward the window', to: 'green' }] },
      green: { art: 'green', text: ['You open two leaves shaped like hearts and lean toward the window.', 'In a day or two you turn from yellow to green. Now your leaves can make food from light.', 'Your packed lunch is nearly gone, so that is good timing.'], choices: [{ t: 'Keep growing', to: 'dry' }] },
      dry: { art: 'droop', text: ['One warm day, nobody remembers the water. The coir dries out.', 'You feel floppy. Your leaves hang down.'], choices: [{ t: 'Hold your leaves up anyway', to: 'cannot' }, { t: 'Wait for a drink', to: 'end' }] },
      cannot: { art: 'droop', text: ['You cannot. Water is what holds a sprout up. Without it, you flop.'], why: { t: 'Water fills the soft stem and leaves and helps hold them up.', lesson: 'pk-07' }, choices: [{ t: 'Wait for a drink', to: 'end' }] },
      end: { art: 'end', end: { title: 'You grew, Pip', kind: 'best' }, text: ['Small hands bring the spray bottle. Mist, mist, mist. Your root drinks.', 'In a few hours you are standing up again, with a root, a stem and two green leaves.', 'You needed water, some time in the dark, and light. What will the seeds in your tray need?'] },
    },
  };
};
