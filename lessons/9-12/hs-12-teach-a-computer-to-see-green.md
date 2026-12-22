---
id: hs-12
title: Teach a Computer to See Green
grade_band: 9-12
grades: "9–12"
topic: engineering
phase: grow
minutes: 90
grow_days: 7
summary: Students run a short Python program that measures canopy cover from tray photos, then test it against a card of known area and against their own eyes.
question: How accurately can a simple program measure how much of a tray is covered by leaves?
seeds: [radish]
standards: [HS-ETS1-4, HSN-Q.A.3]
image: ../images/hs-12.svg
image_alt: "A three-stage pipeline. A top-down photo shows green leaves and pink stems on brown medium. Two sample pixels are worked out: a leaf pixel gives an excess green of 0.67 and counts as plant, a coir pixel gives minus 0.03 and does not. The result is a black and white mask with its percent cover."
learn_more: [plantcv, psu-cover, imagej]
---

# Teach a Computer to See Green

![Pipeline from a top-down tray photo, through an excess green score for each pixel, to a black and white mask and a percent cover figure.](../images/hs-12.svg)

Plant scientists use photos to measure canopy cover: the percent of an area covered by plants.[^psu-cover] Students run a short program that does this, then do the part that matters most: finding out how wrong it is.

## Learning goals

- Explain how a color index and a threshold turn a photo into a measurement.
- Calibrate a measuring tool against a known standard.
- Report a result with an uncertainty and a suitable number of digits.

## Words to know

- **canopy cover**: the percent of the surface hidden by leaves when seen from above
- **threshold**: the cut-off value that separates "plant" from "not plant"
- **mask**: a black and white image that marks which pixels were counted
- **excess green (ExG)**: 2g − r − b, where r, g and b are each color's share of a pixel's total
- **false positive**: a pixel the program counts as leaf that is not leaf

## Materials

For each group of two or three:

- 1 small tray sown with radish 7 days earlier, on brown coir
- Phone or camera, and a stack of books or a stand to hold it level above the tray
- Computer with Python, NumPy and Pillow, or a free browser notebook
- 1 calibration card: brown cardboard, 30 x 20 cm, with three green paper rectangles of 10 x 5 cm glued flat, not overlapping

## Before class

- Sow the trays 7 days ahead. Vary the seeding so that trays range from sparse to full. A full tray gives almost 100% and hides errors.
- Uncover at day 1 or 2. Yellow, dark-grown leaves are hard for this method.
- Run the code once on the computers students will use. If NumPy or Pillow is missing, `pip install numpy pillow` adds both.
- Set phones to save JPEG. The program may not open HEIC files.
- Work out the card's true cover yourself: 3 x 50 cm² / 600 cm² = 25%.

## Steps

**Part 1: photograph (15 minutes)**

1. Set the camera level, directly above the tray, in even light with no flash and no hard shadows. Photograph the tray, then the calibration card, from the same height.
2. Crop each photo to the inside edges of the tray or card. Anything left in the frame counts as area.
3. Save them as `tray.jpg` and `card.jpg` in the same folder as the program.

**Part 2: read the code, then run it (25 minutes)**

4. Work one pixel by hand. For a leaf pixel (60, 150, 60) the total is 270, so r = 0.222, g = 0.556, b = 0.222 and ExG = 0.67. For a coir pixel (138, 90, 51) ExG = −0.03.
5. Since r + g + b = 1, have students show that ExG = 3g − 1. A threshold of 0.10 therefore asks whether green is more than 36.7% of the pixel's total.
6. Paste in the program and run it on the card first.

```python
import numpy as np
from PIL import Image, ImageDraw

PHOTO = "tray.jpg"      # your cropped photo
THRESHOLD = 0.10        # raise it if soil is counted, lower it if leaves are missed

img = Image.open(PHOTO).convert("RGB")
img.thumbnail((1200, 1200))                 # shrink big photos
rgb = np.asarray(img).astype(float)
total = rgb.sum(axis=2)
total[total == 0] = 1                       # avoid dividing by zero
r, g, b = [rgb[:, :, i] / total for i in range(3)]
exg = 2 * g - r - b                         # excess green, pixel by pixel

for t in (THRESHOLD - 0.05, THRESHOLD, THRESHOLD + 0.05):
    print(f"threshold {t:.2f}: {100 * (exg > t).mean():.1f}% green")

mask = exg > THRESHOLD
Image.fromarray((mask * 255).astype("uint8")).save("mask.png")

# 100 check points: judge these by eye, then compare with the 1s and 0s below
h, w = mask.shape
ys = ((np.arange(10) + 0.5) * h / 10).astype(int)
xs = ((np.arange(10) + 0.5) * w / 10).astype(int)
draw = ImageDraw.Draw(img)
for y in ys:
    for x in xs:
        x, y = int(x), int(y)
        draw.ellipse([x - 7, y - 7, x + 7, y + 7], outline="red", width=2)
img.save("points.png")
for y in ys:
    print(" ".join(str(int(mask[y, x])) for x in xs))
```

