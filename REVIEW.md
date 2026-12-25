# REVIEW: things a person should check

These items need a human check against the textbook, the teacher's notes or a real paper.
None of them blocks studying, but fix any wrong item in `src/content/unitN.ts` and run `npm run validate`.

## Sources

- **No `/sources` folder was given.** No unit notes, CIE question photos or past papers were available, so every piece of content is written from Sommerville, *Software Engineering*, 10th edition, as I understand it. Please compare each unit with your class notes.
- **"Asked in CIE" tags** come only from the question list in the project brief: CIE 1 / CIE 2, with no dates, because no paper scans were seen. If you add past papers to `/sources/papers`, the tags can get exact dates, and more questions can be tagged.

## Unit 1: points to verify

1. **Spiral model**: the 10th edition's process chapter covers waterfall, incremental, and integration and configuration. It does not cover Boehm's spiral model in the main text, so the app leaves it out. If your teacher teaches it, tell me and I will add it under "Software process models".
2. **CMMI level names**: the app uses the CMMI names *Initial, Managed, Defined, Quantitatively managed, Optimizing*. Old CMM notes say *Repeatable* for level 2. The app accepts both and explains the difference; check which one your teacher expects.
3. **Pair programming productivity**: the evidence is mixed, so the app avoids saying it is faster or slower and lists only the agreed benefits.
4. **Case studies** (insulin pump, Mentcare, wilderness weather station, iLearn): the details are kept at the level the book gives. Exact feature lists may differ slightly from your notes.
5. **Scrum terms**: the app uses the book's terms (product backlog, sprint, Scrum master, daily scrum, velocity) plus "product owner". The 10th edition's view of the Scrum master's role is gentler than some notes, so check this if your teacher's notes differ.
6. **Scaling agile**: the app names SAFe only as an example of a scaling framework; it is not described in detail.

## Unit 2: points to verify
- Microwave state diagram is simplified from Sommerville's figure (Cancel and door-open during Operation are left out).
- Enduring vs volatile requirements are not covered under requirements management.
- Mentcare context diagram systems are from memory of the book's figure.
- University class diagram uses a hollow (aggregation) diamond between University and Department.

## Unit 3: points to verify
- Weather station use-case diagram (OO design answer): drawn from memory of Sommerville's figure. Report weather and report status go to the weather information system; the other use cases go to the control system.
- Pipe and filter answer: the Unix pipe example (`cat file | sort | uniq`) and the college "results batch" example are our own additions, not from the book.
- College management system (CIE 2): answered with Sommerville's four-layer information-system architecture, filled in with college modules.

## Unit 4: points to verify
- Maintenance effort split: fault repair about 24%, environment adaptation about 19%, adding or changing features about 58%, as remembered from the 10th edition figure.
- Lehman's laws are left out (we believe the 10th edition dropped them from the main text).
- "Test-after development" is not Sommerville's term. The answer contrasts it with the TDD benefits he lists.
- Hospital management system (CIE 2): the paper gave no scenario details, so the test cases use typical facts (registration, booking, doctor-only records, allergy warning, billing).

## Unit 5: points to verify
- COCOMO II: the formulas are from memory (Effort = A × Size^B × M; early design A = 2.94; B from 1.1 to 1.24). The exact formula for B from the scale factors is not given.
- Cone of uncertainty is given as "about 4 times too high or too low" at the start of a project.
- Library management system (CIE 2): answered as risk identification, with six risks and their type, probability, effect and strategy.

## Voice and pronunciation

- Voice approved by the user (2026-12-25). Audio is generated in one batch: Unit 1 first, then units 2–5. Reels without audio yet use the browser voice; captions work without sound.
- Listen to `audio-review/pronunciation-check.mp3` (made by `python scripts/make_audio.py --pron-test`): SRS, UML, CIM, PIM, PSM, XP, TDD, COCOMO, IEEE, CMM, "1..*". Fix any mistakes in `scripts/pronunciations.json`.

## Indian examples

The examples (UPI, food delivery, college ERP, exam portal, IRCTC, hospital booking) only illustrate the ideas. They are not claims about how those real systems are built.
