---
id: hs-09
title: Pulling Water Uphill
grade_band: 9-12
grades: "10–12"
topic: water
phase: grow
minutes: 60
grow_days: 6
summary: Students make a salt dilution series, calculate how strongly each solution holds water, and find the dose that halves radish root growth.
question: How salty can water get before a radish root grows only half as long?
seeds: [radish]
standards: [HS-LS1-3, HS-PS1-7, HSN-Q.A.1]
image: ../images/hs-09.svg
image_alt: "Graph of root length against salt. Length falls from 62 millimeters at 0 millimolar to 5 at 200 millimolar. A top scale shows osmotic potential falling from 0 to minus 0.93 megapascals. A dashed line at half the control length meets the curve near 97 millimolar, marked EC50. Beside the graph, seedlings at 0, 100 and 200 millimolar have long, medium and very short roots."
learn_more: [os-water, salt-bmc, salt-brassica]
---

# Pulling Water Uphill

![Root length falls as salt rises from 0 to 200 millimolar, with half the control length reached near 97 millimolar. A second scale shows osmotic potential falling to minus 0.93 megapascals. Three seedlings show long, medium and very short roots.](../images/hs-09.svg)

A seed on a wet towel can still be short of water. Dissolved salt lowers the water's potential, so a root has to pull harder to take any in. You will make solutions of known strength, calculate that pull in megapascals, and see where root growth gives way.

## Learning goals

- Prepare a dilution series and account for the mass of solute at every step.
- Calculate osmotic potential from concentration and temperature.
- Build a dose-response curve and estimate an EC50 by interpolation.
- Separate two ways in which salt harms plants.

## Words to know

- **water potential (Ψ)**: a measure, in megapascals (MPa), of the tendency of water to move; water moves from higher to lower
- **osmotic potential**: the part of water potential due to dissolved particles; zero for pure water and negative for solutions
- **mM (millimolar)**: thousandths of a mole per liter
- **EC50**: the dose that gives half of the effect; here, half of the control root length

## Materials

For each of four teams:

- 5.84 g of table salt without iodine or additives if possible (NaCl)
- 1 L of distilled water, a 500 mL volumetric flask or good graduated cylinder, a 100 mL cylinder
- 6 labeled beakers or jars, 6 petri dishes with lids, paper towel circles
- 150 untreated radish seeds, forceps, a 5 mL syringe or pipette, sealing tape
- Balance reading to 0.01 g, ruler in millimeters, goggles

## Before class

- Check that day 5 or 6 after sowing is a school day. If day 1 is a Wednesday or Thursday, day 6 is a Monday or Tuesday.
- Test one dish: 5 mL should wet two layers of towel with no pool. Adjust the volume for all dishes if it does not.
- Each team makes its own series, so each team is one full replicate. That way, dilution mistakes show up as spread among teams and do not bias every dish the same way.

## Steps

**Day 1: make the solutions (35 minutes)**

1. Calculate the stock. The molar mass of NaCl is 58.44 g/mol. For 500 mL at 200 mM: 0.200 mol/L x 0.500 L x 58.44 g/mol = **5.84 g**.
2. Dissolve the salt in about 400 mL of distilled water. **Then** add water up to 500 mL. Adding 500 mL of water to the salt gives a slightly larger volume and a weaker solution.
3. Dilute with C₁V₁ = C₂V₂. For 100 mL at 50 mM: V₁ = 50 x 100 / 200 = 25 mL of stock, topped up to 100 mL. Follow the table below. Mix each beaker well.

![Six beakers, each holding 100 milliliters. The volume of 200 millimolar stock is 0, 12.5, 25, 50, 75 and 100 milliliters, and distilled water makes up the rest. The layers are drawn apart to show the volumes, but the real solutions are mixed.](../images/hs-09-b.svg)

4. Check conservation of mass. The 25 mL of stock contains 0.292 g of salt. After dilution, the beaker still contains 0.292 g. Only the volume changed.

**Day 1: sow (25 minutes)**

5. Line each dish with two layers of towel. Add 5 mL of the matching solution. Use a rinsed syringe and go from weakest to strongest.
6. Place 25 seeds in each dish, 1.5 cm apart. Close and tape the lid. Weigh the sealed dish and write the mass on it.
7. Stack the dishes in random order in a dim place at 20 to 24 °C.

**Days 2 to 5: keep the dose steady (5 minutes a day)**

8. Weigh the dishes. If one has lost more than about 0.3 g, add back that mass of **distilled water**, not salt solution. Water evaporates and salt stays behind, so topping up with solution would raise the dose.

**Day 6: measure (50 minutes)**

9. Count the seeds with roots of at least 2 mm.
10. Lift seedlings one at a time onto dark card so tangled roots do not snap. Measure the main root of the first 10 germinated seeds along a line you chose in advance. Record a mean for the dish. If fewer than 10 germinated, measure them all and note the number.
11. Combine teams: for each concentration, average the four dish means and note their range.
12. Plot mean root length against concentration. Mark half of the control length on the vertical axis and read across and down to the EC50.

## What is happening

Water moves from higher to lower water potential.[^os-water] For a dilute solution, osmotic potential is about

**Ψs = −iCRT**

