---
id: hs-02
title: Prime Time
grade_band: 9-12
grades: "10–12"
topic: seeds
phase: ready
minutes: 60
grow_days: 4
summary: Students soak and re-dry seeds, plot cumulative germination curves, and use a randomization test to judge whether priming really saves time.
question: Does soaking seeds and drying them again before planting make them germinate sooner?
seeds: [radish]
standards: [HSS-IC.B.5, HSF-IF.B.6]
image: ../images/hs-02.svg
image_alt: "Left: three steps, soak the seeds in water, dry them back to their starting mass on a scale, then test them in a dish. Right: two S-shaped graphs of percent germinated against hours. Both level off at 95 percent. The primed seeds reach half of that at 32 hours and the untreated seeds at 38 hours."
learn_more: [priming, priming-sun, psu-seedbio]
---

# Prime Time

![Three steps, soak, dry back to starting mass, and test, beside a graph. Both curves level off at 95 percent. The curve for primed seeds reaches half of that at 32 hours and the curve for untreated seeds at 38 hours.](../images/hs-02.svg)

Some seed companies sell "primed" seed: seed that has been given a drink, stopped before the root appears, and dried again. The claim is that it gets off to a faster start. You will prime seeds with nothing but water, then decide whether any head start you see is bigger than chance alone would give.

## Learning goals

- Explain why a seed can begin germinating, stop, and start again.
- Describe a cumulative germination curve with a final percentage and a T50.
- Use a randomization test to compare two treatments.
- Separate three claims: seeds germinate faster, more evenly, or in greater number.

## Words to know

- **hydropriming**: soaking seeds in water, then drying them before the root emerges
- **imbibition**: the uptake of water by a dry seed
- **T50**: the time by which half of the seeds that finally germinated had done so
- **experimental unit**: the smallest thing that is separately given a treatment; here, a dish
- **randomization test**: a test that reshuffles real data many times to see what chance can do

## Materials

- 12 g of untreated radish seed from one packet (a second species is an option, below)
- 3 cups, a strainer, a balance reading to 0.01 g, paper towels, paper envelopes
- 12 petri dishes or lidded containers, each lined with two layers of paper towel
- Room-temperature water, measuring syringe, forceps, marker
- 8 index cards per pair for the test

## Before class

Priming needs **four days of lead time**, mostly over a weekend.

- Weigh three 3 g lots of radish: 0 h, 6 h and 12 h. Write down each mass.
- **Thursday evening:** cover the 12 h lot with about 2 cm of water. Use a wide cup, because deep water starves seeds of oxygen.
- **Friday morning:** drain the 12 h lot, rinse it, and spread it on dry paper towels in one layer. Start the 6 h lot soaking.
- **Friday afternoon:** drain and spread the 6 h lot. Lay the 0 h lot out beside the others so all three get the same air for the weekend.
- Dry at room temperature, away from heaters and sun. By Monday each lot should be within about 5% of its starting mass. If not, wait another day.
- Look for white root tips. A seed that has already split has gone too far, and drying will probably kill it. Remove such seeds and tell the class how many you removed. If there are many, shorten the soak to 8 h.

## Steps

**Monday: set up the dishes (45 minutes)**

1. Show the three lots without saying which is which. Ask what differences students expect in speed, in evenness and in the final count. Write these down as three separate predictions.
2. Count 25 seeds into each dish: four dishes per lot, 12 in all.
3. Add an equal measured volume of water to each dish, enough to wet the towel with no pool. Record the start time.
4. Label dishes with random numbers from 1 to 12. One student keeps the key, so the counters do not know the treatments.
5. Mix the dishes on one tray at room temperature. Do not group them by treatment.

**Tuesday to Thursday: count (10 minutes, three times a day)**

6. Count every seed with a root of at least 2 mm, then remove it. Record the running total for each dish. Before school, midday and dismissal give a usable curve. Use a final count on Friday morning if seeds are still rooting.

**After the last count: analyze (60 minutes)**

7. Open the key. Plot running percent germinated against hours, one line per lot, using the mean of its four dishes.
8. Find each dish's T50 by interpolation. If n is the final count, find the two counts on either side of n/2. For counts of 7 at 31 h and 18 at 48 h with a final count of 24:

   T50 = 31 + (12 − 7) / (18 − 7) x (48 − 31) = **38.7 h**

9. Calculate the difference in mean T50 between the 0 h and 12 h lots. Each dish gives **one** number, so there are four values per lot, not 100.
10. Run the randomization test. Write the eight T50 values on eight cards. Shuffle, deal two piles of four, and find the difference between the pile means. Repeat 20 times per pair and pool the class results on a dot plot.
11. Count how often shuffled cards give a difference at least as large as the real one, in either direction. That fraction estimates the p-value.

## What is happening

