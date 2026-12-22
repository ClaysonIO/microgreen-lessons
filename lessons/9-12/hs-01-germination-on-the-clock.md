---
id: hs-01
title: Germination on the Clock
grade_band: 9-12
grades: "10–12"
topic: seeds
phase: ready
minutes: 60
grow_days: 8
summary: Teams time germination at five temperatures, turn time into speed, and use a line to estimate the temperature where radish germination stops.
question: How does temperature change the speed of germination, and at what temperature would the speed reach zero?
seeds: [radish]
standards: [HSF-IF.B.6, HSS-ID.B.6, HS-PS1-5]
image: ../images/hs-01.svg
image_alt: "Graph of germination speed, one divided by T50, against temperature. Five points at 10, 14, 18, 22 and 27 degrees Celsius rise in a straight line. A dashed extension of the line meets the temperature axis at about 4.4 degrees. Above each point a dish shows how many seeds have rooted after 36 hours: none, none, 3, 5 and 7 out of 8."
learn_more: [osu-temp, psu-gdd, psu-seedbio, uc-temp]
---

# Germination on the Clock

![Graph of germination speed against temperature. Five points from 10 to 27 degrees Celsius rise in a straight line that is extended down to meet the axis at about 4.4 degrees. Dishes above the points show more rooted seeds at warmer temperatures after 36 hours.](../images/hs-01.svg)

Two trays can both reach 90% germination and still be very different, because one took a day and the other took four. In this lab you measure speed, not just success. Then you use a graph to estimate something you never observe directly: the temperature at which the clock stops.

## Learning goals

- Find the median germination time (T50) of a dish by interpolation.
- Convert time to rate and explain why the rate, not the time, is close to linear with temperature.
- Estimate a base temperature by extrapolation and state how far to trust it.
- Compute and interpret Q10.

## Words to know

- **imbibition**: water uptake by a dry seed, the first step of germination
- **T50**: the time by which half of the seeds that will germinate have done so
- **germination rate**: here, a speed, 1/T50, in units of "per hour"
- **base temperature (Tb)**: the temperature at which the fitted rate falls to zero
- **Q10**: how many times faster a process runs when the temperature rises by 10 °C

## Materials

For a class of five teams:

- 650 untreated radish seeds (about 7 g), 125 per team plus spares
- 25 petri dishes or small lidded containers, each lined with two layers of paper towel
- 5 temperature stations (see *Before class*) and 5 thermometers, logging type if possible
- Foil, tape, marker, forceps, measuring syringe or pipette, room-temperature water
- Graph paper or a spreadsheet

## Before class

- Set up the stations one day ahead and check that they hold steady. A workable set is: a cooler with ice packs changed morning and afternoon (about 10 °C), a cool store room (about 14 °C), a cool classroom corner (about 18 °C), a warm room (about 22 °C) and a thermostat heat mat or incubator (about 27 °C). Any five temperatures between 8 and 30 °C will do. Spread them out.
- Put the thermometer inside a foil-wrapped spare dish at each station. Students plot the average they measured, not the number you planned.
- Radish is reported to germinate from about 40 °F (4 °C), fastest near 85 °F (29 °C), and not above about 95 °F (35 °C).[^osu-temp] Keep the warm station below 30 °C.
- Sow at the start of a Monday so that counts fall on school days. The coldest dish may not finish by Friday. Plan to count it again the next Monday and Tuesday.
- Counting overnight is the weak point. If you can, aim a phone in time-lapse mode with a dim lamp at the two warmest stations.

## Steps

**Day 1: sow (60 minutes)**

1. Give each team one dish for every station. Each team is then a complete replicate of the experiment, so a careless team cannot be mistaken for a temperature effect.
2. Label each dish with team, temperature and start time.
3. Add the same volume of water to every dish, enough to wet the towel with no pool when the dish is tilted.
4. Space 25 seeds in a 5 x 5 pattern. Close the dish, wrap it in foil and record the time you moved it to its station. The foil keeps light from becoming a second variable.

**Days 1 to 5: count (10 minutes, two or three times a day)**

5. Count a seed as germinated when its root is at least 2 mm long. Remove each counted seed with forceps so it is never counted twice.
6. Record elapsed hours, the running total and the station temperature. Add water by drops if the towel looks dull. Rewrap.
7. Stop when a dish has gone 24 hours with no new roots, or at the end of day 5. Keep the coldest dish going and count it on days 7 and 8. A dish that is still going after that has no final count. Report its T50 as "greater than" and leave it out of the line fit.

**Analysis (60 minutes, after the last count)**

8. Find T50 for each dish. Suppose 24 seeds germinate in all, 3 by hour 31 and 17 by hour 48. Half of 24 is 12, so

   T50 = 31 + (12 − 3) / (17 − 3) x (48 − 31) = **41.9 h**

9. Average the T50 values at each temperature, then calculate the rate, 1/T50.
10. Plot rate against mean temperature. Fit a straight line and extend it to the horizontal axis. If the line is rate = mT + b, then Tb = −b/m.
11. Drop one point at a time and refit. The spread of the five Tb values shows how much your answer leans on any one station.
12. Calculate Q10 = (R2/R1)^(10/(T2 − T1)) for one cool pair and one warm pair.

## What is happening