**Part 3: calibrate (20 minutes)**

7. Compare the result for the card with 25%. If they differ by more than 2 points, check the crop and look at `mask.png` for the cause before touching the threshold.
8. Change `PHOTO` to `tray.jpg`. Look at the mask beside the photo. Adjust the threshold only if you can say what it is getting wrong, then write down the value and keep it for every photo.

**Part 4: check against people (30 minutes)**

9. Open `points.png`, which marks 100 points on the photo. One student judges each point "leaf" or "not leaf" without seeing the program's answers. A second student does the same.
10. Compare the first student's calls with the printed 1s and 0s. Fill in the four-box table below.

## What is happening

The program knows nothing about plants. It scores color. Dividing by the total makes the score depend on the mix of colors and much less on brightness, so a dim corner and a bright corner can give similar scores. Research tools work in a related way: they convert the photo to a color scale that separates plant from background, then apply a threshold that has to be adjusted to the lighting.[^plantcv]

Expect these errors:

- **Pink stems** score far below zero, so they are missed. That is right for leaf cover and wrong for total plant cover.
- **Yellow leaves** can score close to 0.1. They may drop in or out as the threshold moves.
- **Edges** of leaves blur into the background, and at a low threshold the blends count as leaf. We tested this code on a computer-drawn tray with a known leaf cover of 36%. At a threshold of 0.10 it reported 39%.
- **Very dark pixels** have so little color that small camera errors swing the ratio.
- **Overlap** is invisible from above. Cover stops at 100% while the plants keep growing, so cover is not biomass.

## Record and discuss

Example data for one tray and 100 points:

| | Program: leaf | Program: not leaf | Total |
| --- | --- | --- | --- |
| Eye: leaf | 29 | 3 | 32 |
| Eye: not leaf | 4 | 64 | 68 |
| Total | 33 | 67 | 100 |

- What is the agreement? *(29 + 64) / 100 = 93%. The 4 are false positives and the 3 are false negatives.*
- Is the eye the truth? *No. Two students often disagree at leaf edges. Compare their two sets first: that is the best agreement you could ask of the program.*
- The eye gives 32% cover from 100 points. How uncertain is that? *Treating the points as a random sample, √(0.32 x 0.68 / 100) = 0.047, so about ±5 percentage points. A grid is not truly random, but this is a fair guide.*
- The program prints one decimal place. Should you report 39.1%? *Look at how far the answer moves when the threshold changes by 0.05. If it moves by 2 points, "39 ± 2%" is honest and 39.1% is not.*

Now photograph the tray daily with the same set-up and plot cover against day. Ask where a grower could use the number, for example to decide when to raise the light or cut the tray.

## Check for understanding

- The mask of a tray on green felt is nearly all white. What went wrong, and would raising the threshold fix it? *The background is as green as the leaves. A threshold cannot separate two things with the same score. Change the background.*
- Two teams get 48% and 55% for the same tray. List three possible reasons. *Different crop, different threshold, different light or camera angle.*

## Adapt it

- **Make it simpler:** Skip the code. Lay a clear 10 x 10 grid over a printed photo and count points on leaf.
- **Go further:** Write a loop that runs every photo in a folder, or replace ExG with a hue range and compare errors on the same card. ImageJ, a free program, can also measure areas in photos.[^imagej]
- **No kit? No time?** Photograph a lawn, a potted plant or a bowl of salad on brown paper.

## Safety

- Keep phones, laptops and chargers away from wet trays. Move the tray to the camera, not the computer to the sink.
- Make sure the camera stand cannot tip.
- Use untreated seed, and wash hands after handling the trays. Radish is related to mustard, so check for allergies.
- Crop out faces and names before uploading photos to any online notebook.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [PlantCV Tutorial: VIS Image Workflow](https://plantcv.readthedocs.io/en/v3.7/vis_tutorial/) (Donald Danforth Plant Science Center)
- [Determination of Ground Cover by Image Analysis](https://plantscience.psu.edu/research/labs/roots/methods/methods-info/determination-of-ground-cover/method-development-i) (Penn State College of Agricultural Sciences)
- [ImageJ Analyze Menu](https://imagej.net/ij/docs/menus/analyze.html) (ImageJ)

## Sources

[^psu-cover]: Penn State College of Agricultural Sciences. “Determination of Ground Cover by Image Analysis.” <https://plantscience.psu.edu/research/labs/roots/methods/methods-info/determination-of-ground-cover/method-development-i>
[^plantcv]: Donald Danforth Plant Science Center. “PlantCV Tutorial: VIS Image Workflow.” <https://plantcv.readthedocs.io/en/v3.7/vis_tutorial/>
[^imagej]: ImageJ. “ImageJ Analyze Menu.” <https://imagej.net/ij/docs/menus/analyze.html>