Seed water uptake has three stages. Dry tissue first soaks up water quickly. Then uptake slows while the embryo repairs membranes and DNA, makes proteins and restarts respiration. Finally the root pushes out and uptake rises again. In the first two stages most seeds can be dried without harm. Once the root is out, most cannot.

Priming stops the process in the second stage. Some of the preparation has been done and survives drying, so the seed may have less left to do next time. Hydropriming is the simplest kind of priming, and reviewers describe it as cheap, safe and friendly to the environment.[^priming] In one study with sunflower, 12 to 18 hours of priming improved germination percentage and vigor under high temperature, and the authors used T50 to compare speed.[^priming-sun]

Priming does not always show a benefit. Fresh radish is already fast and nearly complete, so there is little room to improve the final percentage. A gain of a few hours can also vanish inside a long overnight gap between counts. If you find no difference, say what size of difference your counting schedule could have missed.

The randomization test starts from a simple idea. If priming did nothing, each dish would have had the same T50 whichever label it got, so the labels can be reshuffled fairly. That reasoning is earned by mixing and assigning the dishes at random at the start.

## Record and discuss

Example T50 values in hours, invented to show the test:

| Lot | Dish A | Dish B | Dish C | Dish D | Mean |
| --- | --- | --- | --- | --- | --- |
| 0 h (control) | 37.8 | 35.2 | 40.6 | 36.4 | 37.5 |
| 12 h (primed) | 30.9 | 33.8 | 29.5 | 36.0 | 32.6 |

The observed difference is about 5.0 h. Eight cards can be dealt into two piles of four in 70 ways. Four of those 70 give a difference at least this large in either direction, so p = 4/70 = 0.057.

- Is that strong evidence? *It is suggestive, not firm. A gap this big would turn up by chance about 1 time in 18 if priming did nothing.*
- Someone concludes, "p is above 0.05, so priming does not work." What is wrong? *A small study can miss a real effect. Report the estimated difference and the uncertainty, not just a yes or no.*
- With four dishes per lot, what is the smallest possible two-sided p-value? *2/70, or about 0.03, when every dish in one lot beats every dish in the other.*
- Why not call this n = 100 per lot? *Seeds in a dish share water, lid and position. The dish was the unit that was handled and placed.*
- What else differed between the lots besides soaking time? *Handling, rinsing, and drying that started at different times. A lot dipped for one minute and dried would be a better control.*

## Check for understanding

- Sketch two curves with the same T50 but different evenness. *Both cross halfway at the same time. The more even lot is steeper.*
- Sketch two curves with the same T50 but different final percentages. *Each crosses half of its own final value at the same time, and one levels off lower.*

## Adapt it

- **Make it simpler:** Compare only 0 h and 12 h. Read the halfway time straight from the graph.
- **Go further:** Repeat with hulled or thin-shelled sunflower and compare species. Or store primed seed in an envelope for a month and test whether the head start lasts.
- **No kit? No time?** Use the example table and start at step 9.

## Safety

- Use untreated seed. Check for mustard, brassica and sunflower or seed allergies before anyone handles the lots.
- Soaked seed left wet too long can grow bacteria and mold. If a lot smells sour, seal it in a bag and throw it out.
- Seeds and sprouts from this lab are not for eating. Raw sprouts of any kind can carry harmful bacteria.[^cdc-sprouts] Wash hands after counting.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Chemical Seed Priming: Molecules and Mechanisms for Enhancing Plant Germination, Growth, and Stress Tolerance](https://pmc.ncbi.nlm.nih.gov/articles/PMC11941364) (Current Issues in Molecular Biology)
- [Impact of Hydropriming on Germination and Seedling Establishment of Sunflower Seeds at Elevated Temperature (PDF)](https://www.agriculturejournals.cz/publicFiles/163_2021-PSE.pdf) (Plant, Soil and Environment)
- [Seed and Seedling Biology](https://extension.psu.edu/seed-and-seedling-biology) (Penn State Extension)

## Sources

[^priming]: Current Issues in Molecular Biology. “Chemical Seed Priming: Molecules and Mechanisms for Enhancing Plant Germination, Growth, and Stress Tolerance.” 2025. <https://pmc.ncbi.nlm.nih.gov/articles/PMC11941364>
[^priming-sun]: Catiempo, R. L., Photchanachai, S., Bayogan, E. R. V., & Wongs-Aree, C. Plant, Soil and Environment. “Impact of Hydropriming on Germination and Seedling Establishment of Sunflower Seeds at Elevated Temperature (PDF).” 2021. <https://www.agriculturejournals.cz/publicFiles/163_2021-PSE.pdf>
[^cdc-sprouts]: CDC (archive). “Raw Sprouts: Advice to Consumers, Restaurants, and Retailers.” 2018. <https://archive.cdc.gov/www_cdc_gov/salmonella/montevideo-01-18/advice.html>
