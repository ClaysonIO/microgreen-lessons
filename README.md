# Microgreen Lessons

One hundred STEM lessons built around growing microgreens from a simple kit, from Pre-K to high school.

- **Read them on the website:** https://claysonio.github.io/microgreen-lessons/
- **Read them here:** [lessons by grade and topic](lessons/README.md)
- **New to microgreens?** [Start here: grow your first tray](lessons/start-here.md)
- **Play:** [ten mini games and three story adventures](https://claysonio.github.io/microgreen-lessons/play/) that go with the lessons

| Grades | Lessons | Style |
| --- | ---: | --- |
| Pre-K | 14 | Look, touch, talk, count |
| K-2 | 22 | Side-by-side tests, drawings, first graphs |
| 3-5 | 24 | Fair tests, measurement, design challenges |
| 6-8 | 22 | Cells, systems, sensors, student-planned variables |
| 9-12 | 18 | Quantitative labs, statistics, code, trade-offs |

Each lesson has goals, materials, steps, an explanation, a recording table, questions with sample answers, adaptations, safety notes, further reading and numbered sources.

## Grades 4 and 5 • How tall, how fast?

Combine [Growth Curves](lessons/3-5/35-13-growth-curves.md) and [The Typical Sprout](lessons/3-5/35-14-the-typical-sprout.md). Gather supplies from both lists. Print the [student worksheet](https://claysonio.github.io/microgreen-lessons/assets/35-13-worksheet.html) for each student.

- **Friday, day 0 (15 minutes).** Plant the cups and sketch predictions. Arrange weekend care.
- **Monday through Friday, days 3 to 7 (10 minutes daily).** Follow the same five marked sprouts per cup. Keep the class tray separate.
- **Monday, day 10 (10 minutes plus 40 for graphing).** Take the final readings and compare growth rates. Ask students to defend a claim with two rates and explain why elapsed time matters.

- On day 0, sow a separate class tray with enough for 20 sprouts per group of four plus spares. Keep the five marked sprouts in each cup for repeated measurements.
- On day 7, measure the cups first. Allow 40 extra minutes for the tray lesson and its line plot. On day 10, display both graphs. Ask, "Which graph tells us how much heights varied on Friday? Which tracks the same plants over time?"

## Before you teach

- These lessons have not been trialled in a classroom. Try an activity yourself first.
- Data shown in the pictures is made up as an example unless a caption says otherwise.
- Standards are listed by code with shortened wording. Check your state's version.
- Follow your school's rules on allergies and food. Radish, broccoli and cabbage are related to mustard.

## Games and stories

Ten lessons, two in each grade band, have a mini game that teaches one idea in under three minutes. Three story adventures let the reader make the choices: *Pip Wakes Up* (Pre-K to 2), *The Case of the Fuzzy Tray* (3 to 6) and *Ten Days to Market* (6 to 12). Open **Play** on the website, or follow the link at the top of a lesson that has one. They run in the browser and store nothing.

## Reviewing

Open **Review** on the website. Mark each lesson as ready or needing work, add notes, then download them as Markdown or a spreadsheet. Marks are stored in your browser only.

## Working on the site

You need Node 22.

```sh
npm ci
npm run images     # draw lessons/images/*.svg from art/scenes
npm run finalize   # write each lesson's links and sources, and the lesson index
npm run check      # validate the lessons
npm run build      # build the site into dist/
npm run serve      # http://localhost:4173/microgreen-lessons/
npm run play       # start every game and story in a browser (needs build and serve)
npm run links      # request every source link
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers the lesson format, the facts the lessons share, the picture rules, and how to add a game or story.

| Folder | What is in it |
| --- | --- |
| `lessons/` | The lessons and their images |
| `data/` | Lesson plan, sources, standards, and the list of games and stories |
| `art/` | Code that draws the images |
| `site/`, `tools/` | Site builder and checks. Games and stories are in `site/play/` |

## Deployment

`.github/workflows/pages.yml` builds every push and publishes the default branch to GitHub Pages. It needs one setting: **Settings > Pages > Source: GitHub Actions**. `.github/workflows/links.yml` checks the source links each month.
