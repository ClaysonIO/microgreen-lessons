---
id: hs-15
title: Beer, Lambert, and Chlorophyll
grade_band: 9-12
grades: "10–12"
topic: chemistry
phase: harvest
minutes: 75
grow_days: 1
summary: Students extract chlorophyll in cold ethanol, test the Beer-Lambert law with a dilution series, and compare trays grown in light and in shade.
question: Does absorbance rise in step with chlorophyll concentration, and do shaded microgreens hold less of it?
seeds: [radish]
standards: [HS-PS4-4, HS-LS1-5, HSS-ID.B.6]
image: ../images/hs-15.svg
image_alt: "Five cuvettes in a red light beam hold 0, 25, 50, 75 and 100 percent chlorophyll extract, from clear to dark green. The outgoing beam gets fainter as the green deepens. Below, example absorbances of 0, 0.21, 0.41, 0.60 and 0.81 fall on a straight line."
learn_more: [os-light, hf-pigments, os-photo]
---

# Beer, Lambert, and Chlorophyll

![Five cuvettes of chlorophyll extract from clear to dark green in a red beam, above a graph in which absorbance rises in a straight line with relative concentration.](../images/hs-15.svg)

A darker green liquid holds more chlorophyll, but "darker" is not a number. Students turn color into a measurement, test how far it can be trusted, and use it on trays grown in light and in shade.

## Learning goals

- Prepare a dilution series and graph absorbance against concentration.
- Use A = εℓc, with units, to find a concentration.
- Explain why red light is a good choice for measuring chlorophyll and green light is a poor one.

## Words to know

- **absorbance (A)**: log₁₀(I₀ / I), where I₀ is the light reaching the detector through a blank and I is the light through the sample
- **transmittance**: I / I₀, the fraction of light that gets through
- **molar absorptivity (ε)**: how strongly a substance absorbs at one wavelength, in L/(mol·cm)
- **path length (ℓ)**: the distance light travels through the sample, usually 1 cm
- **blank**: a cuvette with solvent only

## Materials

For each group of three or four:

- 0.50 g of leaves from a light tray and 0.50 g from a shade tray (seed leaves only, no stems)
- 75 mL of 95% ethanol, or 91% isopropyl alcohol, in a closed bottle
- Mortar, pestle, pinch of clean sand, 2 capped 15 mL tubes, filter paper, funnel, foil
- 5 mL syringe or pipette, 5 small clean tubes, 6 matching cuvettes, capped if possible
- Spectrophotometer set near 664 nm, **or** the phone set-up: a steady red LED, a box with a slot for the cuvette, and a phone with a light-meter app
- Goggles, balance

## Before class

- Nine days ahead, sow four small radish trays the same way. After the dark phase, keep two in full light and two in the same place under two layers of shade cloth or thin white fabric.
- Water all four alike. If a tray fails, buy greens and do the dilution series only.
- Test the instrument with one extract. Some school colorimeters offer red at 635 nm, not 664 nm. They still give a straight line, with smaller readings.

## Steps

**Extract (20 minutes)**

1. Put on goggles. Check that there are no hot plates, burners or other ignition sources in the room.
2. Weigh 0.50 g of leaf. Grind it with sand and 5 mL of ethanol for 2 minutes. Pour into a tube, rinse the mortar into it, and make up to 10.0 mL with ethanol. Cap it and wrap it in foil.
3. Leave it for 10 minutes at room temperature, shaking twice. Filter if cloudy. Do not warm it. Repeat for the other tray.

**Build the series (15 minutes)**

4. Dilute the light-tray extract 1 in 5: 3.0 mL of extract plus 12.0 mL of ethanol. Check that its absorbance is between 0.5 and 1.0. If it is higher, dilute it again and write down the factor. Call this solution "100%".
5. Make 4.0 mL of each level in the small tubes, swirl, then fill a cuvette about three-quarters full from each:

| Level | 0% | 25% | 50% | 75% | 100% |
| --- | --- | --- | --- | --- | --- |
| "100%" solution (mL) | 0 | 1.0 | 2.0 | 3.0 | 4.0 |
| Ethanol (mL) | 4.0 | 3.0 | 2.0 | 1.0 | 0 |

**Measure (25 minutes)**

6. Wipe each cuvette. Set zero with the 0% cuvette, then read the rest from weakest to strongest. With a phone, record lux and compute A = log₁₀(I₀ / I). If I₀ is 400 lux and the sample reads 180 lux, A = 0.35.
7. Graph A against relative concentration. Fit a line. Then dilute the shade-tray extract 1 in 5 and read it.

**Compare (15 minutes)**

8. Pool the class results for light and shade. Each tray is one replicate. Several samples from one tray are not.

## What is happening

