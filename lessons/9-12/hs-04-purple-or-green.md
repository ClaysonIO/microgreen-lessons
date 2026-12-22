---
id: hs-04
title: Purple or Green?
grade_band: 9-12
grades: "9–12"
topic: structure
phase: plant
minutes: 60
grow_days: 7
summary: Students practice a chi-square test on Mendel's flower counts, then score stem color in their own F2 seedlings and test a 3 to 1 prediction.
question: Do the stem colors in our F2 seedlings fit the 3 to 1 ratio that a single gene predicts?
seeds: [fast plants]
standards: [HS-LS3-3, HS-LS3-2]
image: ../images/hs-04.svg
image_alt: "Left: a Punnett square crossing two ANL/anl plants. Three boxes hold seedlings with purple stems and one box, anl/anl, holds a seedling with a pale green stem. Right: a tray of 48 F2 seedlings with 35 purple stems and 13 non-purple stems, compared with 36 and 12 expected."
learn_more: [fastplants-f2, os-mendel, nist-chi, fastplants-gene]
---

# Purple or Green?

![A Punnett square of two ANL/anl plants gives three purple-stemmed boxes and one non-purple box. Beside it, a tray of 48 F2 seedlings has 35 purple and 13 non-purple stems, with 36 and 12 expected.](../images/hs-04.svg)

A Punnett square says three quarters. A real tray says 35 out of 48, or 39, or 31. How far from three quarters can a tray stray before you should doubt the genetics? You will settle that with numbers, first on Mendel's data and then on seedlings you grew.

## Learning goals

- Predict F2 genotypes and phenotypes for one gene with a dominant allele.
- Calculate and interpret a chi-square goodness-of-fit statistic.
- Explain why "consistent with 3:1" is not the same as "proven".
- Trace a visible trait back to a difference in a gene.

## Words to know

- **F1 and F2**: the first generation from a cross, and the generation made by crossing F1 plants with each other
- **hypocotyl**: the seedling stem below the seed leaves
- **anthocyanin**: the pigment that makes these stems purple
- **null hypothesis**: here, that the true ratio is 3:1 and any gap is chance
- **degrees of freedom**: the number of categories minus one; two colors give 1

## Materials

For a class sharing one F2 population:

- About 200 F2 *Brassica rapa* (Fast Plants) seeds from a purple x non-purple stem cross
- 10 seeds each of the purple F1 and the non-purple parent, as color references
- 8 half-size containers with holes, damp coir 2 cm deep, spray bottles, clear covers
- A bright white LED or fluorescent light
- White card, toothpicks for moving seed, calculators

A standard microgreen kit supplies everything but the seed. A packet of "purple radish" or a color mix will not do, because it is not the F2 of a known cross.

## Before class

- Order the seed two to three weeks ahead and check that the label says F2.
- Choose a sowing day so that day 4 or 5 and day 7 are both school days. A Thursday start scores on Monday and Wednesday.
- Test your light. Anthocyanin is weak in dim light, and a pale purple stem can be scored as green. Keep the lamp close, following its instructions, and leave it on at least 16 hours a day from the first day. Skip the dark phase used for microgreens.
- Sow the two reference lines in one labeled container.

## Steps

**Day 1, part A: practice on Mendel (30 minutes)**

1. Tell students that Mendel counted 705 violet and 224 white flowers in one F2 generation.[^os-mendel] Ask, "If the true ratio is 3:1, what should he have seen?"
2. Work out the expected counts. The total is 929, so 0.75 x 929 = 696.75 and 0.25 x 929 = 232.25. Do not round them. An expected count is an average, not a real plant.
3. Calculate chi-square, the sum of (observed − expected)² / expected:[^nist-chi]

   (705 − 696.75)² / 696.75 + (224 − 232.25)² / 232.25 = 0.098 + 0.293 = **0.39**

4. Compare it with the table below. At 1 degree of freedom, 0.39 is far under the critical value of 3.84. A gap this large or larger would show up in about half of all experiments even if the ratio were exactly 3:1.

| Chi-square, df = 1 | 0.02 | 0.46 | 1.32 | 2.71 | **3.84** | 6.63 |
| --- | --- | --- | --- | --- | --- | --- |
| Probability of a gap at least this big | 0.90 | 0.50 | 0.25 | 0.10 | **0.05** | 0.01 |

**Day 1, part B: sow (30 minutes)**

5. Draw the cross and complete the Punnett square. Write a prediction for a tray of 24.
6. Set 24 F2 seeds per container in a 4 x 6 grid, about 2 cm apart, so no stem hides another. Press them lightly onto the coir and mist.
7. Cover with a clear lid and place under the light. Take the lid off once most seedlings have shed their seed coats.

**Day 4 or 5: score (20 minutes)**

8. Hold a white card behind each row. Compare each stem with the reference seedlings, looking at the hypocotyl near the soil. Ignore leaf color.
9. Have two students score every seedling separately and write the results down before talking. Recheck any seedling they disagree on. If it stays unclear, call it "unscored" and report how many there were.
10. Record how many seeds did not come up.

**Day 7: check and test (25 minutes)**

11. Score again, because late seedlings may have colored up. Use day 7 as the final count.
12. Run a chi-square test on your own 24, then on the pooled class count. Compare the two conclusions.

