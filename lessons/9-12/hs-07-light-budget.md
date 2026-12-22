---
id: hs-07
title: Light Budget
grade_band: 9-12
grades: "9–12"
topic: light
phase: grow
minutes: 60
grow_days: 9
summary: Students map a grow shelf with a phone, convert lux to daily light, and find out where extra light stops adding much growth.
question: How much light does each spot on the shelf give in a day, and how much does a tray really need?
seeds: [radish]
standards: [HS-LS1-5, HS-PS4-4, HSN-Q.A.1]
image: ../images/hs-07.svg
image_alt: "Top: a shelf seen from above, divided into 15 spots colored by daily light. The middle spot under the lamp gets 9.8 moles per square meter per day and the corners about 4. Bottom: 10,200 lux divided by 60 gives 170 micromoles per square meter per second, and 16 hours of that gives 9.8 moles per square meter per day."
learn_more: [purdue-dli, msu-sensors, vt-light, msu-dli]
---

# Light Budget

![A shelf map of 15 spots shows 9.8 moles of light per square meter per day in the middle and about 4 at the corners. Below it, 10,200 lux is divided by 60 and multiplied by 16 hours to give 9.8.](../images/hs-07.svg)

Your eyes adjust so well that a dim shelf corner and its bright center look nearly the same. Plants do not adjust that way. They can only build with the light that lands on them, so a grower budgets light the way a household budgets money: how much comes in per day, and where does spending more stop paying?

## Learning goals

- Convert lux to photon flux to daily light integral, keeping track of units.
- State the largest source of error in the conversion and carry it through to a range.
- Test how shoot dry mass depends on daily light.
- Explain why the response curve starts above zero and then levels off.

## Words to know

- **lux**: brightness as the human eye weighs it
- **PPFD**: the number of photosynthetically useful photons landing each second, in µmol/m²/s
- **DLI (daily light integral)**: the total of those photons in a day, in mol/m²/day
- **light saturation**: the point where something other than light limits growth
- **neutral shade**: shade that dims all colors about equally

## Materials

For the class:

- A grow shelf with white LED lamps on a timer, and a cooling fan if you have one
- Phones with a free light meter app, a sheet of white paper and masking tape
- 18 containers, 10 x 10 cm, with drainage holes, filled 2 cm deep with damp coir
- About 55 g of untreated radish seed (3.0 g per container)
- White or gray window screen, wire or stick frames, and one light-proof box with vent gaps
- Balance reading to 0.01 g, scissors, labeled paper bags or envelopes
- A lab drying oven at about 70 °C, used by the teacher

## Before class

- **Two days ahead (day 0):** sow all 18 containers, cover them and keep them in the dark. Radish usually needs only one or two dark days.[^usu-grow]
- Read the lamp's box or data sheet. If it gives PPFD at a stated distance, use it to check the class's conversion.
- Build frames with one, two and three layers of screen. Leave the sides open below the canopy so air can move.
- Allow time after the harvest: shoots dry overnight, and are then weighed.

## Steps

**Day 2, part A: map the shelf (25 minutes)**

1. Tape a grid of 15 equal cells on the shelf. Agree on one meter height, equal to the top of the seedlings.
2. Lay the phone flat with its light sensor facing the lamp. Take three readings per cell and record the mean. Use the **same phone** throughout, since two phones can disagree widely. Note how far they differ at one spot.
3. Color the map in five bands from dimmest to brightest.

**Part B: convert (20 minutes)**

4. Divide lux by a factor for your lamp to estimate PPFD. The next section explains the factor. Then

   DLI = PPFD x hours of light x 3,600 / 1,000,000

5. Work the center cell together, using an assumed 60 lux per µmol/m²/s: 10,200 / 60 = 170 µmol/m²/s, and 170 x 16 x 3,600 / 1,000,000 = **9.8 mol/m²/day**.
6. Repeat with factors of 54 and 74. The same reading now gives a DLI from 10.9 down to 7.9. Write your answer as that range.

**Part C: set up the test (15 minutes)**

7. Use the map to choose five light levels, spread from dim to bright, using position and layers of screen. Put three containers at each level. Put the last three in the light-proof box. Six levels x three containers = 18.
8. Assign containers to levels by drawing numbers, not by picking the best ones.

**Days 2 to 9: grow (5 minutes a day)**

Before a weekend, water well on Friday afternoon and again first thing on Monday. Skip the weekend log entries and note the gap.

9. Run the lamp 16 hours a day. Give every container water when it needs it, aiming for equal dampness. Bright spots dry faster, so equal volumes would not be fair here.
10. Measure light at each level again on day 5, and temperature at each level daily.

**Day 9: harvest (40 minutes, then 15 the next day)**

11. Cut shoots just above the coir, remove seed hulls, and bag each container's shoots separately. Record fresh mass.
12. The teacher dries the open bags at about 70 °C overnight. Weigh them. Return a few bags to the oven for two hours and weigh again. If the mass has not changed, they are dry.
13. Plot shoot dry mass against DLI, one point per container, and sketch a smooth curve through the group means.

## What is happening

**The conversion.** Lux is built around human vision, which favors green. Plants use photons across the visible range. So no single factor turns lux into PPFD: it depends on the light source.[^msu-sensors] One published guide lists PPFD x 5.01 = foot-candles for sunlight and PPFD x 6.87 for cool-white fluorescent lamps.[^vt-light] One foot-candle is about 10.8 lux,[^msu-sensors] so those become about **54 and 74 lux** per µmol/m²/s. White LEDs vary with their design. The 60 used here is an assumption, not a constant of nature. For purple "red plus blue" lamps, a lux reading is close to meaningless.