Chlorophyll in the thylakoid membranes is where light first acts in photosynthesis.[^os-photo] Chlorophyll a absorbs blue and red light, not green, which is why leaves look green.[^os-light] In alcohol its main peaks are near 430 nm in the blue and 663 to 665 nm in the red. Carotenoids also absorb blue, so the red peak is the cleaner choice for measuring chlorophyll.

![A simplified sketch of chlorophyll a absorption, with a tall peak near 430 nanometers, a second peak near 664 nanometers and almost none in the green. A shaded band shows carotenoids overlapping only the blue peak.](../images/hs-15-b.svg)

Each thin slice of solution absorbs the same *fraction* of the light that reaches it. Transmitted light therefore falls exponentially, and its logarithm falls in a straight line:

A = εℓc

At A = 1, 10% of the light gets through. At A = 2, only 1% does, and stray light in a school instrument can swamp it. That is why the line bends at high concentration, and why you diluted first.

**Worked example.** Suppose your reference gives ε = 75,000 L/(mol·cm) for chlorophyll a in alcohol near 664 nm. A reading of 0.60 in a 1 cm cuvette means c = 0.60 / 75,000 = 8.0 x 10⁻⁶ mol/L. With a molar mass of 893.5 g/mol, that is 7.1 mg/L. The extract was diluted 1 in 5, so it held 36 mg/L, or 0.36 mg in 10.0 mL. That came from 0.50 g of leaf: about 0.71 mg per gram.

This treats all the red absorption as chlorophyll a. Chlorophyll b absorbs a little there too, so the answer is an estimate. Trust the comparison between trays more than the absolute number.

**Light or shade?** Do not assume shade means less. Leaves in shade are often thinner and invest heavily in catching light, so chlorophyll *per gram* can match or beat that of leaves in full light, even when the tray weighs less. Complete darkness is different: those seedlings stay yellow.

## Record and discuss

| Relative concentration | 0 | 0.25 | 0.50 | 0.75 | 1.00 |
| --- | --- | --- | --- | --- | --- |
| Example data: A | 0.00 | 0.21 | 0.41 | 0.60 | 0.81 |
| Our A | | | | | |

| Tray | A of 1 in 5 dilution | mg chlorophyll per g leaf | Shoot mass of tray (g) |
| --- | --- | --- | --- |
| Light 1, Light 2 | | | |
| Shade 1, Shade 2 | | | |

- Does your line pass through zero? *It should be close, since the blank set zero. A clear offset suggests cloudiness, a smudged cuvette or a bad blank.*
- What is the slope? *In the example it is 0.80 per unit of relative concentration. It equals εℓ times the concentration of the "100%" solution.*
- Why might a phone give a curve and not a line? *The LED covers a band of wavelengths, room light leaks in, and an app may process the signal. Phones that estimate light from the camera adjust exposure automatically.*
- With two trays per treatment, how strong is your claim? *Weak. State the difference and the overlap, and say what you would do with six trays.*

## Check for understanding

- An extract gives A = 2.7 undiluted and 0.60 after a 1 in 5 dilution. Which should you use, and why? *The diluted one: 0.60 x 5 = 3.0. At 2.7 so little light arrives that the reading is unreliable.*
- Predict the reading if you used a green LED. *A small absorbance and a shallow slope, because chlorophyll absorbs little green light.*

## Adapt it

- **Make it simpler:** Use green food coloring in water with a red light to learn the series, and show the plant extract as a demonstration.
- **Go further:** Scan 400 to 700 nm and explain the peaks. Or leave a capped extract in bright light for a day and measure how much color it loses.
- **No kit? No time?** Use spinach leaves and the example data.

## Safety

- Ethanol and isopropyl alcohol are highly flammable. No flames, hot plates or sparks anywhere in the room, and never heat an extract. Keep bottles capped and the room ventilated.
- Wear goggles. Lab ethanol is poisonous to drink. Extracts and ground leaves are never tasted.
- Do not stare into a bright LED.
- Collect all alcohol waste in a labelled, closed container for proper disposal. Check for mustard-family allergies before students handle radish.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [8.2 The Light-Dependent Reactions of Photosynthesis](https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis) (OpenStax, Biology 2e)
- [Leaf Pigments](https://harvardforest.fas.harvard.edu/education-opportunities/classic-outreach-resources/autumn-foliage-color/leaf-science/leaf-pigments/) (Harvard Forest)
- [8.1 Overview of Photosynthesis](https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis) (OpenStax, Biology 2e)

## Sources

[^os-photo]: OpenStax, Biology 2e. “8.1 Overview of Photosynthesis.” <https://openstax.org/books/biology-2e/pages/8-1-overview-of-photosynthesis>
[^os-light]: OpenStax, Biology 2e. “8.2 The Light-Dependent Reactions of Photosynthesis.” <https://openstax.org/books/biology-2e/pages/8-2-the-light-dependent-reactions-of-photosynthesis>
