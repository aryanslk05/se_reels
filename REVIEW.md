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

## Voice and pronunciation

- Reel 1 of Unit 1 is the only reel with generated voice so far, waiting for your approval. The other reels use the browser voice, with captions that work without sound.
- After approval, listen to `audio-review/pronunciation-check.mp3` (made by `python scripts/make_audio.py --pron-test`): SRS, UML, CIM, PIM, PSM, XP, TDD, COCOMO, IEEE, CMM, "1..*". Fix any mistakes in `scripts/pronunciations.json`.

## Indian examples

The examples (UPI, food delivery, college ERP, exam portal, IRCTC, hospital booking) only illustrate the ideas. They are not claims about how those real systems are built.
