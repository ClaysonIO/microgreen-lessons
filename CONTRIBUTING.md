# Writing a lesson

Every lesson is one Markdown file in `lessons/<grade band>/`. The map of all 100 is `data/curriculum.json`. Read [`lessons/k-2/k2-05-one-hundred-seeds.md`](lessons/k-2/k2-05-one-hundred-seeds.md) first: it is the model.

## The rules that matter

1. **It has to work in a real classroom.** Name amounts, times and counts. Steps start with a verb. If something needs two days of lead time, say so in *Before class*. Read your steps as a tired teacher with 25 students would, and fix anything they could get wrong.
2. **Be honest about results.** Say what usually happens, what can go wrong, and what an unexpected result might mean. Never promise a result. Any invented numbers are labelled "example data".
3. **Cite what you claim.** Put `[^key]` after a sentence that uses a source, where `key` is in `data/sources.json`. Only cite a source for what its `supports` field says. Do not type URLs. If no source covers a specific number, leave the number out, or present it as something for students to measure. Ordinary textbook knowledge needs no citation, but cite at least two sources per lesson.
4. **Right level.** Write the steps for the teacher in plain words. Put a sentence teachers can say aloud, in quotation marks, where it helps with younger grades.
5. **Plain writing.** Short sentences. No hype ("unlock", "dive in", "amazing journey"), no filler, no em dashes, no rhetorical questions other than the ones students investigate.

## Front matter

```yaml
---
id: k2-05
title: One Hundred Seeds
grade_band: k-2
grades: "1–2"                  # the best-fit grades inside the band ("Pre-K" for Pre-K)
topic: data                    # id, title, topic, phase must match curriculum.json
phase: plant
minutes: 40                    # active class time on the main day
grow_days: 5                   # days from start to final result (1 = same day)
summary: One plain sentence saying what students do and find out. Max 170 characters.
question: The question students investigate?
seeds: [radish]                # what gets grown or used; [] if none
standards: [1.NBT.B.2, 2.NBT.A.1]   # codes from data/standards.json; you may add fitting ones
image: ../images/k2-05.svg
image_alt: Full description of the first image for someone who cannot see it.
learn_more: [kg-germ, psu-guide]    # 2 to 4 source keys worth opening
---
```

Quote any YAML string that contains a colon.

## Body

`# Title`, then the main image, then one or two sentences that set up the question, then exactly these `##` headings in this order:

| Heading | What goes in it |
| --- | --- |
| Learning goals | 2 to 4 bullets starting "Students will..." or a verb |
| Words to know | 2 to 6 bullets: `**word**: child-level meaning` |
| Materials | Bullets with quantities, per group or per class |
| Before class | Lead time, prep, what to grow ahead, how to get usable plants if a tray fails |
| Steps | Numbered. For multi-day work, use bold day labels |
| What is happening | The science, correct and at the right depth, with citations |
| Record and discuss | A table students copy or fill in, then questions with likely answers in italics |
| Check for understanding | 1 to 3 quick checks with what a good answer includes |
| Adapt it | `**Make it simpler:**`, `**Go further:**`, and `**No kit? No time?**` where useful |
| Safety | Only the hazards this lesson really has, specific and brief |

Stop after Safety. `npm run finalize` adds *Learn more* and *Sources*.

Length, counting tables: Pre-K about 600–750 words, K–2 750–900, 3–5 950–1100, 6–8 1100–1400, 9–12 1300–1700. Cut before you add.

## House facts (keep these consistent)

**The kit.** A shallow tray with drainage holes inside a tray without, a growing medium (coir or hemp mat), seeds, a spray bottle and a cover. A full tray is about 10 x 20 inches (25 x 50 cm). Half trays, clean takeaway containers with holes, or clear cups also work. Fill coir about 2 to 3 cm deep, damp like a wrung-out sponge.

**Timing at about 18 to 24 °C (65 to 75 °F).**

| Seed | Soak | First roots | Covered/dark | Harvest from sowing | Notes |
| --- | --- | --- | --- | --- | --- |
| Radish | none | 1–2 days | 1–2 days | 8–12 days | Best first choice: fast and reliable. Many types have pink stems |
| Broccoli, kale, cabbage | none | 2–3 days | 2–3 days | 8–14 days | Tiny seeds |
| Pea | 6–12 h | 2–3 days | about 3 days | 8–14 days | Seed leaves stay underground; shoots have tendrils |
| Sunflower | about 12 h | 2–3 days | about 3 days | 9–12 days | Buy black oil sunflower sold for sprouting; shells drop off |
| Basil | none | 4–7 days | skip | 3 weeks or more | Seeds make a jelly coat when wet; do not soak |

