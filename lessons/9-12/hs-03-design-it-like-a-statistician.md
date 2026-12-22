---
id: hs-03
title: Design It Like a Statistician
grade_band: 9-12
grades: "10–12"
topic: data
phase: plant
minutes: 60
grow_days: 9
summary: Students plan and run a randomized block experiment on seeding rate, then see how blocking changes what the same data can show.
question: How much seed gives the best harvest, and how can we be sure the shelf is not fooling us?
seeds: [radish]
standards: [HSS-IC.B.3, HSS-IC.B.5, HSN-Q.A.1]
image: ../images/hs-03.svg
image_alt: "Two shelf plans. In the first, marked with a cross, the low, medium and high seed trays each fill their own shelf, so seeding rate cannot be told apart from shelf level. In the second, marked with a check, each of four shelves is a block holding one low, one medium and one high tray in random order."
learn_more: [nist-block, nist-anova, psu-abcs, usu-grow]
---

# Design It Like a Statistician

![Two shelf plans. In the first, each seeding rate has its own shelf, so rate and shelf are mixed up. In the second, each of four shelves is a block with one low, one medium and one high tray in random order.](../images/hs-03.svg)

A light shelf looks uniform until you measure it. The top may be warm, one end may be dim, and a fan may dry one corner. Any of these can make a treatment look good when it was only lucky in its seat. The fix costs nothing but thought, and it has to happen before the first seed is sown.

## Learning goals

- Identify the treatment, response, experimental unit and nuisance factors in an experiment.
- Randomize treatments within blocks and explain what blocking and randomizing each do.
- Divide total variation into treatment, block and leftover error.
- Recognize pseudoreplication and correct it.

## Words to know

- **nuisance factor**: something that affects the result but is not what you are studying
- **block**: a group of units that share the same conditions, such as one shelf level
- **replicate**: an independent unit given the same treatment
- **pseudoreplication**: counting repeated measurements on one unit as if they were separate units
- **confounded**: so mixed together that two effects cannot be told apart

## Materials

For one class experiment:

- 12 identical containers with drainage holes, 10 x 10 cm, filled 2 cm deep with damp coir
- About 40 g of untreated radish seed and a balance reading to 0.1 g
- A light shelf with 4 levels, or 4 distinct places to act as blocks (two shelves with a left and a right half, or four windowsills)
- Labels, 3 index cards marked L, M and H, spray bottles, covers, scissors
- A phone with a light meter app and a thermometer

## Before class

- Decide on your four blocks. Measure light and temperature in each. You want conditions to be **similar inside a block** and allowed to differ between blocks.
- Weigh seed into 12 cups, four of each rate:

| Rate | Seed per 100 cm² container | Compared with a published tray rate |
| --- | --- | --- |
| Low (L) | 1.5 g | about half |
| Medium (M) | 3.0 g | close to it |
| High (H) | 4.5 g | about 1.4 times |

- The comparison rate is about 42 g of radish per 10 x 20 inch tray.[^usu-grow] That tray is 1,290 cm², so 42 g works out to 3.3 g per 100 cm².
- Plan for day 9 to be a school day. If day 1 is a Monday, day 9 is the Tuesday of the next week.

## Steps

**Day 1: design first (35 minutes)**

1. Post this plan: "Put the four low trays on the top level, the four medium trays on the next one, and the four high trays below." Ask teams to find the flaw. *Shelf level and seeding rate are confounded.*
2. Have teams list nuisance factors on the shelf and choose the largest one to block on. Share your light and temperature readings.
3. Draw the shelf with four blocks of three positions. For block 1, shuffle the three cards and lay them out from left to right. That is the order of the trays. Copy it down, then reshuffle for block 2, and so on.
4. Before going on, write a one-paragraph plan: treatment, response, unit, blocks, number of replicates and how the data will be analyzed. Sign it. Decisions made now cannot be bent later to suit the results.

**Day 1: plant (25 minutes)**

5. Scatter each seed portion evenly, mist until the surface glistens, label the container with its block and rate, and cover.
6. Place the containers exactly as the plan says, even if the random order looks uneven.

**Days 2 to 8: treat everything alike (5 minutes a day)**

Before the weekend, give every container the same larger measured volume on Friday afternoon, by block.

7. Uncover all the containers on the same day, usually day 2 or 3, and turn the lights on. Water by block: finish one block before starting the next, and give every container the same measured volume.
8. Note any mold, tipping or missed watering, with the container's label.

**Day 9: harvest and analyze (60 minutes)**

9. Harvest one block at a time. Cut just above the medium, shake off seed hulls, and weigh the shoots from each container to 0.1 g.
10. Make a dot plot with seeding rate across the bottom. Join the three dots from each block with a line.
11. Fill in the variance table below, by spreadsheet or by hand.

## What is happening

Every yield in the table is a mix of seeding rate, block and everything else. **Randomizing** protects against nuisance factors you did not think of by giving each treatment an equal chance at the good spots. **Blocking** goes further with one you did think of: because every block contains every treatment, differences between blocks can be measured and removed.[^nist-block]