Here C is in mol/L, R = 0.00831 L·MPa/(mol·K), and T is in kelvin. The factor i counts dissolved particles. NaCl splits in two, so i would ideally be 2. In real solutions the ions interact, and i is nearer 1.8 to 1.9. With i = 1.9 at 22 °C (295 K), 100 mM gives

Ψs = −1.9 x 0.100 x 0.00831 x 295 = **−0.47 MPa**

| Target (mM) | Stock (mL) | Water to make 100 mL (mL) | Salt in beaker (g) | Ψs (MPa) |
| --- | --- | --- | --- | --- |
| 0 | 0 | 100 | 0 | 0 |
| 25 | 12.5 | 87.5 | 0.146 | −0.12 |
| 50 | 25 | 75 | 0.292 | −0.23 |
| 100 | 50 | 50 | 0.584 | −0.47 |
| 150 | 75 | 25 | 0.877 | −0.70 |
| 200 | 100 | 0 | 1.169 | −0.93 |

A dry seed has an extremely low water potential, so it can take up some water even at 200 mM. Growing is harder. A root cell lengthens only while water flows in and keeps up its pressure. To do that in salty water, the cell must collect solutes until its own potential is lower than the solution's.

Salt does harm in a second way. Sodium and chloride ions can build up and disturb enzymes and the uptake of potassium. *Brassica* plants cope partly by making protective solutes, shutting sodium out and holding on to potassium.[^salt-brassica] In a study of broccoli and more tolerant species, germination and seedling growth were both highly sensitive to salt. Broccoli seedlings grew less as salinity rose, and arugula germination dropped at 100 and 150 mM.[^salt-bmc] Your radish seed may be tougher or weaker.

## Record and discuss

Example data, invented:

| NaCl (mM) | 0 | 25 | 50 | 100 | 150 | 200 |
| --- | --- | --- | --- | --- | --- | --- |
| Germinated (%) | 96 | 95 | 93 | 88 | 70 | 41 |
| Mean root length (mm) | 62 | 58 | 49 | 30 | 14 | 5 |
| Length, % of control | 100 | 94 | 79 | 48 | 23 | 8 |

Half of 62 mm is 31 mm, which lies between 50 and 100 mM: 50 + (49 − 31)/(49 − 30) x 50 = **97 mM**, or about −0.45 MPa.

- Which responded first, germination or root length? *In the example, root length. Germination is not halved until about 188 mM. A tray could look well sprouted and still be badly stressed.*
- How exact is "97 mM"? *Shift the 31 mm line by 3 mm either way and the EC50 runs from 89 to 105. "About 90 to 105 mM" is a fair report.*
- Can this experiment tell the pull on water from ion poisoning? *No. Both rise together. You would need a second solute at the same osmotic potential.*
- The roots at 25 mM were longer than the control. Mistake? *Perhaps chance, or a small real effect. Look at the spread among the four teams before explaining it.*

## Check for understanding

- How much 200 mM stock makes 100 mL at 80 mM, and what is Ψs at 295 K? *40 mL, and about −0.37 MPa.*
- A student leaves the dishes unsealed and tops them up with salt solution. How does this shift the EC50? *The true dose climbs above the label, so harm appears at a lower labeled dose and the EC50 comes out too low.*

## Adapt it

- **Make it simpler:** Hand out ready-made 0, 50, 100 and 200 mM solutions and compare root lengths.
- **Go further:** Add a sucrose dish that matches 100 mM NaCl. Sucrose does not split, so i = 1 and it takes 190 mM, or 65 g/L. If roots do better in sucrose than in salt, ions share the blame. Sugar feeds mold, so measure early.
- **No kit? No time?** Do the solution work and use the example data.

## Safety

- Wear goggles while mixing. Wipe up spills, since salt water is slippery and corrodes balances.
- Label every beaker. Nothing in the lab is tasted, including salt and sugar solutions and the seedlings.
- Check for mustard and brassica allergies. Discard moldy dishes sealed.
- Pour leftovers down the sink with plenty of water, not onto soil or plants. Wash hands at the end.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [30.5 Transport of Water and Solutes in Plants](https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants) (OpenStax, Biology 2e)
- [Comparative Adaptations of High-Tolerant Species and Broccoli Cultivars to Salinity Stress During Germination and Early Development Stages](https://link.springer.com/article/10.1186/s12870-025-06723-3) (BMC Plant Biology)
- [Salt Stress in Brassica: Effects, Tolerance Mechanisms, and Management](https://link.springer.com/10.1007/s00344-021-10338-x) (Journal of Plant Growth Regulation)

## Sources

[^os-water]: OpenStax, Biology 2e. “30.5 Transport of Water and Solutes in Plants.” <https://openstax.org/books/biology-2e/pages/30-5-transport-of-water-and-solutes-in-plants>
[^salt-brassica]: Journal of Plant Growth Regulation. “Salt Stress in Brassica: Effects, Tolerance Mechanisms, and Management.” 2021. <https://link.springer.com/10.1007/s00344-021-10338-x>
[^salt-bmc]: Almagro-Lopez, C., et al. BMC Plant Biology. “Comparative Adaptations of High-Tolerant Species and Broccoli Cultivars to Salinity Stress During Germination and Early Development Stages.” 2025. <https://link.springer.com/article/10.1186/s12870-025-06723-3>
