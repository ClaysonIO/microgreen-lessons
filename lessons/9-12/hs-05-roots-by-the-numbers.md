---
id: hs-05
title: Roots by the Numbers
grade_band: 9-12
grades: "9–12"
topic: structure
phase: grow
minutes: 60
grow_days: 2
summary: Students turn radish roots sideways, film them for an hour or more, and measure how fast the tips swing back toward down.
question: How fast does a sideways root turn downward, and does its speed change as it gets closer to straight down?
seeds: [radish]
standards: [HS-LS1-3, HS-LS1-2, HSF-IF.B.6]
image: ../images/hs-05.svg
image_alt: "A clear case of radish roots growing straight down is turned 90 degrees so the roots point sideways. Four frames follow. The angle between the root tip and a horizontal line is 0 degrees at the turn, 27 degrees after 90 minutes, 57 degrees after 3 hours and 77 degrees after 6 hours."
learn_more: [os-senses, os-roots, imagej, psu-seedbio]
---

# Roots by the Numbers

![A case of roots growing down is turned 90 degrees. Four frames show the root tip bending from 0 to 27, 57 and 77 degrees below a horizontal line over six hours.](../images/hs-05.svg)

A root has no eyes and no muscles, yet if you tip it on its side it finds "down" again. You will turn that behavior into a graph, and the shape of the graph will show you a control system at work.

## Learning goals

- Collect angle data from time-lapse photos using a stated, repeatable rule.
- Calculate average rates of change over several intervals.
- Explain gravitropism as a negative feedback system with a sensor, a signal and a response.
- Estimate measurement error and separate it from differences between roots.

## Words to know

- **gravitropism**: growth that is directed by gravity
- **set point**: the condition a control system returns to; for these roots, pointing down
- **negative feedback**: a response that shrinks the very error that set it off
- **statocyte**: a cell in the root cap that senses gravity with heavy, starch-filled bodies
- **lag time**: the delay between a stimulus and a visible response

## Materials

For each group of three or four:

- 2 clear CD cases or square petri dishes: one to turn, one as an upright control
- Black construction paper and white paper towel cut to fit, tape, permanent marker, ruler
- 12 radish seeds, soaked for one hour, and forceps
- A phone or tablet with a time-lapse app, and a stand or a stack of books
- A computer with ImageJ (free), or a printed set of frames and a protractor

## Before class

- **Two days ahead:** students or the teacher build the cases. Lay black paper, then damp paper towel, in each case. Set six seeds in a row a third of the way down. Close, tape the sides and stand the case upright in 1 cm of water so the towel stays wet.
- Keep the cases at 20 to 24 °C. You need straight roots 1 to 2 cm long. If they are growing fast, move the cases somewhere cooler for the last night.
- Make two spare cases. Roots that curl or press into the towel cannot be measured.
- Install ImageJ and test the angle tool on one photo.
- If you want the root cap comparison, prepare those roots yourself (see *Go further*).

## Steps

**Set up (15 minutes)**

1. Choose three to five straight roots. Number them on the lid.
2. With the case still upright, draw a vertical line on the lid beside the roots.
3. Fix the phone so the lens faces the case squarely and the frame edges line up with it. From now on nobody touches the phone.
4. Turn the case a quarter turn, so the roots lie flat. The line you drew is now horizontal and is your zero line. Leave the control case upright in the same picture if you can.
5. Start the time-lapse at one frame every 5 minutes. Keep the light even from both sides, because roots can also respond to light.

**While you wait (30 minutes)**

6. Practice on a sample frame. In ImageJ, choose the angle tool. It takes three clicks: a point straight ahead of the root and level with your vertex, then the vertex about 2 mm behind the root tip, then the tip itself. ImageJ reports the angle.[^imagej]
7. Measure the same tip three times, starting over each time. The spread of those three numbers is your **measurement error**. If it is more than about 5°, zoom in and agree on a better rule.
8. Predict: will the tip turn at a steady speed, speed up, or slow down? Sketch the curve you expect.

**Measure (15 minutes, plus the next day)**

9. Take readings at 0 and 30 minutes in class. Read 60 minutes and later from the time-lapse next class. Let the camera run on for at least 6 hours, or take single photos through the day.
10. Next class, measure the later frames. Then plot tip angle against time for each root in a pale color and the group mean in a dark one.
11. Calculate the average rate of turning for each interval: change in angle divided by change in time, in degrees per hour.

## What is happening