Analysis of variance splits the total sum of squares into those parts. F compares the treatment mean square with the error mean square. The model assumes that errors are independent and roughly normal,[^nist-anova] and only the design can deliver independence.

This is where **pseudoreplication** creeps in. Weighing 20 plants from one container tells you a lot about that container. It does not give you 20 replicates of a seeding rate, because those plants shared one sowing, one watering and one spot. Here n = 4 per rate, whatever else you measure.

As for the biology, yield usually rises with seed and then levels off as seedlings compete for light, water and space. Yield per gram of seed often falls the whole way. Very thick, wet stands also move less air, which raises the risk of damping-off disease.[^ncsu-damping] The best rate for a grower depends on the price of seed as well as on the harvest.

## Record and discuss

Example data, invented: fresh shoot mass in grams per container.

| Block (shelf level) | Low | Medium | High | Block mean |
| --- | --- | --- | --- | --- |
| 1, top | 15.2 | 22.1 | 24.6 | 20.6 |
| 2 | 12.4 | 21.8 | 20.9 | 18.4 |
| 3 | 12.9 | 17.6 | 22.7 | 17.7 |
| 4, bottom | 9.1 | 17.2 | 16.6 | 14.3 |
| **Rate mean** | **12.4** | **19.7** | **21.2** | **17.8** |

![Dot plot of the example data with seeding rate across the bottom and shoot mass up the side. Four lines, one per shelf level, all climb steeply from low to medium. From medium to high, two rise and two fall slightly. The top shelf line is highest throughout and the bottom shelf line is lowest.](../images/hs-03-b.svg)

| Source | Sum of squares | df | Mean square | F |
| --- | --- | --- | --- | --- |
| Seeding rate | 176.9 | 2 | 88.5 | 40.6 |
| Block | 61.8 | 3 | 20.6 | |
| Error | 13.1 | 6 | 2.18 | |
| Total | 251.8 | 11 | | |

The critical F for 2 and 6 degrees of freedom at the 0.05 level is 5.14, so seeding rate clearly mattered in this example.

- What happens if you ignore the blocks? *Their 61.8 is added to error: 74.9 with 9 df, or 8.3 per df. F drops from 40.6 to 10.6. The same trays now give a blurrier answer.*
- F says the rates differ. Does it say that high beats medium? *No. High averaged 1.5 g more, but it won in only two blocks out of four. That is weak evidence for using 50% more seed.*
- Compare grams of shoot per gram of seed. *Low 8.3, medium 6.6, high 4.7. The heaviest tray was the least efficient.*
- A container in block 3 tipped over. Can you leave it out? *Report it and explain. Do not drop it because the number is inconvenient.*

## Check for understanding

- A student weighs 30 single seedlings from one low tray and 30 from one high tray and reports n = 30. Ask what n really is. *One container per rate, so n = 1. Seedling-to-seedling spread cannot tell you about tray-to-tray spread.*
- Ask for one sentence each: what does blocking do, and what does randomizing do? *Blocking removes a known source of variation. Randomizing guards against unknown bias.*

## Adapt it

- **Make it simpler:** Stop at the dot plot with joined lines. Count how many blocks show the same pattern.
- **Go further:** Replace the F table with a randomization test. Shuffle the three yields **within each block**, recompute the rate means and repeat. There are 6 x 6 x 6 x 6 = 1,296 arrangements. In the example, 24 of them separate the rates as well as the real data did, so p is about 0.019.
- **No kit? No time?** Teach steps 1 to 4 as a design workshop and analyze the example data.

## Safety

- Wet the coir before class, away from students. The dry dust irritates lungs and eyes.
- Keep plugs and timers above water level, and do not look straight into the lamps.
- Check for mustard and brassica allergies. Carry scissors closed and pass them by the handles.
- Bag any moldy container without sniffing it, and record it as lost. Wash hands after handling coir or seed.[^cdc-hands]

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [5.3.3.2 Randomized Block Designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) (NIST/SEMATECH e-Handbook of Statistical Methods)
- [7.4.2.2 The 1-Way ANOVA Model and Assumptions](https://www.itl.nist.gov/div898/handbook/prc/section4/prc422.htm) (NIST/SEMATECH e-Handbook of Statistical Methods)
- [The ABCs of Microgreens](https://extension.psu.edu/the-abcs-of-microgreens) (Penn State Extension)
- [Grow Your Own Microgreens](https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens) (Utah State University Extension)

## Sources

[^usu-grow]: Utah State University Extension. “Grow Your Own Microgreens.” <https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens>
[^nist-block]: NIST/SEMATECH e-Handbook of Statistical Methods. “5.3.3.2 Randomized Block Designs.” <https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm>
[^nist-anova]: NIST/SEMATECH e-Handbook of Statistical Methods. “7.4.2.2 The 1-Way ANOVA Model and Assumptions.” <https://www.itl.nist.gov/div898/handbook/prc/section4/prc422.htm>
[^ncsu-damping]: NC State Extension. “Damping-off in Flower and Vegetable Seedlings.” <https://content.ces.ncsu.edu/damping-off-in-flower-and-vegetable-seedlings>
[^cdc-hands]: CDC. “About Handwashing.” <https://www.cdc.gov/clean-hands/about/index.html>
