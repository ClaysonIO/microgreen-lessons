---
id: hs-18
title: The Whole-Tray Footprint
grade_band: 9-12
grades: "11–12"
topic: earth
phase: beyond
minutes: 90
grow_days: 10
summary: In this capstone, students log every input and output of one tray, find which matter most, and propose a change backed by a sensitivity test.
question: What does it really take to grow 100 grams of microgreens, and which single change would shrink the footprint most?
seeds: [radish]
standards: [HS-ESS3-4, HS-LS2-7, HS-ETS1-1]
image: ../images/hs-18.svg
image_alt: "A system diagram. Inside a dashed boundary, one tray goes through sow, grow and harvest. Arrows bring in seed 42 grams, coir 250 grams, water 2.0 liters, electricity 3.02 kilowatt-hours and a share of a reusable tray. Arrows lead out to 250 grams of shoots, 900 grams of spent medium, heat and water vapor. Making the lamp, transport and washing up are outside the boundary."
learn_more: [vf-lca, barbosa, epa-compost, owid-local]
---

# The Whole-Tray Footprint

![Life cycle inventory diagram. Seed, coir, water, electricity and a share of the tray enter a dashed system boundary. Shoots, spent medium, heat and water vapor leave it. Lamp manufacture, transport and washing are left outside.](../images/hs-18.svg)

A tray of microgreens looks as green as food can be. In this capstone, teams test that idea. They account for everything that goes into and out of one tray, state what they left out, and argue for one improvement.

## Learning goals

- Define a functional unit and a system boundary, and defend both.
- Build an inventory from measurements and scale it to the functional unit.
- Use a sensitivity test to find which assumptions control the result.
- Propose a change with criteria, evidence and an honest list of limits.

## Words to know

- **life cycle inventory**: a list of all materials and energy entering and leaving a system
- **functional unit**: the fixed amount of service being compared, here 100 g of fresh shoots, cut and ready to eat
- **system boundary**: the line between what is counted and what is not
- **emission factor**: greenhouse gas released per unit of an input, in kg of CO₂-equivalent
- **sensitivity test**: changing one input at a time to see how much the answer moves

## Materials

For each team of four:

- 1 full tray kit: seed, dry coir, tray with holes, tray without, cover, light, timer
- Plug-in energy meter and a measuring jug marked in milliliters
- Balance (0.1 g for seed and shoots; a kitchen scale for the wet tray)
- Shared spreadsheet with one row per input or output

## Before class

- Start the tray 10 days before the 90-minute analysis class. Allow 30 minutes for the launch and 5 minutes a day for the log.
- Weigh empty trays and dry coir before anything gets wet. These numbers cannot be recovered later.
- Choose one published set of emission factors for your region, and write down its source and year. Your utility or government energy agency is a good start. The factors in this lesson are placeholders.
- If a tray fails, keep the log. A failed tray has a footprint and no food, which is a real result.

## Steps

**Day 0: launch (30 minutes)**

1. Teams agree on the functional unit. Ask, "Why not report the footprint per tray?" *Trays differ in yield, so per tray is not a fair comparison.*
2. Draw the boundary on paper. List what is inside, what is outside, and one reason for each exclusion.
3. Weigh and record seed, dry coir and both trays. Sow about 42 g of radish seed per full tray.[^usu-grow] Set the meter to zero.

**Days 1 to 9: log (5 minutes a day)**

Before a weekend, water well on Friday afternoon and again first thing on Monday. Skip the weekend log entries and note the gap.

4. Record water added, kWh and anything thrown away. Note who measured.

**Day 10: analyze (90 minutes)**

5. Cut and weigh the shoots. Weigh the spent medium with its roots. Read the meter. (15 minutes)
6. Divide each row by the harvest and multiply by 100 g. Share the mass of the trays over the number of crops you expect to grow in them. (15 minutes)
7. Multiply each row by your emission factor. Add them up and rank them. (15 minutes)
8. **Sensitivity.** Change one assumption at a time to a low and a high value you can defend. Record the new total each time. Draw the results as bars, longest at the top. (20 minutes)
9. Write a one-page proposal: the change, the expected saving, its cost, one side effect, and how you would test it. (25 minutes)

**Next class: review.** Teams trade proposals and check one another's boundary, arithmetic and largest assumption.

## What is happening

The functional unit is what makes comparison possible. The boundary decides what the comparison means. Two honest teams can reach different totals because they drew different lines.

**Worked example.** All numbers here are example data, including the emission factors.

| Input | Per tray | Per 100 g shoots (250 g harvest) | Placeholder factor | g CO₂e per 100 g |
| --- | --- | --- | --- | --- |
| Electricity | 3.02 kWh | 1.21 kWh | 0.40 kg/kWh | 484 |
| Coir, dry | 250 g | 100 g | 0.50 kg/kg | 50 |
| Trays, 300 g used for 10 crops | 30 g | 12 g | 3.0 kg/kg | 36 |
| Seed | 42 g | 16.8 g | 1.0 kg/kg | 17 |
| Water | 2.0 L | 0.80 L | not counted | not counted |
| **Total** | | | | **587** |

In this example, electricity is 82% of the total. That makes the number of lit hours, the yield and the source of the electricity the things to work on. Now change the assumptions:

![Example data as a tornado chart around a base of 587 grams of carbon dioxide equivalent per 100 grams. Grid factor swings the total from 163 to 1,070, tray reuse from 558 to 911, light hours from 425 to 748, yield from 489 to 733, and the coir factor from 562 to 637.](../images/hs-18-b.svg)

