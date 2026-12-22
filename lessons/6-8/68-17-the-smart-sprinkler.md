---
id: 68-17
title: The Smart Sprinkler
grade_band: 6-8
grades: "6–8"
topic: engineering
phase: grow
minutes: 90
grow_days: 7
summary: Students build and code a micro:bit system that senses dry coir and runs a small pump, then test it against watering by hand.
question: Can a sensor and a few lines of code keep a tray evenly damp?
seeds: [radish]
standards: [MS-ETS1-2, MS-ETS1-4, MS-PS4-3]
image: ../images/68-17.svg
image_alt: "A block diagram of a feedback loop. A moisture sensor in a tray of radish sends a reading to pin 0 of a micro:bit. Pin 1 sends an on or off signal to a driver board. The board switches a pump that has its own battery pack. The pump moves water from a low tank to the tray, and the loop repeats."
learn_more: [microbit-water, microbit-make, core-moist]
---

# The Smart Sprinkler

![A feedback loop: moisture sensor in the tray, micro:bit, driver board, pump with its own batteries, and back to the tray. The micro:bit only sends a signal. It never powers the pump.](../images/68-17.svg)

A machine does not forget, but it does exactly what you tell it, even when that is wrong. Build one that waters at the right time and stops safely.

## Learning goals

- Calibrate a sensor and turn raw readings into a percent.
- Write and test code that makes a decision using a threshold.
- Compare two watering systems with the same criteria and data.

## Words to know

- **feedback loop**: a system that senses a result and uses it to decide what to do next
- **threshold**: the value at which the program changes what it does
- **calibrate**: match sensor readings to known conditions
- **analog**: able to have any value in a range, like the voltage from a sensor
- **digital**: made of separate steps or states, such as on and off

## Materials

Per group of four:

- 1 micro:bit with USB cable and battery box
- 1 analog soil moisture sensor rated for 3 V, resistive or capacitive
- 1 relay or pump driver board that accepts a 3 V signal
- 1 small submersible pump (3 to 6 V) with 50 cm of tubing, and **its own** battery pack
- Alligator or jumper wires, tape, ruler, 100 mL measuring cylinder
- Water tank with a lid, such as a food tub, and a waterproof tray
- 2 half trays of radish, sown 2 days before on 3 cm of coir

## Before class

- Sow the radish 2 days ahead, plus a spare tray. The test runs for 5 days after the build.
- Build one full system yourself. The micro:bit project pages show similar builds.[^microbit-water] Boards differ, so read the labels on yours. Check that the pump stops when pin 1 is off. A few relay boards work the other way round.
- Dry 200 mL of coir in a bowl for calibration.

## Steps

**Part 1: calibrate (25 minutes)**

1. Connect the sensor: power to 3V, ground to GND, signal to pin 0.
2. Push the sensor into dry coir. Keep its electronics above the coir. Record five readings from pin 0.
3. Soak the coir, let it drain for two minutes, and record five more.
4. Find both means. These are your DRY and WET numbers. A capacitive sensor often reads *lower* when wet. Many resistive sensors read *higher*. The code works for both.

**Part 2: code (30 minutes)**

5. Read the plan aloud together:

   ```text
   turn the pump off
   repeat forever:
       measure moisture as a percent
       if it is damp enough: show a happy face, reset the pulse count
       else if we have pumped fewer than 5 times: pump for 1 second
       else: stop and show a sad face
       wait for the water to spread
   ```

6. Type this into the micro:bit Python editor, or build the same logic with MakeCode blocks. Put in your own DRY and WET.

   ```python
   from microbit import *

   DRY = 820         # your dry reading
   WET = 430         # your wet reading
   START = 40        # pump below this percent
   PULSE = 1000      # pump time, in ms
   SOAK = 30000      # wait for water to spread, in ms
   MAX_PULSES = 5    # then stop and call for help

   def moisture():
       total = 0
       for i in range(10):
           total += pin0.read_analog()
           sleep(20)
       percent = (total / 10 - DRY) * 100 / (WET - DRY)
       return max(0, min(100, round(percent)))

   pin1.write_digital(0)     # pump off at the start
   pulses = 0
   while True:
       m = moisture()
       print(m)
       if m >= START:
           pulses = 0
           display.show(Image.HAPPY)
       elif pulses < MAX_PULSES:
           display.show(Image.ARROW_S)
           pin1.write_digital(1)
           sleep(PULSE)
           pin1.write_digital(0)
           pulses = pulses + 1
       else:
           display.show(Image.SAD)
       sleep(SOAK)
   ```

7. Test it before adding water. Hold the clean, dry sensor in the air. Within 30 seconds, pin 1 should switch the board on for one second.

**Part 3: connect the pump (35 minutes)**