- **Microgreens** are cut above the medium once the seed leaves are open, and are eaten without the roots or seed. **Sprouts** are grown in water without light and eaten whole. They carry a higher food safety risk.
- Radish, broccoli, kale, cabbage and mustard are brassicas with two heart-shaped seed leaves. Radish is *Raphanus sativus*. Kale, broccoli and cabbage are *Brassica oleracea*.
- Radish seed: roughly 80 to 120 seeds per gram. Tell students to count their own.
- Seedlings grown in the dark are tall, thin and yellow (*etiolated*). They turn green within a day or two of light.
- Early growth runs on food stored in the seed. Water makes up most of a fresh sprout's mass.
- White fuzz just behind root tips is usually root hairs. Web-like growth on stems, seeds or the surface with a musty smell is mold.

**Safety defaults.**

- Buy untreated seed sold for sprouting or microgreens. Garden seed can be coated with fungicide.
- Wash hands with soap for 20 seconds after handling seed or soil, and before touching food.
- **Allergies:** check for mustard and other brassica, pea, peanut and other legume, sunflower and seed allergies before class. Mustard, pea and sunflower are not among the nine major US allergens, so labels may not flag them.
- **Choking:** under age 4, keep seeds, dried peas and beans out of reach. In Pre-K, adults handle loose seed or it stays in sealed, taped containers.
- **Tasting is always optional.** Only taste microgreens grown for eating in clean, food-safe trays with drinking water, rinsed, with family permission. Never taste plants from an experiment (salt, colored water, fertilizer, mold, extracts) or anything grown in a used classroom container. Follow school food rules. Pre-K children do not taste raw sprouts or raw microgreens at school; cooking is the safer route.
- Moldy trays go straight into a sealed bag and the trash. Do not open or sniff.
- Dry coir is dusty: an adult wets it before children use it.
- Keep lights and plugs away from water. Never look straight at bright LEDs.

## Images

Images are drawn in code: `art/scenes/*.mjs` export `{ 'k2-05': scene(...) }` using the kit in `art/draw.mjs`. Rules:

- The first image **teaches**: the set-up, the comparison or the idea. It should make sense before the text is read.
- Text at 20 px or larger on the 960 x 600 canvas (16 px only for chart ticks). Few words. No text over busy art.
- Leave 24 px clear at every edge. Fill the canvas; no small drawing in a big empty field.
- Charts with invented numbers carry `exampleTag`.
- A second image is named `<id>-b.svg`. Add one where a chart, close-up or step sequence truly helps.
- Run `npm run images` and then `node tools/check-images.mjs <id prefix> <folder for contact sheets>`, fix every issue, and look at the sheets.

## Games and stories

The Play section of the site holds mini games, each tied to one lesson, and story adventures that draw on several. They are listed in `data/play.json` and live in `site/play/`. The site build links each one from its lessons.

**A mini game** teaches the one idea in its `principle` line and takes under three minutes. The build rejects a game whose `seconds` is over 180.

- Add an entry to `games` in `data/play.json`: `id`, `lesson`, `title`, `goal` (what the player does), `principle` (what it shows), `use` (when to play it in the lesson), `model` (what the game leaves out) and `seconds`.
- Write `site/play/g-<id>.js`. It exports `default function start(ctx)` and, if needed, a `css` string. `site/play/boot.js` documents `ctx`. `g-fairtest.js` is the model.
- Draw with `ctx.D`, the same kit as the lesson images. Use `ctx.later`, `ctx.every` and `ctx.frame` for timers so they stop when the game ends.
- Every control is a real button, slider or radio, at least 44 px, and works by keyboard and touch at 380 px wide.
- The game agrees with its lesson and the house facts. Feedback states the rule in plain words. No praise spam, no fail screens for young children.
- Say what is simplified in `model`. A game is a model, and the page tells teachers so.

**A story** is a module `site/play/s-<id>.js` that exports `(D) => ({ start, state, art, nodes, teach })`. `site/play/story.js` documents the format. Wrong turns explain themselves and lead on, with a `why` line that links the lesson. The build fails if a choice leads nowhere or a page cannot be reached. Invented prices or results are labelled as invented.

After `npm run build` and `npm run serve`, run `npm run play` to start every game and story at phone and desktop widths. Then play each one you changed to the end.