The electricity supply dominates. Notice the tray: used for 10 crops it barely counts, and used once it adds over 300 g. Reuse is a habit, not a property of the plastic.

**Compare with care.** A life-cycle study of lettuce assumed 10 kWh per kg for vertical farms, against a literature average near 20.[^vf-lca] The example tray is at 12.1. For water, a model of lettuce in Arizona found about 20 L/kg with hydroponics and 250 L/kg in the field.[^barbosa] The example tray used 8 L/kg, but washing the tray and the greens was left outside the boundary.

**What people expect, and what the data say.** Many students guess that transport is the big item. Across the food system, transport is only about 6% of emissions.[^owid-local] Waste matters more than it looks. Preventing wasted food is the most environmentally beneficial option.[^epa-food] If a fifth of the shoots wilt in the refrigerator, only 200 g is eaten and the example rises from 587 to 733 g per 100 g eaten.

**The end of the line.** Spent medium is mostly water, coir and roots. It can go into a compost pile with two to three times as much brown material by volume.[^epa-compost] Buried in a landfill, food and plant waste can break down without oxygen and release methane. Food waste is about 24% of what is landfilled in US municipal sites and an estimated 58% of the methane that escapes from them.[^epa-methane]

## Record and discuss

| Item | In or out | Measured amount | Per 100 g | Source of the number | How sure? (high, medium, low) |
| --- | --- | --- | --- | --- | --- |
| Seed | in | | | | |
| Coir | in | | | | |
| Water | in | | | | |
| Electricity | in | | | | |
| Tray share | in | | | | |
| Shoots | out | | | | |
| Spent medium | out | | | | |

- Check the mass balance. Do the inputs equal the outputs? *Seed, coir and water weigh more than shoots plus spent medium. The gap is mostly water lost by evaporation and transpiration. In the example it is 42 + 250 + 2,000 − 250 − 900 = 1,142 g.*
- Which of your numbers is the weakest? *Usually an emission factor or the guess at tray lifetime, not a weight.*
- Your class has six trays. Can you say what "a tray of microgreens" costs the planet? *Only for this kit, room and season. Report the range across the six trays.*
- Would a lower footprint always be better? *Not if it moves the harm elsewhere, such as saving power but using far more water, or making food that nobody eats.*

## Check for understanding

- A team harvests 400 g using 3.6 kWh. Find kWh per functional unit. *3.6 / 4 = 0.90 kWh per 100 g.*
- Use this checklist for the proposal. *A strong one names the functional unit, targets a large item in the ranking, shows the arithmetic for the saving, tests it against at least one uncertain assumption, states a trade-off, and lists what was left out.*

## Adapt it

- **Make it simpler:** Track only electricity, water and plastic, and skip emission factors.
- **Go further:** Compare your 100 g with a purchased salad under the same functional unit.
- **No kit? No time?** Use the example inventory and spend the class on the sensitivity test and proposal.

## Safety

- Keep the meter, timer and plugs above and away from water. Unplug before moving lights.
- A wet full tray is heavy and tips easily. Two people carry it.
- An adult wets dry coir, which is dusty. Wash hands after handling the medium.
- Bag moldy trays, seal them and put them in the trash, not the compost. Radish is related to mustard, so check for allergies.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Environmental implications of lettuce sourcing: Comparison of sourcing from vertical farms and conventional production](https://pmc.ncbi.nlm.nih.gov/articles/PMC11759643/) (Heliyon)
- [Comparison of Land, Water, and Energy Requirements of Lettuce Grown Using Hydroponic vs. Conventional Agricultural Methods](https://pmc.ncbi.nlm.nih.gov/articles/PMC4483736) (International Journal of Environmental Research and Public Health)
- [Composting at Home](https://www.epa.gov/recycle/composting-home) (U.S. Environmental Protection Agency)
- [You want to reduce the carbon footprint of your food? Focus on what you eat, not whether your food is local](https://ourworldindata.org/food-choice-vs-eating-local) (Our World in Data)

## Sources

[^usu-grow]: Utah State University Extension. “Grow Your Own Microgreens.” <https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens>
[^vf-lca]: Cabrero Siñol, A., & Martin, M. Heliyon. “Environmental implications of lettuce sourcing: Comparison of sourcing from vertical farms and conventional production.” 2025. <https://pmc.ncbi.nlm.nih.gov/articles/PMC11759643/>
[^barbosa]: Barbosa, G. L., et al. International Journal of Environmental Research and Public Health. “Comparison of Land, Water, and Energy Requirements of Lettuce Grown Using Hydroponic vs. Conventional Agricultural Methods.” 2015. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4483736>
[^owid-local]: Ritchie, H. Our World in Data. “You want to reduce the carbon footprint of your food? Focus on what you eat, not whether your food is local.” 2020. <https://ourworldindata.org/food-choice-vs-eating-local>
[^epa-food]: U.S. Environmental Protection Agency. “Sustainable Management of Food Basics.” <https://www.epa.gov/sustainable-management-food/sustainable-management-food-basics>
[^epa-compost]: U.S. Environmental Protection Agency. “Composting at Home.” <https://www.epa.gov/recycle/composting-home>
[^epa-methane]: U.S. Environmental Protection Agency. “Quantifying Methane Emissions from Landfilled Food Waste.” 2023. <https://www.epa.gov/land-research/quantifying-methane-emissions-landfilled-food-waste>