A dry seed is dormant or resting, with very low metabolic activity, and growth resumes at germination.[^os-seed] Water uptake is partly physical, but the steps that follow, such as respiration, breakdown of stored food and cell expansion, depend on enzymes. Warmer molecules collide more often and with more energy, so reactions speed up. Past an optimum, enzymes and membranes stop working properly, and high heat eventually denatures enzymes.[^os-enzymes]

Below the optimum, 1/T50 often falls close to a straight line against temperature. That gives a useful model: each seed lot needs a fixed amount of accumulated warmth above Tb. The slope of the line is 1 divided by that amount. Growers use the same idea, called growing degree days, to predict crop stages from daily temperatures and a crop's base temperature.[^psu-gdd]

Tb is a **property of the model**. No one can watch a seed for the infinite time the line predicts at Tb, and real responses bend near their limits. Extrapolation is reasonable for a short distance and risky for a long one.

Many biological rates have a Q10 of about 2 to 3. A straight line that crosses zero at Tb cannot have one constant Q10: the value is large near Tb and shrinks as it gets warmer. If your two Q10 values differ in that way, that agrees with the line and is not an error.

## Record and discuss

Example data, invented to show the method:

| Mean temperature (°C) | T50 (h) | Rate, 1/T50 (per h) |
| --- | --- | --- |
| 10 | 96 | 0.0104 |
| 14 | 63 | 0.0159 |
| 18 | 42 | 0.0238 |
| 22 | 34 | 0.0294 |
| 27 | 25 | 0.0400 |

The least-squares line is rate = 0.00174T − 0.0077, which gives Tb of about 4.4 °C. Dropping one point at a time moves Tb between 3.8 and 5.3 °C, so "4 to 5 °C" is a fair report. The slope gives 1/0.00174, or about 576 degree-hours to reach T50. Q10 is 2.8 from 10 to 18 °C and 1.8 from 18 to 27 °C.

- Why do we plot 1/T50 instead of T50? *T50 against temperature is a curve that shoots upward near Tb. The rate is close to linear, so it can be extended.*
- Your 18 °C dish jumped from 3 to 17 between hour 31 and hour 48. How certain is its T50? *The true value is somewhere in that 17-hour gap. Interpolation assumes a steady pace overnight. More frequent counts would narrow it.*
- Did temperature change the final percentage, the speed, or both? *Inside the working range, often mostly the speed. Near the limits, both.*
- We had five dishes at each temperature but only one cooler and one heat mat. What does that limit? *Anything odd about that one station, such as drying air, is mixed with its temperature. Repeating the run with stations swapped would separate them.*

## Check for understanding

- Rates at 12 °C and 20 °C are 0.012 and 0.027 per hour. Ask for the average rate of change and its units. *0.015/8 = 0.0019 per hour per °C.*
- A student writes, "Radish seeds die below 4.4 °C." Ask for a correction. *The line predicts that germination stops there. It says nothing about death, and cold, dry storage keeps seeds alive.*

## Adapt it

- **Make it simpler:** Use three temperatures and compare T50 values and simple curves, without the extrapolation.
- **Go further:** Test your model. Predict T50 for a sixth temperature, then run it. Or repeat with cabbage, whose published range is similar at the cool end,[^uc-temp] and compare slopes.
- **No kit? No time?** Give students the example T50 column and start at step 9.

## Safety

- Keep the heat mat dry, use its thermostat and plug it into a protected outlet. Do not stack dishes or towels on it.
- Use untreated seed. Radish is related to mustard, so check for mustard and brassica allergies.
- Discard sprouted seeds in a sealed bag. Do not eat them. Wash hands with soap after each count.[^cdc-hands]

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Soil Temperature Conditions for Vegetable Seed Germination](https://extension.oregonstate.edu/catalog/soil-temperature-conditions-vegetable-seed-germination) (Oregon State University Extension)
- [Understanding Growing Degree Days](https://extension.psu.edu/understanding-growing-degree-days) (Penn State Extension)
- [Seed and Seedling Biology](https://extension.psu.edu/seed-and-seedling-biology) (Penn State Extension)
- [Seed Germination Temperature and Timing](https://ucanr.edu/program/uc-master-gardener-program/seed-germination-temperature-and-timing) (University of California Agriculture and Natural Resources)

## Sources

[^osu-temp]: Oregon State University Extension. “Soil Temperature Conditions for Vegetable Seed Germination.” <https://extension.oregonstate.edu/catalog/soil-temperature-conditions-vegetable-seed-germination>
[^os-seed]: OpenStax, Biology 2e. “32.2 Pollination and Fertilization.” <https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization>
[^os-enzymes]: OpenStax, Biology 2e. “6.5 Enzymes.” <https://openstax.org/books/biology-2e/pages/6-5-enzymes>
[^psu-gdd]: Clark, S., & Larson, Z. Penn State Extension. “Understanding Growing Degree Days.” 2023. <https://extension.psu.edu/understanding-growing-degree-days>
[^uc-temp]: University of California Agriculture and Natural Resources. “Seed Germination Temperature and Timing.” <https://ucanr.edu/program/uc-master-gardener-program/seed-germination-temperature-and-timing>
[^cdc-hands]: CDC. “About Handwashing.” <https://www.cdc.gov/clean-hands/about/index.html>