## What is happening

Purple stem depends on the dominant allele *ANL*. Plants with two recessive alleles, *anl/anl*, are non-purple. The F1 are all purple, and the F2 are expected to be about 3 purple to 1 non-purple.[^fastplants-f2] Each F1 plant is *ANL/anl* and passes on either allele with a chance of one half, so a seedling gets *anl* from both sides with a chance of 1/2 x 1/2 = 1/4.

The alleles differ in DNA. The leading candidate for this gene codes for dihydroflavonol 4-reductase, an enzyme on the pathway that builds anthocyanin. Non-purple plants carry an insertion related to a transposon, a piece of mobile DNA, which is predicted to disrupt the gene.[^fastplants-gene] That accounts for the pattern of dominance: one working copy makes enough enzyme to turn the stem purple. "Candidate" is the researchers' own word, and it is a claim to be tested like any other.

Chi-square measures the total gap between observed and expected, scaled for sample size. A small value means the data fit the model. It does not prove the model, because other models might fit as well. A large value means that either something unlikely happened or an assumption is wrong. Possible culprits include poor light, uneven germination of the two types, mixed seed, or more than one gene.

## Record and discuss

| | Purple | Non-purple | Total | Not up or unscored |
| --- | --- | --- | --- | --- |
| Our tray, observed | | | | |
| Our tray, expected (3:1) | | | | xxx |
| Class, observed | | | | |
| Class, expected (3:1) | | | | xxx |

- Eight groups each test their own tray. Would it be strange if one got a chi-square above 3.84? *No. Even when 3:1 is true, about 1 test in 20 crosses that line.*
- Trays give 70% purple. Is that evidence against 3:1? *It depends on the count. At 100 seedlings chi-square is 1.33. The same 70% needs 289 seedlings to pass 3.84.*
- Suppose non-purple seeds sprouted less often. How would the count shift? *Too few non-purple. This is why ungerminated seeds are recorded.*
- Can you tell *ANL/ANL* from *ANL/anl* by looking? How could you find out? *Not reliably. Grow the plant on, cross it with a non-purple plant and score the offspring.*

## Check for understanding

- A class counts 28 purple and 20 non-purple. Test it against 3:1. *Expected 36 and 12. Chi-square = 64/36 + 64/12 = 7.11, above 3.84. Reject 3:1, then check the light, the scoring and the seed label.*
- A student writes, "Chi-square was 0.27, so our F2 is definitely 3:1." Ask for a better sentence. *The data are consistent with 3:1, and this test gives no reason to reject it.*

## Adapt it

- **Make it simpler:** Count the pooled class tray, compare percentages with 75% and 25%, and skip the statistic.
- **Go further:** Simulate the experiment in a spreadsheet. Draw 48 random seedlings with a 0.75 chance of purple, calculate chi-square, repeat 200 times and see how many pass 3.84.
- **No kit? No time?** Use the tray in the picture: 35 purple and 13 non-purple against 36 and 12 gives a chi-square of 0.11.

## Safety

- These seeds are sold for teaching, not as food. No one tastes the seedlings.
- *Brassica rapa* is a relative of mustard. Check for mustard and brassica allergies.
- Wet dry coir before students arrive, keep the lamp and its plug dry, and do not look straight at bright LEDs.
- Wash hands after handling seed or coir.[^cdc-hands]

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Non-Purple Stem F1/F2 Seed Guide (PDF)](https://fastplants.org/wp-content/uploads/2017/02/F12NonPurpleStem.pdf) (Wisconsin Fast Plants)
- [12.1 Mendel's Experiments and the Laws of Probability](https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability) (OpenStax, Biology 2e)
- [1.3.5.15 Chi-Square Goodness-of-Fit Test](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm) (NIST/SEMATECH e-Handbook of Statistical Methods)
- [The Gene Encoding Dihydroflavonol 4-Reductase Is a Candidate for the anthocyaninless Locus of Rapid Cycling Brassica rapa](https://pmc.ncbi.nlm.nih.gov/articles/PMC4993499) (PLoS ONE)

## Sources

[^os-mendel]: OpenStax, Biology 2e. “12.1 Mendel's Experiments and the Laws of Probability.” <https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability>
[^nist-chi]: NIST/SEMATECH e-Handbook of Statistical Methods. “1.3.5.15 Chi-Square Goodness-of-Fit Test.” <https://www.itl.nist.gov/div898/handbook/eda/section3/eda35f.htm>
[^fastplants-f2]: Wisconsin Fast Plants. “Non-Purple Stem F1/F2 Seed Guide (PDF).” <https://fastplants.org/wp-content/uploads/2017/02/F12NonPurpleStem.pdf>
[^fastplants-gene]: Wendell, D. L., Vaziri, A., & Shergill, G. PLoS ONE. “The Gene Encoding Dihydroflavonol 4-Reductase Is a Candidate for the anthocyaninless Locus of Rapid Cycling Brassica rapa.” 2016. <https://pmc.ncbi.nlm.nih.gov/articles/PMC4993499>
[^cdc-hands]: CDC. “About Handwashing.” <https://www.cdc.gov/clean-hands/about/index.html>
