---
id: hs-11
title: Modeling the Curve
grade_band: 9-12
grades: "9–12"
topic: data
phase: grow
minutes: 60
grow_days: 12
summary: Students fit linear, exponential and logistic models to radish seedling heights, then use residuals and forecasts to judge them.
question: Which model best describes how a seedling grows taller, and what do its numbers mean?
seeds: [radish]
standards: [HSF-LE.A.1, HSF-IF.C.7, HSS-ID.B.6]
image: ../images/hs-11.svg
image_alt: "Example data. Mean radish height in millimeters is plotted from day 2 to day 12 with an S-shaped logistic curve through the points. A dashed line at 79 marks K. The midpoint is marked at day 5.35 and half of K. A strip below shows residuals scattered above and below zero, none larger than 3 millimeters."
learn_more: [os-logistic, usu-grow, umd-grow]
---

# Modeling the Curve

![Example data. A logistic curve runs through eleven mean heights of radish seedlings, with the ceiling K at 79 millimeters, the midpoint at day 5.35, and a strip of small residuals below.](../images/hs-11.svg)

A seedling starts slowly, shoots up, then nearly stops. A single "millimeters per day" hides that story. Students collect heights, fit three models to them, and find out what each one gets right and wrong.

## Learning goals

- Fit linear, exponential and logistic functions to the same data.
- Use residuals and root mean square error (RMSE) to judge a fit.
- Interpret K, r and t₀ in words and units.
- Explain why a model that fits can still fail as a forecast.

## Words to know

- **residual**: measured value minus the model's value
- **RMSE**: the square root of the mean squared residual, a typical size of miss in the units of the data
- **asymptote**: a value a curve approaches but does not cross
- **parameter**: a number that sets a model's shape, such as a slope
- **extrapolation**: using a model outside the range of its data

## Materials

For each group of three or four:

- 1 cup or small tray of damp coir, 15 radish seeds, spray bottle, cover, light
- 10 toothpicks numbered 1 to 10 with a fine marker
- Ruler marked in millimeters
- A computer with a spreadsheet, or Python with NumPy (a browser notebook works)

## Before class

- Sow 12 days before the modeling class. Radish usually shows roots in one to two days. Keep trays covered for the first one to two days, then lit.
- Space the seeds at least 2 cm apart so each plant can be followed. Crowding changes height.
- Students measure for about 5 minutes on every school day. Gaps for weekends are fine, because the models use the real day number.
- If a tray fails, use the example data below. Say so in the report.

## Steps

**Day 0: sow (15 minutes)**

1. Sow 15 seeds about 5 mm deep. When stems appear, mark 10 healthy seedlings with numbered toothpicks. Choose them before anyone knows which will grow well.

**Days 2 to 12: measure (5 minutes a day)**

2. Measure from the medium to the point where the seed leaves join the stem. Hold a leaning stem upright, gently. Record each plant to the nearest millimeter.
3. Enter the day number, the 10 heights and their mean in a shared sheet.

**Modeling day (60 minutes)**

4. Plot mean height against day. Before fitting anything, have each student sketch the curve they expect for days 0 to 20.
5. Fit a line with the spreadsheet's trendline or `LINEST`. Write the slope with units.
6. Set up the exponential, h = A·e^(kt), with A and k in their own cells. In the next column, compute each prediction, then the residual, then its square. Compute RMSE.
7. Use Solver, or change the cells by hand, to make RMSE as small as possible.
8. Do the same for the logistic, h = K / (1 + e^(−r(t − t₀))). Start with K equal to your tallest mean, r = 1, and t₀ equal to the day the plants reached half of K. With days in column A and K, r and t₀ in F1, F2 and F3, the formula is `=$F$1/(1+EXP(-$F$2*(A2-$F$3)))`.
9. Plot residuals against day for each model. Look for a pattern, not only for size.
10. Use each model to predict the height on day 20. Decide which forecast you would bet on, and why.

**Python option.** Replace the two lists with your own data. It searches many parameter values and keeps the best.

```python
import numpy as np

day = np.array([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
height = np.array([3, 9, 19, 36, 49, 63, 68, 76, 77, 80, 79])  # mm

def rmse(model):
    return np.sqrt(np.mean((height - model) ** 2))

m, c = np.polyfit(day, height, 1)
print(f"linear: slope={m:.1f} mm/day, RMSE={rmse(m*day + c):.1f} mm")

# For h = A * shape, the best A is sum(h*shape) / sum(shape^2)
def scaled(shape):
    A = (height * shape).sum() / (shape ** 2).sum()
    return A, A * shape

k = min(np.arange(0.01, 1.5, 0.01),
        key=lambda k: rmse(scaled(np.exp(k * day))[1]))
A, model = scaled(np.exp(k * day))
print(f"exponential: A={A:.1f} mm, k={k:.2f} per day, RMSE={rmse(model):.1f} mm")

def s_curve(r, t0):
    return 1 / (1 + np.exp(-r * (day - t0)))

r, t0 = min(((r, t0) for r in np.arange(0.1, 3, 0.02)
             for t0 in np.arange(1, 12, 0.05)),
            key=lambda p: rmse(scaled(s_curve(*p))[1]))
K, model = scaled(s_curve(r, t0))
print(f"logistic: K={K:.1f} mm, r={r:.2f} per day, t0={t0:.2f} days, "
      f"RMSE={rmse(model):.1f} mm")
print("residuals:", np.round(height - model, 1))
```