8. Wire pin 1 to the board's signal input and GND to its ground. Wire the pump and its battery pack to the board's switched side. **Never power a pump from a micro:bit pin.** Pins supply only a tiny current.
9. Set the tank *below* the tray. If the tank is higher, water can keep siphoning after the pump stops.
10. Pump one pulse into the cylinder. Record the mL. Check that five pulses will not flood your tray. If they might, shorten PULSE.
11. Lay the tube across the tray and tape it down. Keep the micro:bit and batteries on a separate, dry, higher surface.

**Days 1 to 5: compare (10 minutes a day)**

12. Run the system on one tray while an adult is in the room. Water the other tray by hand, once a day, when it looks dry. Unplug at the end of the day.
13. Each morning and afternoon, record moisture in both trays with the same sensor.

## What is happening

The loop has four jobs: sense, decide, act, wait. The wait matters. Water needs time to spread through the coir. Without a pause, the pump would flood the tray before the sensor noticed.

![A line chart of example moisture readings. The line falls slowly to a 40 percent threshold, jumps up when the pump pulses, and falls again, making a saw-tooth shape.](../images/68-17-b.svg)

The sensor sends an analog voltage. The micro:bit turns it into a whole number from 0 to 1023. That is a **digitized** reading. The signal to the pump board is digital too: on or off. A little electrical noise barely matters, because a slightly wobbly "off" is still read as off.

The five-pulse limit is a safety feature. If the tank is empty or the tube slips out, the code stops and calls for help. Good engineers plan for failure.

A sensor measures one spot. The far corner may be drier. Resistive probes also corrode as current passes through wet metal,[^microbit-make] and a corroded probe can read differently. That is why calibration is part of the build, not an extra.[^core-moist]

## Record and discuss

| Test | Reading 1 | 2 | 3 | 4 | 5 | Mean |
| --- | --- | --- | --- | --- | --- | --- |
| Dry coir | | | | | | |
| Drained wet coir | | | | | | |

| Day | Sprinkler, a.m. (%) | Sprinkler, p.m. (%) | By hand, a.m. (%) | By hand, p.m. (%) |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |

- DRY is 820 and WET is 430. The sensor reads 625. What percent is that? *(625 − 820) ÷ (430 − 820) = −195 ÷ −390 = 0.5, so 50%.*
- One pulse gives 12 mL. How much can it add before it stops? *5 x 12 = 60 mL.*
- Which tray stayed in the 40 to 80% range more often? *Count readings in range and divide by the total for each tray.*
- What does "better" mean here? *Teams name criteria: time in range, water used, cost, effort, safety. A hand-watered tray can win.*

## Check for understanding

- "What will happen if you raise START from 40 to 70?" *The pump runs more often and the coir stays wetter, which raises the risk of mold.*
- "The capacitive sensor's wire falls off and pin 0 reads 0. What does the code do?" *It calculates 100% and shows a happy face while the plants dry out.*

## Adapt it

- **Make it simpler:** Build only the alert, with no pump. A sad face tells a person to water.
- **Go further:** Add a check that shows a warning if the raw reading is outside a sensible range.
- **No kit? No time?** Act it out. One student is the sensor, one the code, one the pump. Follow the pseudocode exactly with cards from 20% to 90%.

## Safety

- Use battery packs only. No mains power near the water. Keep the micro:bit, board and batteries dry and above the tank. Switch off before changing wires.
- Do not let battery leads touch. A shorted pack gets hot.
- Do not run it overnight or unattended. Clean up spills at once.
- Do not eat these plants. The tubing and pump are not food safe. Check for mustard and radish allergies, and wash hands with soap for 20 seconds.[^cdc-hands]

## Learn more

<!-- Generated from data/sources.json by tools/finalize.mjs. Edit the keys, not this section. -->

- [Plant Watering project](https://makecode.microbit.org/projects/plant-watering/code) (Microsoft MakeCode for micro:bit)
- [Soil Moisture project](https://makecode.microbit.org/projects/soil-moisture/code) (Microsoft MakeCode for micro:bit)
- [Micro:bit Soil Moisture Sensor](https://core-electronics.com.au/guides/microbit-soil-moisture-sensor/) (Core Electronics)

## Sources

[^microbit-water]: Microsoft MakeCode for micro:bit. “Plant Watering project.” <https://makecode.microbit.org/projects/plant-watering/code>
[^microbit-make]: Microsoft MakeCode for micro:bit. “Soil Moisture project.” <https://makecode.microbit.org/projects/soil-moisture/code>
[^core-moist]: Core Electronics. “Micro:bit Soil Moisture Sensor.” <https://core-electronics.com.au/guides/microbit-soil-moisture-sensor/>
[^cdc-hands]: CDC. “About Handwashing.” <https://www.cdc.gov/clean-hands/about/index.html>