Cells in the root cap contain starch-filled amyloplasts, which are denser than the fluid around them and settle to the lowest side. This tells the plant which way is down, and roots grow toward it.[^os-senses] After you turn the case, the amyloplasts settle onto what used to be a side wall.

The bend itself happens farther back. Root tips have zones of cell division, elongation and maturation.[^os-roots] The signal from the cap shifts the flow of the hormone auxin so that more reaches the lower side of the elongation zone. In roots, that much auxin **slows** elongation. Cells on the upper side keep stretching, so the root curves down. In shoots, extra auxin speeds elongation, which helps to explain why the same hormone bends shoots up.

Now look at the control system. The *error* is the angle between the tip and straight down. As the tip turns, the error shrinks, the stimulus weakens and turning slows. That is negative feedback. It also explains the shape of the curve: a lag, a fast middle, and a long slow approach to the set point. Many roots stop a little short of 90° or wobble past it.

![Line graph of tip angle against minutes. The whole root rises from 0 to 77 degrees in 360 minutes, steepest between 60 and 90 minutes at 26 degrees per hour. The root with its tip removed stays below 10 degrees.](../images/hs-05-b.svg)

## Record and discuss

Example data, invented, for one group's mean:

| Minutes after the turn | 0 | 30 | 60 | 90 | 120 | 180 | 240 | 360 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tip angle (°) | 0 | 4 | 14 | 27 | 39 | 57 | 68 | 77 |
| Rate since last reading (°/h) | – | 8 | 20 | 26 | 24 | 18 | 11 | 4.5 |

- When was turning fastest? What was the angle then? *In the example, between 60 and 90 minutes, at about 14 to 27°. Your timing will differ with temperature and root length.*
- Why is one "average speed" for the whole run misleading? *77° in 6 h is 13° per hour, which hides the lag, the fast middle and the slow finish.*
- Your roots gave final angles of 60, 78 and 84°. Is that measurement error? *Compare it with step 7. If repeat readings agree within a few degrees, the spread is real variation among roots.*
- What does the upright control case rule out? *That roots were curving anyway, for example toward water or because they were pressed against the lid.*
- All of a group's roots shared one case. Why does that matter? *They shared light, wetness and tilt, so pooling several groups' cases is stronger evidence than many roots in one.*

## Check for understanding

- Give two readings, 39° at 120 minutes and 57° at 180 minutes. Ask for the rate, with units and in words. *18° in one hour: the tip turned downward at an average of 18° per hour.*
- Compare this system with a room thermostat. *Sensor: root cap or thermometer. Set point: straight down or chosen temperature. Response: uneven growth or heating. Both responses fade as the error shrinks.*

## Adapt it

- **Make it simpler:** Print four frames and use a protractor. Compare just the first and last readings.
- **Go further:** Plot turning rate against the angle that is still left to turn. Or test the sensor: the teacher trims about 0.5 mm from the tips of some roots with a clean blade under a magnifier. Sham-treat others by touching them with the blade. Measure length as well as angle. The test only works if trimmed roots **keep growing** without bending, as the brown line in the graph suggests.
- **No kit? No time?** Use the example table and graph the rates.

## Safety

- Only the teacher uses the blade. Cut on a hard board, away from fingers, and store it in a sharps container.
- CD cases crack into sharp pieces. Throw out any that are chipped.
- Check for mustard and brassica allergies. Do not eat the sprouts, and wash hands after handling them.[^cdc-hands]
- Keep phones, chargers and cords clear of the water dish.

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [30.6 Plant Sensory Systems and Responses](https://openstax.org/books/biology-2e/pages/30-6-plant-sensory-systems-and-responses) (OpenStax, Biology 2e)
- [30.3 Roots](https://openstax.org/books/biology-2e/pages/30-3-roots) (OpenStax, Biology 2e)
- [ImageJ Analyze Menu](https://imagej.net/ij/docs/menus/analyze.html) (ImageJ)
- [Seed and Seedling Biology](https://extension.psu.edu/seed-and-seedling-biology) (Penn State Extension)

## Sources

[^imagej]: ImageJ. “ImageJ Analyze Menu.” <https://imagej.net/ij/docs/menus/analyze.html>
[^os-senses]: OpenStax, Biology 2e. “30.6 Plant Sensory Systems and Responses.” <https://openstax.org/books/biology-2e/pages/30-6-plant-sensory-systems-and-responses>
[^os-roots]: OpenStax, Biology 2e. “30.3 Roots.” <https://openstax.org/books/biology-2e/pages/30-3-roots>
[^cdc-hands]: CDC. “About Handwashing.” <https://www.cdc.gov/clean-hands/about/index.html>