**The budget.** DLI adds up all the photosynthetic light received in a day.[^msu-dli] Even in a greenhouse it seldom passes 25 mol/m²/day, and shade and season can cut it to between 1 and 5.[^purdue-dli]

**The curve.** Photosynthesis uses light energy to build sugars from carbon dioxide and water.[^os-photo] At low light, photons are the bottleneck, so more light means more dry matter. At high light, something else limits the rate, such as carbon dioxide supply or enzyme speed, and the curve flattens.

![Graph of shoot dry mass against daily light. It starts at 0.9 grams with no light, rises steeply, and levels off near 1.7 grams by 10 moles per square meter per day. A band shows the part of the mass that came from the seed.](../images/hs-07-b.svg)

Microgreens add a twist. Seed reserves alone can carry seedlings to harvest,[^umd-grow] so the line does **not** pass through zero. In a crop this young, light may change color, height and dry mass per gram far more than total fresh mass. Shaded trays can even look bigger, because their stems stretch and fill with water.

## Record and discuss

Example data, invented (means of three containers):

| DLI (mol/m²/day) | 0 | 1.0 | 2.5 | 4.5 | 7.0 | 10.0 |
| --- | --- | --- | --- | --- | --- | --- |
| Shoot dry mass (g) | 0.90 | 1.11 | 1.36 | 1.52 | 1.68 | 1.73 |
| Gain per extra mol of DLI (g) | – | 0.21 | 0.17 | 0.08 | 0.06 | 0.02 |

- Where would you run this shelf? *Around 5 to 7 in the example. Going from 7 to 10 uses over 40% more light for 3% more mass.*
- Why dry the shoots? *Fresh mass is mostly water, which varies with watering and stretch. Dry mass is closer to what photosynthesis added.*
- Does the uncertain lux factor change the shape of your curve? *No. It rescales the whole DLI axis. Comparisons on one shelf with one phone stay sound, while comparisons with published DLI values are rough.*
- What else changed along with light? *Temperature, drying and position. Your daily readings show how much.*

## Check for understanding

- A cell reads 4,200 lux for 16 hours. Find its DLI with a factor of 60. *70 µmol/m²/s and 4.0 mol/m²/day.*
- How long must a lamp at 170 µmol/m²/s run to reach 12 mol/m²/day? *12,000,000 / (170 x 3,600) = 19.6 hours. A brighter lamp may be the better fix.*

## Adapt it

- **Make it simpler:** Do parts A and B only, and use the map to decide where the trays go.
- **Go further:** Fit a saturating curve, mass = a + b(1 − e^(−DLI/k)), by adjusting sliders in a graphing tool. Explain what a, b and k mean.
- **No kit? No time?** Map a windowsill at three times of day with a phone and estimate its DLI.

## Safety

- Never look straight at grow lights. Turn lamps off to change frames or tape, and keep screens from touching them.
- Keep cords, timers and phones clear of water and use a protected outlet.
- Only the teacher runs the oven. Use one built for overnight drying, not a kitchen or toaster oven, and keep paper bags away from the heating element. Without one, air-dry the bags for a week somewhere warm and airy.
- Check for mustard and brassica allergies. Treat these as experiment plants and do not eat them.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Measuring Daily Light Integral in a Greenhouse (HO-238-W, PDF)](https://www.extension.purdue.edu/extmedia/ho/ho-238-w.pdf) (Purdue Extension)
- [Making Sense of Light Sensors (PDF)](https://www.canr.msu.edu/floriculture/uploads/files/MakingSenseofLightSensors.pdf) (Michigan State University)
- [Calculating and Using Daily Light Integral (DLI): An Introductory Guide (SPES-720)](https://pubs.ext.vt.edu/SPES/spes-720/spes-720.html) (Virginia Cooperative Extension)
- [Daily Light Integral Defined](https://www.canr.msu.edu/resources/daily_light_integral_defined) (Michigan State University Extension)

## Sources

[^usu-grow]: Utah State University Extension. “Grow Your Own Microgreens.” <https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens>
[^msu-sensors]: Michigan State University. “Making Sense of Light Sensors (PDF).” <https://www.canr.msu.edu/floriculture/uploads/files/MakingSenseofLightSensors.pdf>
[^vt-light]: Stallknecht, E. Virginia Cooperative Extension. “Calculating and Using Daily Light Integral (DLI): An Introductory Guide (SPES-720).” <https://pubs.ext.vt.edu/SPES/spes-720/spes-720.html>
[^msu-dli]: Runkle, E. Michigan State University Extension. “Daily Light Integral Defined.” 2006. <https://www.canr.msu.edu/resources/daily_light_integral_defined>
[^purdue-dli]: Torres, A. P., & Lopez, R. G. Purdue Extension. “Measuring Daily Light Integral in a Greenhouse (HO-238-W, PDF).” <https://www.extension.purdue.edu/extmedia/ho/ho-238-w.pdf>
[^os-photo]: OpenStax, Biology 2e. “8.1 Overview of Photosynthesis.” <https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis>
[^umd-grow]: University of Maryland Extension. “Growing Microgreens and Baby Greens Indoors.” <https://extension.umd.edu/resource/growing-microgreens-and-baby-greens-indoors>