## What is happening

A linear model adds the same amount each day. An exponential model multiplies by the same factor each day. A logistic model starts almost like an exponential, then slows as it nears a ceiling, which gives an S shape.[^os-logistic]

Each logistic parameter has a meaning:

- **K** is the ceiling, in millimeters.
- **t₀** is the day the plant reaches K/2, which is also when it grows fastest.
- **r** sets how steep the rise is. The greatest speed is rK/4. In the example, 0.82 x 79 / 4 is about 16 mm per day.

Biologists often use this curve for populations, where K is the carrying capacity set by limited resources. A stem is not a population. Here the curve describes the shape but does not prove the cause. Stem elongation slows as cells finish stretching and as the plant is exposed to light. A few days without light lengthens stems,[^umd-grow] so K depends on how you grew the tray, not on the species alone.

The figure below makes the forecast problem plain. All three models were fitted to the same eleven points.

![Example data. Three models fitted to days 2 through 12 and extended to day 20. The exponential reaches 291 millimeters, the line reaches 162, and the logistic levels off at 79.](../images/hs-11-b.svg)

## Record and discuss

Results for the example data:

| Model | Parameters | RMSE (mm) | Forecast for day 20 (mm) | Our RMSE | Our forecast |
| --- | --- | --- | --- | --- | --- |
| Linear | slope 8.5 mm/day | 8.0 | 162 | | |
| Exponential | A = 17.7 mm, k = 0.14 per day | 13.0 | 291 | | |
| Logistic | K = 79.0 mm, r = 0.82 per day, t₀ = 5.35 days | 1.4 | 79 | | |

- What do the linear residuals look like? *Negative at both ends, positive in the middle. A curved pattern means the model has the wrong shape, even if RMSE looks acceptable.*
- Plot ln(height) against day for days 2 to 5 only and fit a line. Why does it do well there? *A straight line on a log plot means exponential growth, and early logistic growth is close to exponential. In the example the slope is 0.82 per day, a doubling time of ln 2 / 0.82 = 0.85 days. Carried to day 12, that model predicts over 12 meters.*
- The logistic has three parameters and the line has two. Is the contest fair? *Not fully. More parameters usually fit better. Test fairly by fitting days 2 to 9 only and predicting days 10 to 12.*
- Are eleven daily means eleven independent results? *No. They come from the same 10 plants, so one odd plant affects every day.*

## Check for understanding

- A model gives K = 95 mm, r = 0.60 per day, t₀ = 6 days. State the height at day 6 and the greatest growth rate. *47.5 mm, and 0.60 x 95 / 4 = 14.25, about 14 mm per day.*
- A student says, "R² is 0.92, so the line is right." *A good answer checks the residual plot for a pattern and the forecast for sense.*

## Adapt it

- **Make it simpler:** Give the spreadsheet with sliders for K, r and t₀, and fit by eye.
- **Go further:** Fit each of the 10 plants separately and report the mean and spread of K. Or grow a second tray kept dark for five days and test which parameters change.
- **No kit? No time?** Use the example data and start at step 4.

## Safety

- Use untreated radish seed. Radish is related to mustard, so check for allergies. Wash hands after handling seed or medium.
- Keep lights, plugs and laptops away from the spray bottle.
- Toothpicks are sharp. Set them well below eye level and lift the tray to measure instead of leaning over it.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [45.3 Environmental Limits to Population Growth](https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth) (OpenStax, Biology 2e)
- [Grow Your Own Microgreens](https://extension.usu.edu/yardandgarden/research/grow-your-own-microgreens) (Utah State University Extension)
- [Growing Microgreens and Baby Greens Indoors](https://extension.umd.edu/resource/growing-microgreens-and-baby-greens-indoors) (University of Maryland Extension)

## Sources

[^os-logistic]: OpenStax, Biology 2e. “45.3 Environmental Limits to Population Growth.” <https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth>
[^umd-grow]: University of Maryland Extension. “Growing Microgreens and Baby Greens Indoors.” <https://extension.umd.edu/resource/growing-microgreens-and-baby-greens-indoors>
