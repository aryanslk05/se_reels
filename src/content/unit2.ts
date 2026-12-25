/* UNIT 2 — Requirements and system modeling (Sommerville 10th ed., chapters 4–5).
   All text is written in our own simple words. */
import type { Diagram, Unit } from './types.ts';
import { actor, arr, box, frame, life, oval, txt } from './dsl.ts';

/* ---------- shared diagrams ---------- */
const nfrTypes: Diagram = {
  title: 'Types of non-functional requirements',
  w: 340,
  h: 186,
  items: [
    box(1, 100, 6, 140, 36, 'Non-functional\nrequirements', 'accent'),
    box(2, 4, 74, 108, 30, 'Product'),
    arr(2, [170, 42], [58, 74], { head: 'none' }),
    txt(2, 58, 124, 'Usability', { size: 12 }),
    txt(2, 58, 140, 'Efficiency', { size: 12 }),
    txt(2, 58, 156, 'Dependability', { size: 12 }),
    txt(2, 58, 172, 'Security', { size: 12 }),
    box(3, 116, 74, 108, 30, 'Organizational'),
    arr(3, [170, 42], [170, 74], { head: 'none' }),
    txt(3, 170, 124, 'Environmental', { size: 12 }),
    txt(3, 170, 140, 'Operational', { size: 12 }),
    txt(3, 170, 156, 'Development', { size: 12 }),
    box(4, 228, 74, 108, 30, 'External'),
    arr(4, [170, 42], [282, 74], { head: 'none' }),
    txt(4, 282, 124, 'Regulatory', { size: 12 }),
    txt(4, 282, 140, 'Ethical', { size: 12 }),
    txt(4, 282, 156, 'Legislative', { size: 12 }),
  ],
  steps: [
    'Draw the root box "Non-functional requirements" at the top.',
    'Branch 1: Product requirements. List usability, efficiency (performance, space), dependability, security.',
    'Branch 2: Organizational requirements. List environmental, operational, development.',
    'Branch 3: External requirements. List regulatory, ethical, legislative (accounting, safety/security).',
  ],
};

const reqDocUsers: Diagram = {
  title: 'Users of a requirements document',
  w: 340,
  h: 256,
  items: [
    box(1, 120, 100, 100, 40, 'Requirements\ndocument', 'accent'),
    box(2, 5, 10, 120, 36, 'System\ncustomers'),
    arr(2, [65, 46], [140, 100]),
    box(2, 215, 10, 120, 36, 'Managers'),
    arr(2, [275, 46], [200, 100]),
    box(3, 5, 170, 120, 36, 'System\nengineers'),
    arr(3, [65, 170], [140, 140]),
    box(3, 215, 170, 120, 36, 'System test\nengineers'),
    arr(3, [275, 170], [200, 140]),
    box(4, 110, 214, 120, 36, 'Maintenance\nengineers', 'soft'),
    arr(4, [170, 214], [170, 140]),
  ],
  steps: [
    'Draw "Requirements document" in the centre.',
    'Top: system customers (write and check the requirements, ask for changes) and managers (plan the bid and the project).',
    'Bottom: system engineers (learn what to build) and test engineers (write validation tests).',
    'Last: maintenance engineers (understand the system and how its parts relate).',
  ],
};

const structuredSpec: Diagram = {
  title: 'Structured specification (exam portal)',
  w: 340,
  h: 256,
  items: [
    frame(1, 8, 6, 324, 246, 'Structured specification form'),
    txt(2, 20, 34, 'Function: Submit exam answers', { anchor: 'start', size: 12 }),
    txt(2, 20, 52, 'Description: saves answers and ends the test', { anchor: 'start', size: 12 }),
    txt(3, 20, 76, 'Inputs: answers, student ID', { anchor: 'start', size: 12 }),
    txt(3, 20, 94, 'Source: student, from the browser', { anchor: 'start', size: 12 }),
    txt(3, 20, 112, 'Outputs: submission receipt', { anchor: 'start', size: 12 }),
    txt(3, 20, 130, 'Destination: student and exam database', { anchor: 'start', size: 12 }),
    txt(4, 20, 154, 'Action: store answers, then stop the timer', { anchor: 'start', size: 12 }),
    txt(4, 20, 172, 'Requires: logged-in student, exam is open', { anchor: 'start', size: 12 }),
    txt(5, 20, 196, 'Pre-condition: timer has not expired', { anchor: 'start', size: 12 }),
    txt(5, 20, 214, 'Post-condition: answers saved and locked', { anchor: 'start', size: 12 }),
    txt(5, 20, 232, 'Side effects: none', { anchor: 'start', size: 12 }),
  ],
  steps: [
    'Draw a box for the form and title it.',
    'Write the function name and a one-line description.',
    'Write inputs and their source, outputs and their destination.',
    'Write the action (what happens) and what it requires.',
    'Finish with pre-condition, post-condition and side effects.',
  ],
};

const reSpiral: Diagram = {
  title: 'Requirements engineering: a spiral of three activities',
  w: 340,
  h: 214,
  items: [
    box(1, 100, 10, 140, 40, 'Elicitation\nand analysis', 'accent'),
    arr(2, [240, 30], [260, 130], { via: [[260, 30]] }),
    box(2, 190, 130, 140, 40, 'Requirements\nspecification'),
    arr(3, [190, 150], [150, 150]),
    box(3, 10, 130, 140, 40, 'Requirements\nvalidation'),
    arr(4, [80, 130], [100, 30], { via: [[80, 30]] }),
    txt(4, 170, 100, 'each loop adds detail', { size: 12 }),
    txt(4, 170, 200, 'Spiral: business → user → system requirements', { size: 12 }),
  ],
  steps: [
    'Box 1: Requirements elicitation and analysis (find the requirements).',
    'Arrow to Requirements specification (write them down in a standard form).',
    'Arrow to Requirements validation (check they are what the customer wants).',
    'Arrow back to elicitation. Each loop goes deeper: business, then user, then system requirements.',
  ],
};

const elicitCycle: Diagram = {
  title: 'Requirements elicitation and analysis process',
  w: 340,
  h: 190,
  items: [
    box(1, 15, 20, 140, 46, 'Discovery and\nunderstanding', 'accent'),
    arr(2, [155, 43], [185, 43]),
    box(2, 185, 20, 140, 46, 'Classification\nand organization'),
    arr(3, [255, 66], [255, 130]),
    box(3, 185, 130, 140, 46, 'Prioritization\nand negotiation'),
    arr(4, [185, 153], [155, 153]),
    box(4, 15, 130, 140, 46, 'Documentation', 'soft'),
    arr(5, [85, 130], [85, 66]),
    txt(5, 170, 98, 'repeat (iterative)', { size: 12 }),
  ],
  steps: [
    'Box 1: Requirements discovery and understanding (talk to stakeholders).',
    'Arrow to Classification and organization (group related requirements).',
    'Arrow down to Prioritization and negotiation (find and settle conflicts).',
    'Arrow left to Documentation (write them down).',
    'Arrow back up to close the loop: the process repeats.',
  ],
};

const validationDiag: Diagram = {
  title: 'Requirements validation: checks and techniques',
  w: 340,
  h: 220,
  items: [
    txt(1, 85, 12, 'Checks', { bold: true }),
    box(1, 10, 24, 150, 28, 'Validity'),
    box(1, 10, 58, 150, 28, 'Consistency'),
    box(1, 10, 92, 150, 28, 'Completeness'),
    box(1, 10, 126, 150, 28, 'Realism'),
    box(1, 10, 160, 150, 28, 'Verifiability'),
    txt(2, 255, 12, 'Techniques', { bold: true }),
    box(2, 180, 24, 150, 36, 'Requirements\nreviews', 'accent'),
    box(2, 180, 70, 150, 28, 'Prototyping', 'accent'),
    box(2, 180, 108, 150, 36, 'Test-case\ngeneration', 'accent'),
    txt(3, 170, 208, 'Fix requirement errors early: they cost most later', { size: 11 }),
  ],
  steps: [
    'Left column "Checks": validity, consistency, completeness, realism, verifiability.',
    'Right column "Techniques": requirements reviews, prototyping, test-case generation.',
    'Write the reason at the bottom: requirement errors are very costly to fix later.',
  ],
};

const changeMgmt: Diagram = {
  title: 'Requirements change management',
  w: 340,
  h: 256,
  items: [
    box(1, 60, 6, 220, 30, 'Identified problem', 'soft'),
    arr(2, [170, 36], [170, 52]),
    box(2, 60, 52, 220, 40, 'Problem analysis and\nchange specification', 'accent'),
    arr(3, [170, 92], [170, 108]),
    box(3, 60, 108, 220, 40, 'Change analysis\nand costing'),
    arr(4, [170, 148], [170, 164]),
    box(4, 60, 164, 220, 40, 'Change\nimplementation'),
    arr(5, [170, 204], [170, 220]),
    box(5, 60, 220, 220, 30, 'Revised requirements', 'soft'),
  ],
  steps: [
    'Start with the identified problem (a change request).',
    'Problem analysis and change specification: is the request valid? Describe the change.',
    'Change analysis and costing: what is affected, how much will it cost? Accept or reject.',
    'Change implementation: change the document (and the system).',
    'Output: revised requirements.',
  ],
};

const mentcareContext: Diagram = {
  title: 'Context model of the Mentcare system',
  w: 340,
  h: 240,
  items: [
    box(1, 125, 60, 90, 130, 'Mentcare\nsystem', 'accent'),
    box(2, 3, 20, 105, 40, 'Patient record\nsystem'),
    box(2, 3, 105, 105, 40, 'Admissions\nsystem'),
    box(2, 3, 190, 105, 40, 'HC statistics\nsystem'),
    arr(2, [108, 40], [125, 80], { head: 'none' }),
    arr(2, [108, 125], [125, 125], { head: 'none' }),
    arr(2, [108, 210], [125, 170], { head: 'none' }),
    box(3, 232, 20, 105, 40, 'Management\nreporting system'),
    box(3, 232, 105, 105, 40, 'Prescription\nsystem'),
    box(3, 232, 190, 105, 40, 'Appointments\nsystem'),
    arr(3, [232, 40], [215, 80], { head: 'none' }),
    arr(3, [232, 125], [215, 125], { head: 'none' }),
    arr(3, [232, 210], [215, 170], { head: 'none' }),
  ],
  steps: [
    'Draw the system being built, Mentcare, as a tall box in the middle.',
    'Left: patient record system, admissions system, HC (health care) statistics system. Join each with a line.',
    'Right: management reporting system, prescription system, appointments system. Join each with a line.',
  ],
};

const bankingUC: Diagram = {
  title: 'Use case diagram: online banking system',
  w: 340,
  h: 260,
  items: [
    frame(1, 56, 4, 240, 252, 'Online banking system'),
    actor(1, 27, 70, 'Customer'),
    oval(2, 62, 26, 86, 36, 'Login'),
    oval(2, 62, 72, 86, 36, 'View\nbalance'),
    oval(2, 62, 118, 86, 36, 'Transfer\nfunds'),
    oval(2, 62, 164, 86, 36, 'Pay\nbills'),
    arr(2, [38, 92], [62, 44], { head: 'none' }),
    arr(2, [38, 92], [62, 90], { head: 'none' }),
    arr(2, [38, 92], [62, 136], { head: 'none' }),
    arr(2, [38, 92], [62, 182], { head: 'none' }),
    oval(3, 220, 141, 70, 36, 'Verify\nOTP'),
    arr(3, [148, 136], [220, 155], { dash: true, label: '<<include>>' }),
    arr(3, [148, 182], [220, 163], { dash: true, label: '<<include>>' }),
    oval(4, 214, 60, 78, 36, 'Download\nstatement'),
    arr(4, [214, 78], [148, 88], { dash: true, label: '<<extend>>' }),
    actor(5, 318, 190, 'Admin'),
    oval(5, 200, 206, 90, 36, 'Manage\naccounts'),
    arr(5, [307, 211], [290, 224], { head: 'none' }),
  ],
  steps: [
    'Draw the system boundary box "Online banking system" and the Customer actor on the left.',
    'Draw the customer use cases (Login, View balance, Transfer funds, Pay bills) and join each to the actor with a plain line.',
    'Draw "Verify OTP". Dashed arrows from Transfer funds and Pay bills to it, labelled <<include>>: it always runs.',
    'Draw "Download statement". Dashed arrow from it to View balance, labelled <<extend>>: it is optional.',
    'Draw the bank Admin actor on the right with the use case "Manage accounts".',
  ],
};

const examUC: Diagram = {
  title: 'Use case diagram: online examination system',
  w: 340,
  h: 260,
  items: [
    frame(1, 60, 4, 278, 252, 'Online examination system'),
    actor(1, 28, 44, 'Student'),
    oval(2, 74, 30, 90, 30, 'Take exam'),
    oval(2, 74, 76, 90, 30, 'View result'),
    arr(2, [40, 65], [74, 45], { head: 'none' }),
    arr(2, [40, 65], [74, 91], { head: 'none' }),
    actor(3, 28, 166, 'Examiner'),
    oval(3, 74, 144, 90, 36, 'Set\nquestions'),
    oval(3, 74, 200, 90, 36, 'Publish\nresult'),
    arr(3, [40, 187], [74, 162], { head: 'none' }),
    arr(3, [40, 187], [74, 218], { head: 'none' }),
    oval(4, 236, 112, 96, 30, 'Login'),
    arr(4, [151, 56], [238, 121], { dash: true, label: '<<include>>' }),
    arr(4, [164, 162], [240, 133], { dash: true, label: '<<include>>' }),
    oval(5, 236, 27, 96, 36, 'Auto-submit\non timeout'),
    arr(5, [236, 45], [164, 45], { dash: true, label: '<<extend>>' }),
  ],
  steps: [
    'Draw the system boundary "Online examination system" and the Student actor on the left.',
    'Student use cases: Take exam, View result. Join them to Student with plain lines.',
    'Draw the Examiner actor below with Set questions and Publish result.',
    'Draw "Login" on the right. Dashed <<include>> arrows from Take exam and Set questions to Login.',
    'Draw "Auto-submit on timeout" with a dashed <<extend>> arrow pointing to Take exam.',
  ],
};

const atmSeq: Diagram = {
  title: 'Sequence diagram: ATM cash withdrawal',
  w: 340,
  h: 256,
  items: [
    actor(1, 30, 4, 'Customer'),
    box(1, 108, 22, 74, 28, 'ATM'),
    box(1, 222, 22, 96, 28, 'Bank server'),
    life(1, 30, 70, 252),
    life(1, 145, 50, 252),
    life(1, 270, 50, 252),
    arr(2, [30, 88], [145, 88], { label: 'insert card, PIN' }),
    arr(3, [145, 112], [270, 112], { label: 'verify(PIN)' }),
    arr(3, [270, 136], [145, 136], { dash: true, label: 'PIN valid' }),
    arr(4, [30, 160], [145, 160], { label: 'withdraw(amount)' }),
    arr(5, [145, 184], [270, 184], { label: 'debit(amount)' }),
    arr(5, [270, 208], [145, 208], { dash: true, label: 'debit OK' }),
    arr(6, [145, 232], [30, 232], { label: 'cash, card, receipt' }),
  ],
  steps: [
    'Top row: Customer actor, ATM object, Bank server object. Draw a dashed lifeline down from each.',
    'Customer → ATM: insert card, PIN.',
    'ATM → Bank server: verify(PIN). Dashed reply: PIN valid.',
    'Customer → ATM: withdraw(amount).',
    'ATM → Bank server: debit(amount). Dashed reply: debit OK.',
    'ATM → Customer: cash, card and receipt. Read the diagram top to bottom.',
  ],
};

const universityClass: Diagram = {
  title: 'Class diagram: university management system',
  w: 340,
  h: 256,
  items: [
    box(1, 4, 6, 100, 52, 'University\nname, address\naddDept()'),
    arr(1, [4, 25], [104, 25], { head: 'none' }),
    arr(1, [4, 40], [104, 40], { head: 'none' }),
    box(1, 34, 200, 104, 52, 'Department\ndeptName\naddCourse()'),
    arr(1, [34, 219], [138, 219], { head: 'none' }),
    arr(1, [34, 234], [138, 234], { head: 'none' }),
    arr(1, [34, 226], [12, 58], { head: 'diamond', via: [[12, 226]] }),
    txt(1, 18, 72, '1', { anchor: 'start', size: 11 }),
    txt(1, 16, 216, '1..*', { anchor: 'start', size: 11 }),
    box(2, 220, 200, 110, 52, 'Course\ncode, credits\naddStudent()'),
    arr(2, [220, 219], [330, 219], { head: 'none' }),
    arr(2, [220, 234], [330, 234], { head: 'none' }),
    arr(2, [138, 226], [220, 226], { head: 'none', label: 'offers' }),
    txt(2, 142, 240, '1', { anchor: 'start', size: 11 }),
    txt(2, 216, 240, '1..*', { anchor: 'end', size: 11 }),
    box(3, 34, 100, 104, 52, 'Professor\nempId, salary\nteach()'),
    arr(3, [34, 119], [138, 119], { head: 'none' }),
    arr(3, [34, 134], [138, 134], { head: 'none' }),
    arr(3, [86, 152], [86, 200], { head: 'none' }),
    txt(3, 92, 180, 'employs', { anchor: 'start', size: 11 }),
    txt(3, 80, 164, '1..*', { anchor: 'end', size: 11 }),
    txt(3, 80, 196, '1', { anchor: 'end', size: 11 }),
    arr(3, [138, 152], [220, 200], { head: 'none', label: 'teaches' }),
    txt(3, 142, 142, '1..*', { anchor: 'start', size: 11 }),
    txt(3, 222, 192, '1..*', { anchor: 'start', size: 11 }),
    box(4, 220, 100, 110, 52, 'Student\nusn, semester\nenroll()'),
    arr(4, [220, 119], [330, 119], { head: 'none' }),
    arr(4, [220, 134], [330, 134], { head: 'none' }),
    arr(4, [275, 152], [275, 200], { head: 'none' }),
    txt(4, 281, 180, 'enrolls in', { anchor: 'start', size: 11 }),
    txt(4, 269, 166, '*', { anchor: 'end', size: 11 }),
    txt(4, 269, 196, '1..*', { anchor: 'end', size: 11 }),
    box(5, 130, 6, 100, 52, 'Person\nname, phone\ngetDetails()'),
    arr(5, [130, 25], [230, 25], { head: 'none' }),
    arr(5, [130, 40], [230, 40], { head: 'none' }),
    arr(5, [86, 100], [180, 58], { head: 'triangle', via: [[86, 80], [180, 80]] }),
    arr(5, [275, 100], [180, 58], { head: 'triangle', via: [[275, 80], [180, 80]] }),
  ],
  steps: [
    'Draw University and Department as 3-part class boxes (name / attributes / operations). Join them with a hollow diamond at University (aggregation): 1 University has 1..* Departments.',
    'Draw Course. Line Department "offers" Course: 1 to 1..*.',
    'Draw Professor. Department "employs" 1..* Professors; Professor "teaches" Course (1..* on both ends).',
    'Draw Student. Student "enrolls in" 1..* Courses; a Course has * Students.',
    'Draw Person at the top. Hollow triangle arrows from Professor and Student to Person (generalisation: "is a").',
  ],
};

const microwaveState: Diagram = {
  title: 'State diagram: microwave oven (simplified)',
  w: 340,
  h: 236,
  items: [
    txt(1, 14, 36, '●', { size: 14 }),
    arr(1, [20, 36], [30, 36]),
    box(1, 30, 22, 70, 28, 'Waiting', 'accent'),
    box(2, 140, 22, 84, 28, 'Full power'),
    arr(2, [100, 36], [140, 36]),
    txt(2, 120, 14, 'full power', { size: 11 }),
    box(2, 140, 98, 84, 28, 'Half power'),
    arr(2, [90, 50], [140, 106]),
    txt(2, 120, 78, 'half power', { anchor: 'start', size: 11 }),
    box(3, 256, 22, 76, 28, 'Set time'),
    arr(3, [224, 36], [256, 36]),
    txt(3, 240, 14, 'timer', { size: 11 }),
    arr(3, [224, 106], [262, 50]),
    txt(3, 236, 74, 'timer', { anchor: 'end', size: 11 }),
    box(4, 256, 105, 76, 28, 'Disabled'),
    arr(4, [294, 50], [294, 105]),
    txt(4, 300, 74, 'door\nopen', { anchor: 'start', size: 11 }),
    box(4, 256, 190, 76, 28, 'Enabled'),
    arr(4, [276, 133], [276, 190]),
    txt(4, 270, 162, 'door\nclosed', { anchor: 'end', size: 11 }),
    arr(4, [306, 190], [306, 133]),
    txt(4, 311, 162, 'door\nopen', { anchor: 'start', size: 11 }),
    box(5, 30, 190, 70, 28, 'Operation', 'soft'),
    arr(5, [256, 204], [100, 204], { label: 'start' }),
    box(5, 30, 105, 70, 28, 'Done'),
    arr(5, [65, 190], [65, 133]),
    txt(5, 59, 162, 'timeout', { anchor: 'end', size: 11 }),
    arr(5, [65, 105], [65, 50]),
    txt(5, 59, 78, 'door\nopen', { anchor: 'end', size: 11 }),
  ],
  steps: [
    'Draw the start dot and the first state "Waiting" (rounded box).',
    'Events "full power" and "half power" move to the Full power and Half power states.',
    'Event "timer" from either power state moves to "Set time".',
    'Door open → Disabled. Door closed → Enabled. Opening the door again goes back to Disabled.',
    'Event "start" from Enabled → Operation. "Timeout" → Done. "Door open" from Done → back to Waiting.',
  ],
};

const mdaDiag: Diagram = {
  title: 'Model-driven architecture (MDA)',
  w: 340,
  h: 250,
  items: [
    box(1, 70, 6, 200, 40, 'Computation\nindependent model (CIM)', 'accent'),
    arr(2, [170, 46], [170, 72]),
    txt(2, 178, 60, 'translator', { anchor: 'start', size: 11 }),
    box(2, 70, 72, 200, 40, 'Platform independent\nmodel (PIM)'),
    arr(3, [170, 112], [170, 138]),
    txt(3, 178, 126, 'translator', { anchor: 'start', size: 11 }),
    box(3, 70, 138, 200, 40, 'Platform specific\nmodel (PSM)'),
    arr(4, [170, 178], [170, 204]),
    txt(4, 178, 192, 'translator', { anchor: 'start', size: 11 }),
    box(4, 70, 204, 200, 40, 'Executable code', 'soft'),
  ],
  steps: [
    'Top: CIM, the domain model of the business with no computer detail.',
    'Translate to PIM: how the system works, with no platform (no Java, no database) detail.',
    'Translate to PSM: the PIM adapted to one platform, e.g. Java + MySQL. There can be many PSMs.',
    'Translate (generate) the executable code.',
  ],
};

/* ---------- the unit ---------- */
const unit2: Unit = {
  n: 2,
  title: 'Requirements and system modeling',
  short: 'Requirements',
  topics: [
    /* ===== 1 ===== */
    {
      id: 'u2-fr-nfr',
      syllabus: 'Functional and non-functional requirements',
      title: 'Functional and non-functional requirements',
      idea: 'Functional = what the system does. Non-functional = how well it does it, and under what limits.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Functional = what it does. Non-functional = how well: product, organizational, external. Make them measurable.',
        lines: [
          { s: 'T', x: 'confused', t: 'My exam portal books my slot. Is that the only requirement?' },
          { s: 'C', x: 'explaining', t: 'That is functional: what it does. [1]Non-functional requirements say how well it must do it.' },
          { s: 'T', x: 'thinking', t: 'Like fast and safe?' },
          { s: 'C', x: 'explaining', t: 'Yes. Three types. [2]Product: usability, efficiency, dependability, security.' },
          { s: 'C', x: 'explaining', t: '[3]Organizational: from company policy, like which process to use.' },
          { s: 'C', x: 'explaining', t: '[4]External: laws and regulators. A UPI app must follow RBI rules.' },
          { s: 'T', x: 'shocked', t: 'So "the app should be fast" is fine?' },
          { s: 'C', x: 'happy', t: 'No! Make it measurable. Say "loads in two seconds".' },
        ],
      },
      points: [
        { k: 'Requirements', t: 'Descriptions of the services a system should give and the limits (constraints) on how it works.' },
        { k: 'User requirements', t: 'Plain-language statements, with simple diagrams, of what the system should do. Written for customers and users.' },
        { k: 'System requirements', t: 'Detailed, exact description of functions, services and constraints. Can be part of the contract.' },
        { k: 'Functional requirements', t: 'Services the system must give, how it reacts to inputs and behaves in situations. May also say what it must NOT do. Example: "A student can download the hall ticket."' },
        { k: 'Non-functional requirements', t: 'Constraints on the services: timing, standards, development process. They often apply to the whole system, not one feature. Example: "The result page loads in 2 seconds."' },
        { k: 'Product requirements', t: 'How the product must behave: usability, efficiency (performance, space), dependability, security.' },
        { k: 'Organizational requirements', t: 'From the policies of the customer and developer: environmental, operational, development (e.g. language or process to use).' },
        { k: 'External requirements', t: 'From outside the system and its development: regulatory, ethical, legislative (accounting, safety/security laws).' },
        { k: 'Measurable NFRs', t: 'Write them so they can be tested: speed (response time), size (MB), ease of use (training time), reliability (mean time to failure, availability), robustness, portability.' },
      ],
      diagram: nfrTypes,
      trick: 'Functional = Verbs ("the system shall issue a ticket"). Non-functional = Adjectives ("fast, secure, available"). NFR types: "POE" = Product, Organizational, External.',
      mistake: 'Writing vague NFRs like "the app should be user-friendly". Always give a measure, e.g. "a new user can book a ticket within 3 minutes after 10 minutes of training".',
      quiz: [
        {
          "q": "\"The IRCTC site must handle 1 lakh users during Tatkal booking.\" This is a…",
          "options": [
            "Functional requirement",
            "Non-functional (product) requirement",
            "Organizational requirement",
            "Domain requirement"
          ],
          "a": 1,
          "why": "It limits how well the system performs (efficiency), so it is a product non-functional requirement."
        },
        {
          "q": "\"The UPI app must follow RBI data-storage rules.\" Which type of NFR?",
          "options": [
            "Product",
            "Organizational",
            "External"
          ],
          "a": 2,
          "why": "It comes from a regulator outside the system and its developer: an external (regulatory) requirement."
        },
        {
          "q": "Which NFR is written in a testable way?",
          "options": [
            "The app should be user-friendly",
            "The app should be fast",
            "A new user can place an order within 3 minutes after 10 minutes of training",
            "The app should be reliable"
          ],
          "a": 2,
          "why": "It gives a measurable target, so it can be verified."
        }
      ],
      cards: [
        {
          "front": "Functional vs non-functional requirement?",
          "back": "Functional: what services the system gives and how it reacts to inputs. Non-functional: constraints on those services, like timing, reliability, standards, often for the whole system."
        },
        {
          "front": "Three types of non-functional requirements?",
          "back": "Product (usability, efficiency, dependability, security), organizational (environmental, operational, development), external (regulatory, ethical, legislative)."
        },
        {
          "front": "User vs system requirements?",
          "back": "User: plain-language statements for customers. System: detailed, exact descriptions of functions and constraints, may be part of the contract."
        }
      ],
      questions: [
        {
          id: 'u2-q-fr-nfr',
          q: 'Differentiate functional and non-functional requirements. Classify non-functional requirements with a neat diagram and give an example of each type.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'Functional requirements describe the services the system must provide and how it reacts to inputs. Non-functional requirements are constraints on those services, such as performance, security, standards and timing, and often apply to the whole system.',
            diagram: nfrTypes,
            table: {
              head: ['Point', 'Functional', 'Non-functional'],
              rows: [
                ['Says', 'What the system does', 'How well / under what limits'],
                ['Scope', 'One feature or service', 'Often the whole system'],
                ['Example (IRCTC)', 'User can book and cancel a ticket', 'Handles 1 lakh users at Tatkal time'],
                ['If missing', 'One feature is missing', 'Whole system may be unusable'],
              ],
            },
            points: [
              { k: 'Functional', t: 'Services, reactions to inputs, behaviour in situations; may say what not to do. Example: a student can view marks.' },
              { k: 'Non-functional', t: 'Constraints such as response time, reliability, security and standards. Often more critical: an unreliable system may be thrown away.' },
              { k: 'Product requirements', t: 'Behaviour of the product. Example: the exam portal must be available 99% of exam hours (dependability).' },
              { k: 'Organizational requirements', t: 'From company policies. Example: the college ERP must be built with the college\'s standard process and run on its own servers.' },
              { k: 'External requirements', t: 'From laws and outside bodies. Example: a UPI app must follow RBI rules (regulatory) and data-protection law (legislative).' },
              { k: 'Measurable', t: 'NFRs must be testable using metrics like response time, MB of storage, training time, MTTF.' },
              { k: 'Link between them', t: 'One NFR can create new functional requirements. Example: a security NFR leads to a login function.' },
            ],
            example: 'Food delivery app. Functional: "the user can track the rider on a map". Non-functional: "the map updates every 5 seconds" (product, efficiency) and "payment data is stored as per RBI rules" (external, regulatory).',
            conclusion: 'Functional requirements say what the system does; non-functional requirements (product, organizational, external) say how well it must do it, and they must be written in a measurable way.',
          },
          marking: [
            'Definitions of functional and non-functional requirements',
            'Clear difference (table)',
            'Diagram of NFR types: product, organizational, external',
            'Sub-types listed under each type',
            'An example for each type',
            'Point that NFRs must be measurable',
          ],
        },
      ],
    },

    /* ===== 2 ===== */
    {
      id: 'u2-srs',
      syllabus: 'Software requirements document',
      title: 'The software requirements document (SRS)',
      idea: 'The official statement of what the developers must build: user and system requirements in one document.',
      importance: 2,
      points: [
        { k: 'Definition', t: 'An official statement of what the system developers should implement. Also called the software requirements specification (SRS).' },
        { k: 'WHAT, not HOW', t: 'It says what the system should do, not how to build it. Design detail is kept out where possible.' },
        { k: 'Many readers', t: 'Customers, managers, system engineers, test engineers and maintenance engineers all use it, for different jobs.' },
        { k: 'Level of detail', t: 'Depends on the system and process. Critical systems and outsourced work need a detailed document; agile teams keep it short (user stories).' },
        { k: 'IEEE structure (1)', t: 'Preface, Introduction, Glossary, User requirements definition, System architecture.' },
        { k: 'IEEE structure (2)', t: 'System requirements specification, System models, System evolution, Appendices, Index.' },
        { k: 'System evolution chapter', t: 'Describes expected changes (hardware, user needs) so designers avoid choices that block them.' },
      ],
      diagram: reqDocUsers,
      trick: 'Readers of the SRS: "C-M-E-T-M" = Customers, Managers, Engineers (system), Testers, Maintainers.',
      mistake: 'Putting design and code details in the SRS. The SRS describes WHAT the system should do; design describes HOW.',
      quiz: [
        {
          "q": "The software requirements document should mainly describe…",
          "options": [
            "How the system will be coded",
            "What the system should do",
            "The project budget only"
          ],
          "a": 1,
          "why": "It is a statement of WHAT to implement; design says HOW."
        },
        {
          "q": "Which reader uses the SRS to write validation tests?",
          "options": [
            "Managers",
            "System test engineers",
            "System customers",
            "Maintenance engineers"
          ],
          "a": 1,
          "why": "Test engineers use the requirements to develop validation tests."
        },
        {
          "q": "A small in-house agile team builds a canteen app. Its requirements document will usually be…",
          "options": [
            "Very long and formal",
            "Short, often user stories",
            "Not needed by law"
          ],
          "a": 1,
          "why": "Detail depends on the process; agile teams keep requirements short."
        }
      ],
      cards: [
        {
          "front": "What is the SRS?",
          "back": "The official statement of what the system developers should implement, with user and system requirements."
        },
        {
          "front": "IEEE SRS chapters?",
          "back": "Preface, introduction, glossary, user requirements definition, system architecture, system requirements specification, system models, system evolution, appendices, index."
        },
        {
          "front": "Five users of the requirements document?",
          "back": "System customers, managers, system engineers, system test engineers, system maintenance engineers."
        }
      ],
      questions: [
        {
          id: 'u2-q-srs',
          q: 'What is a software requirements document? Explain its structure as suggested by the IEEE standard, and list its users.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'The software requirements document (SRS) is the official statement of what the system developers must implement. It contains the user requirements and a detailed specification of the system requirements.',
            table: {
              head: ['Chapter', 'What it contains'],
              rows: [
                ['Preface', 'Readers, version history'],
                ['Introduction', 'Why the system is needed, its functions, how it fits the business'],
                ['Glossary', 'Technical terms explained'],
                ['User requirements definition', 'Services and NFRs in plain language'],
                ['System architecture', 'High-level overview of system parts'],
                ['System requirements specification', 'Detailed functional and non-functional requirements'],
                ['System models', 'Context, use case, class, state models'],
                ['System evolution', 'Expected future changes'],
                ['Appendices and Index', 'Hardware, database details; index'],
              ],
            },
            points: [
              { k: 'Purpose', t: 'A shared agreement between customer and developers on what will be built.' },
              { k: 'Structure', t: 'The IEEE-based chapters above, from preface to index.' },
              { k: 'Users', t: 'Customers (check and change requirements), managers (plan bid and project), system engineers (understand what to build), test engineers (write validation tests), maintenance engineers (understand the system).' },
              { k: 'Detail varies', t: 'Detailed for critical or outsourced systems; short for agile in-house projects.' },
              { k: 'What, not how', t: 'It avoids design details as far as possible.' },
            ],
            example: 'For a hospital booking system, the SRS glossary defines "OPD slot", the user requirements say "a patient can book a slot", and the system requirements give the exact booking rules and the 3-second response limit.',
            conclusion: 'The SRS is the single reference for everyone in the project; the IEEE structure makes sure nothing important is left out.',
          },
          marking: ['Definition of SRS', 'IEEE chapters listed', 'Short meaning of each chapter', 'Users of the document', 'Example'],
        },
      ],
    },

    /* ===== 3 ===== */
    {
      id: 'u2-spec',
      syllabus: 'Requirements specification',
      title: 'Requirements specification',
      idea: 'Writing user and system requirements down clearly, using natural language, forms, tables or models.',
      importance: 2,
      points: [
        { k: 'Definition', t: 'The process of writing down user and system requirements in a requirements document.' },
        { k: 'User vs system requirements', t: 'User requirements: plain language, no jargon, for non-technical readers. System requirements: more detail, may use models.' },
        { k: 'Five notations', t: 'Natural language sentences, structured natural language, design description languages, graphical notations (UML), mathematical specifications.' },
        { k: 'Natural language guidelines', t: 'Use a standard format; "shall" for mandatory and "should" for desirable; highlight key parts; avoid jargon; give a rationale (reason) for each requirement.' },
        { k: 'Problems of natural language', t: 'It can be ambiguous, too flexible (same thing said in many ways), and hard to modularize.' },
        { k: 'Structured specification', t: 'A standard form: function, description, inputs, source, outputs, destination, action, requires, pre-condition, post-condition, side effects.' },
        { k: 'Tabular specification', t: 'A table for requirements with many cases, e.g. different conditions and the action for each.' },
        { k: 'Use cases', t: 'UML use cases describe interactions between users and the system; often used along with text.' },
      ],
      diagram: structuredSpec,
      trick: 'Structured form = "FDI-SOD-AR-PPS": Function, Description, Inputs, Source, Outputs, Destination, Action, Requires, Pre, Post, Side effects.',
      mistake: 'Mixing "shall" and "should" randomly. "Shall" = must have; "should" = nice to have.',
      quiz: [
        {
          "q": "In natural language requirements, \"shall\" means…",
          "options": [
            "Desirable",
            "Mandatory",
            "Optional, for later"
          ],
          "a": 1,
          "why": "Use \"shall\" for mandatory and \"should\" for desirable requirements."
        },
        {
          "q": "Which is NOT a field of a structured specification form?",
          "options": [
            "Pre-condition",
            "Side effects",
            "Programmer name",
            "Inputs"
          ],
          "a": 2,
          "why": "The form has function, description, inputs, source, outputs, destination, action, requires, pre- and post-condition, side effects."
        },
        {
          "q": "A hospital booking rule has many conditions, each with a different action. Best way to specify it?",
          "options": [
            "One long sentence",
            "A tabular specification",
            "A context diagram"
          ],
          "a": 1,
          "why": "Tables show many conditions and their actions clearly."
        }
      ],
      cards: [
        {
          "front": "Five ways to write a system requirements specification?",
          "back": "Natural language sentences, structured natural language, design description languages, graphical notations (UML), mathematical specifications."
        },
        {
          "front": "Problems with natural language requirements?",
          "back": "Ambiguity, over-flexibility (many ways to say the same thing), and lack of modularization."
        },
        {
          "front": "Guidelines for natural language requirements?",
          "back": "Standard format, shall vs should, highlight key parts, avoid jargon, give a rationale."
        }
      ],
      questions: [],
    },

    /* ===== 4 ===== */
    {
      id: 'u2-re-process',
      syllabus: 'Requirements engineering processes',
      title: 'Requirements engineering processes',
      idea: 'Three activities repeat in a spiral: elicitation and analysis, specification, validation. Management runs alongside.',
      importance: 2,
      reel: {
        scene: 'diagram',
        recap: 'RE is a spiral: elicitation, specification, validation, repeated with more detail each round.',
        lines: [
          { s: 'T', x: 'confused', t: 'Requirements engineering sounds like one big meeting. Is it?' },
          { s: 'C', x: 'explaining', t: 'No, it is a spiral of three activities. [1]First, elicitation and analysis: find the requirements from stakeholders.' },
          { s: 'C', x: 'explaining', t: '[2]Next, specification: write them down in a standard form.' },
          { s: 'C', x: 'explaining', t: '[3]Then validation: check they describe what the customer really wants.' },
          { s: 'T', x: 'thinking', t: 'And then we are done?' },
          { s: 'C', x: 'explaining', t: '[4]Then loop again with more detail: business, then user, then system requirements.' },
          { s: 'T', x: 'happy', t: 'College ERP: fee goal, then UPI screen, then gateway rules!' },
        ],
      },
      points: [
        { k: 'Requirements engineering (RE)', t: 'The process of finding, analysing, documenting and checking the services and constraints of a system.' },
        { k: 'Elicitation and analysis', t: 'Discover the requirements by talking with stakeholders and studying their work.' },
        { k: 'Specification', t: 'Convert the requirements into a standard form (the requirements document).' },
        { k: 'Validation', t: 'Check that the requirements really describe the system the customer wants.' },
        { k: 'Spiral view', t: 'The activities are interleaved and repeat. Early loops give business requirements, later loops give user and then detailed system requirements.' },
        { k: 'Time spent varies', t: 'The number of loops depends on the project; the spiral can be exited once enough detail exists.' },
        { k: 'Requirements management', t: 'Requirements always change, so managing change is part of the RE process.' },
      ],
      diagram: reSpiral,
      trick: 'RE = "E-S-V" on repeat: Elicit, Specify, Validate. Like a spiral staircase: each round you go deeper.',
      mistake: 'Drawing RE as a one-way waterfall. Sommerville shows it as an iterative spiral.',
      quiz: [
        {
          "q": "The three main activities of requirements engineering are…",
          "options": [
            "Design, code, test",
            "Elicitation and analysis, specification, validation",
            "Planning, estimation, scheduling"
          ],
          "a": 1,
          "why": "Sommerville shows these three in a spiral."
        },
        {
          "q": "In the spiral view, the order of detail across loops is…",
          "options": [
            "System → user → business",
            "Business → user → system",
            "User → system → business"
          ],
          "a": 1,
          "why": "Early loops give business requirements, later loops add user and then system detail."
        },
        {
          "q": "A college ERP team writes fee requirements, shows them to the accounts office, and finds a missing refund rule. They go back and ask more questions. This shows RE is…",
          "options": [
            "Iterative",
            "Linear",
            "Optional"
          ],
          "a": 0,
          "why": "The activities interleave and repeat in a spiral."
        }
      ],
      cards: [
        {
          "front": "Define requirements engineering.",
          "back": "The process of finding out, analysing, documenting and checking the services and constraints of a system."
        },
        {
          "front": "Three RE activities?",
          "back": "Elicitation and analysis, specification, validation (plus requirements management)."
        },
        {
          "front": "Why is RE drawn as a spiral?",
          "back": "The activities repeat; each loop adds detail, from business to user to system requirements."
        }
      ],
      questions: [
        {
          id: 'u2-q-re-process',
          q: 'Explain the requirements engineering process with the help of a spiral diagram.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Requirements engineering is the process of finding out, analysing, documenting and checking the services a system should give and the constraints on it.',
            diagram: reSpiral,
            points: [
              { k: 'Elicitation and analysis', t: 'Work with stakeholders to discover requirements.' },
              { k: 'Specification', t: 'Write the requirements in a standard form, as user and system requirements.' },
              { k: 'Validation', t: 'Check the requirements for validity, consistency, completeness, realism and verifiability.' },
              { k: 'Iterative spiral', t: 'The three activities repeat. Each loop adds detail: business → user → system requirements.' },
              { k: 'Management', t: 'Requirements change during the project, so changes are tracked and controlled.' },
            ],
            example: 'For a college ERP: round 1 finds the business goal (online fee payment); round 2 the user requirements (students pay by UPI); round 3 the system requirements (payment gateway, receipts, refunds).',
            conclusion: 'RE is not a single step but a repeating spiral of elicitation, specification and validation.',
          },
          marking: ['Definition', 'Spiral diagram', 'Three activities explained', 'Iterative nature', 'Example'],
        },
      ],
    },

    /* ===== 5 ===== */
    {
      id: 'u2-elicit',
      syllabus: 'Requirements elicitation and analysis',
      title: 'Requirements elicitation and analysis',
      idea: 'Talk to stakeholders, watch their work, and turn what you learn into an organised, agreed list of requirements.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Discover, classify, prioritize, document, repeat. Techniques: interviews, ethnography, scenarios.',
        lines: [
          { s: 'T', x: 'confused', t: 'How do I find out what users want? Just ask them?' },
          { s: 'C', x: 'explaining', t: 'Asking is step one. [1]Discovery: talk to stakeholders and learn their work.' },
          { s: 'C', x: 'explaining', t: '[2]Classification: group related requirements together. [3]Prioritization and negotiation: settle conflicts and agree what matters most.' },
          { s: 'C', x: 'explaining', t: '[4]Documentation: write them down. [5]Then the cycle repeats.' },
          { s: 'T', x: 'thinking', t: 'Why conflicts?' },
          { s: 'C', x: 'explaining', t: 'In a college ERP, faculty want strict attendance, students want flexibility. Negotiate!' },
          { s: 'T', x: 'happy', t: 'And the tools?' },
          { s: 'C', x: 'happy', t: 'Interviews, ethnography, which is watching real work, and scenarios.' },
        ],
      },
      points: [
        { k: 'Goal', t: 'Understand the work stakeholders do and how a new system would help them.' },
        { k: 'Stakeholders', t: 'Anyone affected by the system: end users, managers, owners, external bodies, engineers.' },
        { k: '1. Discovery and understanding', t: 'Talk with stakeholders to find their requirements and domain knowledge.' },
        { k: '2. Classification and organization', t: 'Group related requirements into clusters.' },
        { k: '3. Prioritization and negotiation', t: 'Find conflicts between stakeholders and agree on priorities.' },
        { k: '4. Documentation', t: 'Write the requirements down (formal or informal) for the next round.' },
        { k: 'Interviewing', t: 'Closed interviews (fixed questions) or open interviews (free discussion). Be open-minded; start with a "springboard" question or a prototype.' },
        { k: 'Ethnography', t: 'Observe people doing their real work to find hidden, social and organisational requirements.' },
        { k: 'Stories and scenarios', t: 'Real examples of using the system. A scenario has: start situation, normal flow, what can go wrong, other activities at the same time, end state.' },
      ],
      diagram: elicitCycle,
      trick: 'Process = "D-C-P-D": Discover, Classify, Prioritize, Document. Techniques = "I-E-S": Interview, Ethnography, Scenarios.',
      mistake: 'Listing only the techniques. The CIE question asks about the process: draw the 4-activity cycle first, then the techniques and problems.',
      quiz: [
        {
          "q": "Which activity settles conflicts between stakeholders?",
          "options": [
            "Discovery",
            "Classification and organization",
            "Prioritization and negotiation",
            "Documentation"
          ],
          "a": 2,
          "why": "Prioritization and negotiation finds and resolves conflicts."
        },
        {
          "q": "An analyst sits in a hospital reception for a week to see how bookings really happen. This technique is…",
          "options": [
            "Closed interview",
            "Ethnography",
            "Prototyping"
          ],
          "a": 1,
          "why": "Ethnography is observing people doing their real work."
        },
        {
          "q": "Which is a known problem of elicitation?",
          "options": [
            "Stakeholders always know exactly what they want",
            "Stakeholders express needs in their own terms",
            "There is only one stakeholder"
          ],
          "a": 1,
          "why": "Stakeholders use their own words and domain knowledge, which engineers may not understand."
        }
      ],
      cards: [
        {
          "front": "Four activities of elicitation and analysis?",
          "back": "Requirements discovery and understanding, classification and organization, prioritization and negotiation, documentation."
        },
        {
          "front": "Closed vs open interview?",
          "back": "Closed: fixed list of questions. Open: no set agenda, explore issues freely."
        },
        {
          "front": "Parts of a scenario?",
          "back": "Starting situation, normal flow, what can go wrong, other concurrent activities, state at the end."
        }
      ],
      questions: [
        {
          id: 'u2-q-elicit',
          q: 'Explain the requirements elicitation and analysis process with a neat diagram.',
          marks: 5,
          tag: 'cie',
          paper: 'CIE 1',
          answer: {
            definition: 'Requirements elicitation and analysis is the stage where engineers work with stakeholders to find out about the application domain, the services the system should give, its performance and its constraints.',
            diagram: elicitCycle,
            points: [
              { k: 'Discovery and understanding', t: 'Interact with stakeholders (interviews, observation) to find their requirements.' },
              { k: 'Classification and organization', t: 'Group related requirements, e.g. all "fee payment" needs together.' },
              { k: 'Prioritization and negotiation', t: 'Stakeholders conflict; agree which requirements matter most and settle differences.' },
              { k: 'Documentation', t: 'Record the requirements; the output feeds the next round of the cycle.' },
              { k: 'Techniques', t: 'Interviewing (open and closed), ethnography (observing real work), stories and scenarios.' },
              { k: 'Problems', t: 'Stakeholders do not know what they want, use their own terms, have conflicting needs, political factors, and the business keeps changing.' },
            ],
            example: 'College ERP: interview students, faculty and the accounts office (discovery); group needs into attendance, fees and exams (classification); faculty want strict attendance, students want flexibility, so agree a rule (negotiation); write it in the SRS (documentation).',
            conclusion: 'Elicitation and analysis is an iterative cycle of discovery, classification, prioritization and documentation, supported by interviews, ethnography and scenarios.',
          },
          marking: ['Definition', 'Diagram of the 4-activity cycle', 'Each activity explained', 'Techniques mentioned', 'Problems or example'],
        },
        {
          id: 'u2-q-elicit-tech',
          q: 'Explain the requirements discovery techniques: interviewing, ethnography, and stories and scenarios.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Requirements discovery techniques are ways of collecting information from stakeholders about the system they need.',
            points: [
              { k: 'Interviewing', t: 'Formal or informal talks with stakeholders. Closed interviews use a fixed list of questions; open interviews explore issues freely. Most interviews mix both.' },
              { k: 'Good interviewers', t: 'Are open-minded, do not assume, and start discussion with a springboard question, a requirements proposal or a prototype.' },
              { k: 'Ethnography', t: 'An analyst watches people doing their actual work. Finds requirements from how people really work, and social and organisational factors.' },
              { k: 'Focused ethnography', t: 'Ethnography combined with prototyping: observation questions are guided by the prototype.' },
              { k: 'Stories and scenarios', t: 'Stories are high-level narratives of use. Scenarios are structured: starting situation, normal flow, what can go wrong, concurrent activities, end state.' },
            ],
            example: 'For a hospital booking app: interview doctors about slot length; sit at the reception for a day (ethnography) and see that walk-in patients are squeezed in; write a scenario "patient books slot, doctor is on leave, system offers another doctor".',
            conclusion: 'Using interviews, observation and scenarios together gives a fuller picture than any one technique.',
          },
          marking: ['Interviewing (open/closed)', 'Ethnography explained', 'Stories vs scenarios', 'Scenario parts', 'Example'],
        },
      ],
    },

    /* ===== 6 ===== */
    {
      id: 'u2-valid',
      syllabus: 'Requirements validation',
      title: 'Requirements validation',
      idea: 'Check that the requirements describe the system the customer really wants, before building it.',
      importance: 2,
      reel: {
        scene: 'diagram',
        recap: 'Validation checks: validity, consistency, completeness, realism, verifiability. Use reviews, prototypes, test cases.',
        lines: [
          { s: 'T', x: 'confused', t: 'We wrote the requirements. Why check them again?' },
          { s: 'C', x: 'explaining', t: 'Late requirement errors are costly. [1]Five checks: validity, consistency, completeness, realism and verifiability.' },
          { s: 'T', x: 'thinking', t: 'Verifiability means?' },
          { s: 'C', x: 'explaining', t: 'Can you test it? "Results must be fast" cannot be tested. "Loads in three seconds" can.' },
          { s: 'C', x: 'explaining', t: '[2]Three techniques: requirements reviews, prototyping, and writing test cases early.' },
          { s: 'T', x: 'shocked', t: 'Writing tests before code exists?' },
          { s: 'C', x: 'happy', t: 'Yes. [3]No test possible means an unclear requirement. Fix it now, not later.' },
        ],
      },
      points: [
        { k: 'Definition', t: 'Checking that the requirements define the system the customer really wants.' },
        { k: 'Why it matters', t: 'A requirements error found late can cost far more to fix than a coding error, because design and code must also change.' },
        { k: 'Validity check', t: 'Do the requirements reflect the real needs of users?' },
        { k: 'Consistency check', t: 'No two requirements contradict each other.' },
        { k: 'Completeness check', t: 'All functions and constraints the customer intended are included.' },
        { k: 'Realism check', t: 'They can be built with the available technology, budget and time.' },
        { k: 'Verifiability check', t: 'Each requirement can be tested, so customer and developer agree it is met.' },
        { k: 'Techniques', t: 'Requirements reviews (team reads and checks), prototyping (users try a model), test-case generation (if a test is hard to write, the requirement is unclear).' },
      ],
      diagram: validationDiag,
      trick: 'Checks = "V-C-C-R-V": Validity, Consistency, Completeness, Realism, Verifiability ("Very Clever Cats Rarely Vanish").',
      mistake: 'Confusing validation of requirements with system testing. Requirements validation happens on the document, before the system exists.',
      quiz: [
        {
          "q": "\"Results must be shown quickly.\" Which validation check does this fail?",
          "options": [
            "Consistency",
            "Verifiability",
            "Realism"
          ],
          "a": 1,
          "why": "It cannot be tested because \"quickly\" is not measurable."
        },
        {
          "q": "Two requirements in the exam portal SRS contradict each other. Which check catches this?",
          "options": [
            "Completeness",
            "Validity",
            "Consistency",
            "Realism"
          ],
          "a": 2,
          "why": "Consistency means no conflicting requirements."
        },
        {
          "q": "Which is a requirements validation technique?",
          "options": [
            "Prototyping",
            "Refactoring",
            "Pair programming"
          ],
          "a": 0,
          "why": "Reviews, prototyping and test-case generation are the validation techniques."
        }
      ],
      cards: [
        {
          "front": "Five requirements validation checks?",
          "back": "Validity, consistency, completeness, realism, verifiability."
        },
        {
          "front": "Three validation techniques?",
          "back": "Requirements reviews, prototyping, test-case generation."
        },
        {
          "front": "Why validate requirements?",
          "back": "Requirement errors found late are very costly, because design and code must also change."
        }
      ],
      questions: [
        {
          id: 'u2-q-validation',
          q: 'What is requirements validation? Explain the checks carried out and the validation techniques.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Requirements validation is the process of checking that the requirements actually define the system the customer wants.',
            diagram: validationDiag,
            points: [
              { k: 'Validity and consistency', t: 'Requirements meet real needs and do not contradict each other.' },
              { k: 'Completeness', t: 'Every intended function and constraint is present.' },
              { k: 'Realism and verifiability', t: 'They can be built within budget and technology, and each can be tested.' },
              { k: 'Reviews', t: 'Stakeholders and engineers read the requirements systematically to find errors.' },
              { k: 'Prototyping and test cases', t: 'Users try an executable model; writing tests early exposes unclear requirements.' },
            ],
            example: 'Exam portal requirement "results must be fast" fails verifiability. Rewritten as "results page loads in under 3 seconds for 5,000 users", it can be tested.',
            conclusion: 'Validation catches costly requirement errors early, using reviews, prototypes and test cases.',
          },
          marking: ['Definition', 'Five checks', 'Three techniques', 'Why it matters (cost)', 'Example'],
        },
      ],
    },

    /* ===== 7 ===== */
    {
      id: 'u2-mgmt',
      syllabus: 'Requirements management',
      title: 'Requirements management',
      idea: 'Requirements keep changing; manage the changes in a planned, traceable way.',
      importance: 2,
      points: [
        { k: 'Definition', t: 'The process of understanding and controlling changes to requirements during development and use.' },
        { k: 'Why requirements change', t: 'The business and technical environment changes; the people who pay are not the people who use; large systems have many stakeholders with different priorities.' },
        { k: 'Requirements identification', t: 'Every requirement gets a unique ID so it can be referred to.' },
        { k: 'Change management process', t: 'A set of steps to assess the impact and cost of each change.' },
        { k: 'Traceability policies', t: 'Record links between requirements, and between requirements and design.' },
        { k: 'Tool support', t: 'Tools to store requirements, manage changes and keep traceability.' },
        { k: 'Change management stages', t: 'Problem analysis and change specification → change analysis and costing → change implementation.' },
        { k: 'Agile', t: 'Changes are handled by adding or reprioritising user stories in the product backlog.' },
      ],
      diagram: changeMgmt,
      trick: 'Planning needs "I-C-T-T": Identification, Change process, Traceability, Tools.',
      mistake: 'Changing the code first and the document later. Update the requirements document before (or with) the code.',
      quiz: [
        {
          "q": "Giving every requirement a unique ID is part of…",
          "options": [
            "Requirements identification",
            "Ethnography",
            "Prototyping"
          ],
          "a": 0,
          "why": "Identification lets requirements be referenced and traced."
        },
        {
          "q": "In change management, estimating the effort of a change happens in…",
          "options": [
            "Problem analysis",
            "Change analysis and costing",
            "Change implementation"
          ],
          "a": 1,
          "why": "This stage finds affected requirements and estimates cost before accepting the change."
        },
        {
          "q": "RBI changes a UPI limit after the app is built. Which tells the team which modules are affected?",
          "options": [
            "Traceability links",
            "A context model",
            "Ethnography"
          ],
          "a": 0,
          "why": "Traceability records links between requirements and design."
        }
      ],
      cards: [
        {
          "front": "Requirements management planning decides…",
          "back": "Requirements identification, a change management process, traceability policies, tool support."
        },
        {
          "front": "Stages of requirements change management?",
          "back": "Problem analysis and change specification, change analysis and costing, change implementation."
        },
        {
          "front": "Why do requirements change?",
          "back": "Business and technical environment changes, payers and users differ, many stakeholders with different priorities."
        }
      ],
      questions: [
        {
          id: 'u2-q-mgmt',
          q: 'Why do requirements change? Explain requirements management planning and the requirements change management process.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Requirements management is the process of understanding and controlling changes to system requirements.',
            diagram: changeMgmt,
            points: [
              { k: 'Reasons for change', t: 'Business and technology change, payers and users differ, and many stakeholders have conflicting priorities.' },
              { k: 'Planning', t: 'Decide on requirements identification, a change process, traceability policies and tool support.' },
              { k: 'Problem analysis and change specification', t: 'Check the change request is valid; describe it clearly.' },
              { k: 'Change analysis and costing', t: 'Use traceability to find what is affected; estimate cost; accept or reject.' },
              { k: 'Change implementation', t: 'Update the requirements document, then design and code.' },
            ],
            example: 'A UPI rule changes the daily limit. The bank raises a change request, finds the requirements and modules affected (traceability), estimates two weeks of work, approves it, and updates the SRS and the app.',
            conclusion: 'Good requirements management makes change controlled and traceable instead of chaotic.',
          },
          marking: ['Definition', 'Reasons for change', 'Planning issues', 'Change process stages with diagram', 'Example'],
        },
      ],
    },

    /* ===== 8 ===== */
    {
      id: 'u2-context',
      syllabus: 'Context models',
      title: 'Context models',
      idea: 'Show where the system ends: the system in the middle, other systems around it.',
      importance: 2,
      points: [
        { k: 'System model', t: 'An abstract picture of a system from one point of view, usually in UML. Models leave out detail on purpose.' },
        { k: 'Four perspectives', t: 'External (context), interaction, structural and behavioural.' },
        { k: 'Context model', t: 'Shows the operational context: which systems are outside the system being developed and connect to it.' },
        { k: 'System boundary', t: 'Deciding what is inside the system and what is outside. This decision is made early with stakeholders and can be political.' },
        { k: 'Simple notation', t: 'The system and its environment are boxes joined by lines. It does not show the type of each relationship.' },
        { k: 'Process models', t: 'Context models are used with process models (UML activity diagrams) that show how the system is used in business processes.' },
        { k: 'Mentcare example', t: 'Mentcare connects to the patient record, admissions, HC statistics, management reporting, prescription and appointments systems.' },
      ],
      diagram: mentcareContext,
      trick: 'Context = "Who are my neighbours?" The system is the house; the other systems are the houses next to it.',
      mistake: 'Drawing internal parts of the system in a context model. Only the system as one box and the external systems around it.',
      quiz: [
        {
          "q": "A context model mainly shows…",
          "options": [
            "The classes inside the system",
            "The system and the other systems around it",
            "The states of the system"
          ],
          "a": 1,
          "why": "It shows the operational context and the system boundary."
        },
        {
          "q": "What does a simple context diagram NOT show?",
          "options": [
            "Which external systems exist",
            "The nature of each relationship",
            "The system being built"
          ],
          "a": 1,
          "why": "It only shows that links exist; process models add detail."
        },
        {
          "q": "For a college ERP, which belongs in its context model?",
          "options": [
            "The Student class",
            "The bank payment gateway",
            "The Login use case"
          ],
          "a": 1,
          "why": "External systems like the payment gateway sit outside the boundary."
        }
      ],
      cards: [
        {
          "front": "Four model perspectives?",
          "back": "External (context), interaction, structural, behavioural."
        },
        {
          "front": "What is a system boundary?",
          "back": "The line between what is inside the system and what is outside; decided early with stakeholders."
        },
        {
          "front": "What supports a context model?",
          "back": "Process models, such as UML activity diagrams, showing how the system is used in business processes."
        }
      ],
      questions: [
        {
          id: 'u2-q-context',
          q: 'What is a context model? Draw and explain a context model for a mental health care patient management system (Mentcare).',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'A context model shows the operational context of a system: the other systems in its environment and their links with the system being built.',
            diagram: mentcareContext,
            points: [
              { k: 'System boundary', t: 'It fixes what is inside the system and what is outside, decided early with stakeholders.' },
              { k: 'Notation', t: 'The system is a box in the middle; external systems are boxes joined by lines.' },
              { k: 'Mentcare links', t: 'Patient record, admissions, HC statistics, management reporting, prescription and appointments systems.' },
              { k: 'Limitation', t: 'It does not show the nature of each link, so it is supported by process (activity) models.' },
            ],
            example: 'A college ERP context model: ERP in the middle, linked to the bank payment gateway, the university results system, the SMS gateway and the library system.',
            conclusion: 'A context model is the first, simplest model: it shows the system boundary and its neighbours.',
          },
          marking: ['Definition', 'Correct context diagram', 'System boundary explained', 'Limitation / process models'],
        },
      ],
    },

    /* ===== 9 ===== */
    {
      id: 'u2-interaction',
      syllabus: 'Interaction models',
      title: 'Interaction models: use cases and sequence diagrams',
      idea: 'Use case diagrams show who uses which service. Sequence diagrams show the messages, in time order, for one service.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Use case: actors, ovals, boundary. Include always runs, extend is optional. Both are dashed arrows.',
        lines: [
          { s: 'T', x: 'confused', t: 'How do I draw a banking use case diagram?' },
          { s: 'C', x: 'explaining', t: '[1]Draw the system boundary and the customer actor outside it.' },
          { s: 'C', x: 'explaining', t: '[2]Inside, ovals for use cases: login, view balance, transfer funds, pay bills. Plain lines to the actor.' },
          { s: 'C', x: 'explaining', t: '[3]Transfer and pay bills always need an OTP: dashed include arrows to verify OTP.' },
          { s: 'T', x: 'thinking', t: 'And extend?' },
          { s: 'C', x: 'explaining', t: '[4]Extend is optional. Download statement extends view balance, arrow pointing to the base.' },
          { s: 'C', x: 'happy', t: '[5]Finally the admin actor with manage accounts.' },
          { s: 'T', x: 'happy', t: 'Include always, extend sometimes. Got it!' },
        ],
      },
      points: [
        { k: 'Interaction models', t: 'Show interactions between users and the system, between the system and other systems, or between parts of the system.' },
        { k: 'Use case', t: 'One discrete task that involves an outside actor. Drawn as an oval inside the system boundary box.' },
        { k: 'Actor', t: 'A person or another system that uses the system. Drawn as a stick figure, joined to use cases by plain lines.' },
        { k: 'Use case description', t: 'Each use case is also described in text or a table: actors, data, stimulus, response, comments.' },
        { k: '<<include>>', t: 'Dashed arrow from base use case to a use case that ALWAYS runs as part of it (e.g. Transfer funds includes Verify OTP).' },
        { k: '<<extend>>', t: 'Dashed arrow from an optional use case to the base use case it sometimes adds to (e.g. Download statement extends View balance).' },
        { k: 'Sequence diagram', t: 'Shows the interactions between actors and objects for one use case, in time order from top to bottom.' },
        { k: 'Sequence notation', t: 'Objects and actors across the top; dashed lifelines down; labelled arrows for messages; dashed arrows for replies; alt/opt boxes for choices.' },
      ],
      diagram: bankingUC,
      trick: 'Include = "INcluded INside every time". Extend = "EXTra, only sometimes". Arrow direction: include points to the helper, extend points to the base.',
      mistake: 'Drawing arrows from actors to use cases, or solid arrows for include/extend. Actor links are plain lines; include/extend are dashed arrows with the stereotype label.',
      quiz: [
        {
          "q": "Every food delivery order must run \"Make payment\". The link from Place order to Make payment is…",
          "options": [
            "<<extend>>",
            "<<include>>",
            "Generalisation"
          ],
          "a": 1,
          "why": "Include is for a step that always runs as part of the base use case."
        },
        {
          "q": "In <<extend>>, the dashed arrow points…",
          "options": [
            "From the base to the extension",
            "From the extension to the base",
            "From the actor to the use case"
          ],
          "a": 1,
          "why": "The optional extending use case points to the base use case."
        },
        {
          "q": "In a sequence diagram, time runs…",
          "options": [
            "Left to right",
            "Top to bottom",
            "Bottom to top"
          ],
          "a": 1,
          "why": "Messages are read from top to bottom along the lifelines."
        }
      ],
      cards: [
        {
          "front": "Include vs extend?",
          "back": "Include: always runs, arrow to the included use case. Extend: optional, arrow to the base. Both dashed with the label."
        },
        {
          "front": "Parts of a sequence diagram?",
          "back": "Actors and objects on top, dashed lifelines, labelled message arrows, dashed replies, alt boxes for choices."
        },
        {
          "front": "Use case diagram vs sequence diagram?",
          "back": "Use case: who does which task, no time order. Sequence: the time-ordered messages for one use case."
        }
      ],
      questions: [
        {
          id: 'u2-q-banking',
          q: 'Draw a use case diagram for an online banking system. Show the actors, the main use cases and the <<include>> and <<extend>> relationships, and explain it.',
          marks: 7,
          tag: 'cie',
          paper: 'CIE 1',
          answer: {
            definition: 'A use case diagram is an interaction model that shows the actors outside a system and the use cases (tasks) they perform with it, inside a system boundary.',
            diagram: bankingUC,
            points: [
              { k: 'System boundary', t: 'A box labelled "Online banking system"; all use cases are inside it, actors are outside.' },
              { k: 'Actors', t: 'Customer (primary actor) and bank Admin. Joined to their use cases by plain lines.' },
              { k: 'Customer use cases', t: 'Login, View balance, Transfer funds, Pay bills.' },
              { k: '<<include>>', t: 'Transfer funds and Pay bills always include Verify OTP, so the OTP step is written once and reused.' },
              { k: '<<extend>>', t: 'Download statement extends View balance: it happens only if the customer chooses it.' },
              { k: 'Admin use case', t: 'Manage accounts (open, block or close customer accounts).' },
              { k: 'Description', t: 'Each use case can be described in a table, e.g. Transfer funds: actor Customer; input payee and amount; response debit and confirmation SMS.' },
            ],
            example: 'A customer logs in to net banking, views the balance, downloads a statement (extend), and transfers ₹5,000 by NEFT; the system asks for the OTP (include) before the transfer goes through.',
            conclusion: 'The diagram gives a clear overview of who uses the banking system and for what; include shows shared mandatory steps and extend shows optional behaviour.',
          },
          marking: [
            'System boundary with name',
            'Correct actors outside the boundary',
            'At least four relevant use cases',
            'Correct <<include>> (dashed, arrow to included use case)',
            'Correct <<extend>> (dashed, arrow to base use case)',
            'Short explanation of the diagram',
          ],
        },
        {
          id: 'u2-q-online-exam',
          q: 'Draw a use case diagram for an online examination system and explain it.',
          marks: 6,
          tag: 'cie',
          paper: 'CIE 1',
          answer: {
            definition: 'A use case diagram shows the actors of a system and the tasks (use cases) they perform with it, inside a system boundary.',
            diagram: examUC,
            points: [
              { k: 'Actors', t: 'Student and Examiner, drawn outside the "Online examination system" boundary.' },
              { k: 'Student use cases', t: 'Take exam and View result.' },
              { k: 'Examiner use cases', t: 'Set questions and Publish result.' },
              { k: '<<include>> Login', t: 'Take exam and Set questions always include Login, so the user is checked first.' },
              { k: '<<extend>> Auto-submit', t: 'Auto-submit on timeout extends Take exam: it happens only if time runs out before the student submits.' },
            ],
            example: 'A student logs in, takes a 60-minute online quiz on the college portal, the timer ends and the answers are auto-submitted; later the examiner publishes the result and the student views it.',
            conclusion: 'The diagram shows each actor\'s services at a glance and uses include and extend for shared and optional steps.',
          },
          marking: [
            'System boundary and two actors',
            'Relevant use cases for each actor',
            'Correct include relationship',
            'Correct extend relationship',
            'Brief explanation',
          ],
        },
        {
          id: 'u2-q-uc-vs-seq',
          q: 'Differentiate between use-case models and sequence models.',
          marks: 4,
          tag: 'cie',
          paper: 'CIE 1',
          answer: {
            definition: 'Both are interaction models. A use case model shows which tasks actors perform with the system; a sequence model shows the time-ordered messages between actors and objects for one of those tasks.',
            table: {
              head: ['Point', 'Use case model', 'Sequence model'],
              rows: [
                ['Shows', 'Who uses which service (what)', 'Message order for one service (how)'],
                ['Elements', 'Actors, ovals, system boundary, include/extend', 'Objects, lifelines, messages, replies'],
                ['Time order', 'Not shown', 'Shown top to bottom'],
                ['Detail', 'High-level overview', 'Detailed, close to design'],
                ['Used in', 'Requirements elicitation', 'Requirements analysis and design'],
              ],
            },
            points: [
              { k: 'Purpose', t: 'Use case = overview of the tasks; sequence = step-by-step working of one task.' },
              { k: 'Notation', t: 'Use case: stick figures and ovals. Sequence: objects with dashed lifelines and labelled message arrows.' },
              { k: 'Time', t: 'Only the sequence diagram shows the order of interactions.' },
              { k: 'Relation', t: 'A sequence diagram is usually drawn for one use case, so the two are used together.' },
            ],
            example: 'ATM: the use case diagram shows Customer → Withdraw cash. The sequence diagram shows insert card → verify PIN → enter amount → debit → dispense cash.',
            conclusion: 'Use case models tell what the system does for whom; sequence models tell how one use case happens, message by message.',
          },
          marking: ['Both defined as interaction models', 'At least three clear differences', 'Relation between them', 'Example'],
        },
        {
          id: 'u2-q-seq-atm',
          q: 'What is a sequence diagram? Draw a sequence diagram for withdrawing cash from an ATM and explain its notation.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'A sequence diagram is a UML interaction model that shows the interactions between actors and objects in a system during one use case, in the order they happen.',
            diagram: atmSeq,
            points: [
              { k: 'Participants', t: 'Actors and objects are drawn across the top: Customer, ATM, Bank server.' },
              { k: 'Lifelines', t: 'A dashed vertical line under each participant; time runs downwards.' },
              { k: 'Messages', t: 'Solid arrows labelled with the message or call, e.g. verify(PIN).' },
              { k: 'Replies', t: 'Dashed arrows carry the return value, e.g. PIN valid.' },
              { k: 'Activation', t: 'A thin rectangle on a lifeline shows when the object is active (optional in a hand drawing).' },
              { k: 'Alternatives', t: 'A box labelled alt with conditions in [ ] shows choices, e.g. [balance OK] dispense cash, [else] show error.' },
              { k: 'Reading order', t: 'Read top to bottom to follow the use case step by step.' },
            ],
            example: 'A customer inserts a card and enters the PIN, the ATM asks the bank to verify, the customer asks for ₹2,000, the bank debits the account, and the ATM gives cash, card and receipt.',
            conclusion: 'A sequence diagram turns one use case into a clear, time-ordered list of messages between the objects involved.',
          },
          marking: [
            'Definition',
            'Correct participants with lifelines',
            'Messages labelled and in correct order',
            'Replies shown dashed',
            'Notation explained (lifeline, message, alt)',
            'Brief explanation of the flow',
          ],
        },
      ],
    },

    /* ===== 10 ===== */
    {
      id: 'u2-structural',
      syllabus: 'Structural models',
      title: 'Structural models: class diagrams',
      idea: 'Show the classes of the system and how they are linked: association, generalisation, aggregation.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Class boxes with three parts, labelled associations with multiplicity, diamond for has-a, triangle for is-a.',
        lines: [
          { s: 'T', x: 'confused', t: 'University class diagram. Where do I start?' },
          { s: 'C', x: 'explaining', t: '[1]Start with university and department. A hollow diamond at university: it has one or more departments.' },
          { s: 'C', x: 'explaining', t: '[2]Department offers one or more courses. Write the numbers at each end.' },
          { s: 'C', x: 'explaining', t: '[3]Professor: a department employs professors, and professors teach courses.' },
          { s: 'C', x: 'explaining', t: '[4]Student enrolls in one or more courses.' },
          { s: 'T', x: 'thinking', t: 'Professor and student both have names...' },
          { s: 'C', x: 'happy', t: '[5]So add a person class on top, with hollow triangles to it: generalisation.' },
          { s: 'T', x: 'happy', t: 'Diamond means has, triangle means is!' },
        ],
      },
      points: [
        { k: 'Structural model', t: 'Shows the organisation of a system: its parts and their relationships. Static (design) or dynamic (running) structure.' },
        { k: 'Class diagram', t: 'Shows the classes in an object-oriented system and the associations between them.' },
        { k: 'Class', t: 'A box in three parts: class name, attributes, operations.' },
        { k: 'Association', t: 'A plain line between two classes showing they are related, often with a label like "enrolls in".' },
        { k: 'Multiplicity', t: 'Numbers at each end: 1, 0..1, 1..*, * (many). Example: 1 Department offers 1..* Courses.' },
        { k: 'Generalisation', t: 'An "is-a" link: subclass inherits attributes and operations of the superclass. Line with a hollow triangle at the superclass.' },
        { k: 'Aggregation', t: 'A "has-a / part-of" link: one object is made of others. Line with a hollow diamond at the whole.' },
        { k: 'Early modelling', t: 'In early stages, classes are real-world things in the domain (student, course); detail is added in design.' },
      ],
      diagram: universityClass,
      trick: 'Triangle = "Is a" (Teacher is a Person). Diamond = "Has a" (University has Departments). The shape always sits at the parent / whole end.',
      mistake: 'Putting the triangle or diamond at the wrong end, or forgetting multiplicities. Examiners check both.',
      quiz: [
        {
          "q": "Student and Professor both inherit from Person. This relationship is drawn with…",
          "options": [
            "A hollow diamond",
            "A hollow triangle at Person",
            "A dashed arrow"
          ],
          "a": 1,
          "why": "Generalisation uses a hollow triangle at the superclass."
        },
        {
          "q": "\"A department offers one or more courses.\" The multiplicity at the Course end is…",
          "options": [
            "1",
            "0..1",
            "1..*"
          ],
          "a": 2,
          "why": "One or more is written 1..*."
        },
        {
          "q": "A university is made up of departments. Which UML link?",
          "options": [
            "Aggregation",
            "Generalisation",
            "Dependency"
          ],
          "a": 0,
          "why": "Aggregation is a part-of / has-a link, with a diamond at the whole."
        }
      ],
      cards: [
        {
          "front": "Three parts of a class box?",
          "back": "Class name, attributes, operations."
        },
        {
          "front": "Generalisation vs aggregation?",
          "back": "Generalisation: is-a, triangle at the superclass. Aggregation: part-of, diamond at the whole."
        },
        {
          "front": "What is multiplicity?",
          "back": "How many objects take part in an association, e.g. 1, 0..1, 1..*, *."
        }
      ],
      questions: [
        {
          id: 'u2-q-university',
          q: 'Draw a class diagram for a university management system. Show classes with attributes and operations, associations with multiplicity, generalisation and aggregation, and explain it.',
          marks: 8,
          tag: 'cie',
          paper: 'CIE 1',
          answer: {
            definition: 'A class diagram is a structural model that shows the classes of an object-oriented system and the relationships between them.',
            diagram: universityClass,
            points: [
              { k: 'Classes', t: 'Person, Professor, Student, University, Department, Course. Each box has name, attributes and operations.' },
              { k: 'Generalisation', t: 'Professor and Student are kinds of Person; they inherit name and phone. Hollow triangle at Person.' },
              { k: 'Aggregation', t: 'A University is made up of Departments. Hollow diamond at University; 1 to 1..*.' },
              { k: 'offers', t: 'Each Department offers 1..* Courses; each Course belongs to 1 Department.' },
              { k: 'employs', t: 'Each Department employs 1..* Professors; a Professor works in 1 Department.' },
              { k: 'teaches', t: 'A Professor teaches 1..* Courses; a Course is taught by 1..* Professors.' },
              { k: 'enrolls in', t: 'A Student enrolls in 1..* Courses; a Course has many (*) Students.' },
            ],
            example: 'In VTU-style terms: the university has a CSE department, which offers Software Engineering (code 24IS52) taught by Prof. Rao, and student 1RV23IS001 enrolls in it.',
            conclusion: 'The class diagram captures the main university entities and their links; multiplicities, generalisation and aggregation make the structure exact.',
          },
          marking: [
            'At least five relevant classes with attributes and operations',
            'Associations with labels',
            'Correct multiplicities',
            'Generalisation with triangle at superclass',
            'Aggregation with diamond at the whole',
            'Explanation of the diagram',
          ],
        },
      ],
    },

    /* ===== 11 ===== */
    {
      id: 'u2-behavioral',
      syllabus: 'Behavioral models',
      title: 'Behavioural models: data-driven and event-driven',
      idea: 'Show how the system reacts: to incoming data (activity/sequence diagrams) or to events (state diagrams).',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Data in: activity diagram. Events: state diagram with rounded states and event-labelled arrows.',
        lines: [
          { s: 'T', x: 'confused', t: 'How do I show what a microwave does when I press buttons?' },
          { s: 'C', x: 'explaining', t: 'Use a state diagram, because it reacts to events. [1]Start dot, then the waiting state.' },
          { s: 'C', x: 'explaining', t: '[2]Press full power or half power, and it moves to that state. [3]Press timer, and it goes to set time.' },
          { s: 'C', x: 'explaining', t: '[4]Door open gives disabled. Door closed gives enabled.' },
          { s: 'C', x: 'explaining', t: '[5]Press start to reach operation. Timeout gives done, and opening the door returns to waiting.' },
          { s: 'T', x: 'thinking', t: 'And for data, like a food delivery order list?' },
          { s: 'C', x: 'happy', t: 'Data uses activity or sequence diagrams. Events use state diagrams.' },
        ],
      },
      points: [
        { k: 'Behavioural model', t: 'Shows the dynamic behaviour of a system as it runs: what happens when it responds to a stimulus.' },
        { k: 'Two kinds of stimulus', t: 'Data (some data arrives and must be processed) and events (something happens that triggers processing).' },
        { k: 'Data-driven modelling', t: 'Shows the sequence of actions that process input data into output. Used for business systems.' },
        { k: 'Notation for data-driven', t: 'UML activity diagrams (or data-flow diagrams) and sequence diagrams. Example: insulin pump: sensor → compute sugar → compute dose → pump.' },
        { k: 'Event-driven modelling', t: 'Shows how a system responds to external and internal events. Used for real-time systems.' },
        { k: 'State machine diagram', t: 'States are rounded boxes; transitions are arrows labelled with the event; a filled dot marks the start.' },
        { k: 'Microwave example', t: 'States: Waiting, Full power, Half power, Set time, Disabled, Enabled, Operation, Done. Events: power buttons, timer, door open/closed, start, timeout.' },
        { k: 'Superstates and state tables', t: 'A superstate groups several states to keep diagrams small; a table can describe each state and stimulus.' },
      ],
      diagram: microwaveState,
      trick: 'Data in → activity diagram ("pipeline"). Event happens → state diagram ("switchboard").',
      mistake: 'Drawing a flowchart instead of a state diagram. State boxes are conditions ("Waiting"), and arrows are labelled with EVENTS ("door closed"), not actions.',
      quiz: [
        {
          "q": "Which model best shows how a microwave reacts to button presses?",
          "options": [
            "Activity diagram",
            "State diagram",
            "Class diagram"
          ],
          "a": 1,
          "why": "Event-driven behaviour is shown with state machine diagrams."
        },
        {
          "q": "In a state diagram, transitions are labelled with…",
          "options": [
            "Events",
            "Class names",
            "Attributes"
          ],
          "a": 0,
          "why": "An arrow shows the event that moves the system from one state to another."
        },
        {
          "q": "A payroll system reads timesheets and produces payslips. Best behavioural model?",
          "options": [
            "Data-driven (activity diagram)",
            "Event-driven (state diagram)",
            "Context model"
          ],
          "a": 0,
          "why": "It processes input data into output, so data-driven modelling fits."
        }
      ],
      cards: [
        {
          "front": "Data-driven vs event-driven modelling?",
          "back": "Data-driven: processing of input data to output (activity, sequence diagrams). Event-driven: response to events (state diagrams)."
        },
        {
          "front": "State diagram notation?",
          "back": "Rounded boxes for states, arrows labelled with events, a filled dot for the start."
        },
        {
          "front": "What is a superstate?",
          "back": "A state that groups several inner states, to keep the diagram simple."
        }
      ],
      questions: [
        {
          id: 'u2-q-state',
          q: 'Explain data-driven and event-driven modelling. Draw a state diagram for a microwave oven.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'Behavioural models show what happens when a system responds to a stimulus. Data-driven models show how input data is processed; event-driven models show how the system reacts to events.',
            diagram: microwaveState,
            points: [
              { k: 'Data-driven modelling', t: 'Shows the chain of processing steps from input to output; good for business and data-processing systems.' },
              { k: 'Data-driven notation', t: 'Activity diagrams (or DFDs) and sequence diagrams.' },
              { k: 'Event-driven modelling', t: 'Shows how the system responds to events; good for real-time and control systems.' },
              { k: 'State diagram notation', t: 'Rounded boxes = states; arrows = transitions labelled with events; dot = start state.' },
              { k: 'Microwave states', t: 'Waiting → Full/Half power → Set time → Disabled or Enabled (door) → Operation → Done (timeout) → Waiting (door open).' },
              { k: 'Events', t: 'Power buttons, timer, door open, door closed, start, timeout.' },
              { k: 'Superstate', t: 'Operation can be a superstate with inner states such as checking, cooking and done.' },
            ],
            example: 'A food delivery order also behaves like a state machine: Placed → Accepted (restaurant confirms) → Out for delivery (rider picks up) → Delivered.',
            conclusion: 'Use data-driven models for systems that process data, and state diagrams for systems that react to events like a microwave oven.',
          },
          marking: [
            'Data-driven modelling explained with notation',
            'Event-driven modelling explained',
            'State diagram with correct states',
            'Transitions labelled with events',
            'Start state shown',
            'Example or superstate point',
          ],
        },
      ],
    },

    /* ===== 12 ===== */
    {
      id: 'u2-mde',
      syllabus: 'Model-driven engineering',
      title: 'Model-driven engineering (MDE)',
      idea: 'Models, not programs, are the main output; code is generated from the models automatically.',
      importance: 2,
      reel: {
        scene: 'diagram',
        recap: 'MDE: models are the main output. MDA ladder: CIM, PIM, PSM, then generated code.',
        lines: [
          { s: 'T', x: 'confused', t: 'What if I draw diagrams and the computer writes the code?' },
          { s: 'C', x: 'explaining', t: 'That is model-driven engineering. Models are the main output, and code is generated.' },
          { s: 'C', x: 'explaining', t: '[1]Top: the computation independent model, just the business ideas.' },
          { s: 'C', x: 'explaining', t: '[2]Then the platform independent model: how it works, no Java or database yet.' },
          { s: 'C', x: 'explaining', t: '[3]Then a platform specific model for one platform, like Java with MySQL.' },
          { s: 'C', x: 'explaining', t: '[4]Finally, a translator generates executable code.' },
          { s: 'T', x: 'shocked', t: 'So why does everyone still code?' },
          { s: 'C', x: 'happy', t: 'Translators are costly, and models do not always suit implementation.' },
        ],
      },
      points: [
        { k: 'MDE', t: 'An approach where models rather than programs are the main outputs of development; programs are generated from the models.' },
        { k: 'Model-driven architecture (MDA)', t: 'A model-based design approach from the OMG that uses a subset of UML models at different levels.' },
        { k: 'CIM', t: 'Computation independent model: the important domain ideas, no computer detail.' },
        { k: 'PIM', t: 'Platform independent model: how the system works, without saying which platform implements it.' },
        { k: 'PSM', t: 'Platform specific model: the PIM transformed for one platform; one PIM can give many PSMs.' },
        { k: 'Executable UML (xUML)', t: 'A cut-down UML (domain, class and state models) detailed enough to be compiled into code.' },
        { k: 'Benefits', t: 'Work at a higher level of abstraction; cheaper to move the system to a new platform (only a new translator needed).' },
        { k: 'Problems', t: 'Models good for discussion are not always good for implementation; translators are costly; not widely used in industry; hard to fit with agile.' },
      ],
      diagram: mdaDiag,
      trick: 'MDA ladder "C-P-P-Code": CIM → PIM → PSM → Code. Each step down adds more computer detail.',
      mistake: 'Saying MDE means "drawing UML before coding". In MDE the models themselves are transformed into code automatically.',
      quiz: [
        {
          "q": "In MDA, the model with no platform detail that shows how the system works is the…",
          "options": [
            "CIM",
            "PIM",
            "PSM"
          ],
          "a": 1,
          "why": "The platform independent model describes operation without implementation detail."
        },
        {
          "q": "One PIM of a railway booking system is turned into a Java version and a .NET version. These are…",
          "options": [
            "Two CIMs",
            "Two PSMs",
            "Two use cases"
          ],
          "a": 1,
          "why": "Each platform gets its own platform specific model."
        },
        {
          "q": "Which is a problem of MDE?",
          "options": [
            "It works only for small programs",
            "Translators are costly and models may not suit implementation",
            "It forbids UML"
          ],
          "a": 1,
          "why": "Sommerville lists translator cost and abstract models not suiting implementation."
        }
      ],
      cards: [
        {
          "front": "What is model-driven engineering?",
          "back": "Development where models, not programs, are the main outputs, and code is generated from them."
        },
        {
          "front": "MDA model levels?",
          "back": "CIM (computation independent), PIM (platform independent), PSM (platform specific), then executable code."
        },
        {
          "front": "Advantage of MDE?",
          "back": "Higher abstraction; porting to a new platform only needs a new translator."
        }
      ],
      questions: [
        {
          id: 'u2-q-mde',
          q: 'What is model-driven engineering? Explain model-driven architecture (CIM, PIM, PSM) with a diagram, and list its advantages and disadvantages.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Model-driven engineering is an approach in which models, rather than programs, are the main outputs of development, and programs are generated automatically from the models.',
            diagram: mdaDiag,
            points: [
              { k: 'CIM', t: 'Computation independent model: the domain abstractions, no system detail.' },
              { k: 'PIM', t: 'Platform independent model: system operation without implementation detail.' },
              { k: 'PSM', t: 'Platform specific model: the PIM transformed for a chosen platform.' },
              { k: 'Advantages', t: 'Higher abstraction; one PIM can be translated to many platforms, so porting is cheap.' },
              { k: 'Disadvantages', t: 'Abstract models do not always suit implementation; translator cost; limited industry use.' },
            ],
            example: 'One PIM of a railway booking system could be translated into a PSM for Java on Linux servers and another PSM for a .NET platform, without redrawing the business logic.',
            conclusion: 'MDE raises the level of abstraction by generating code from models, but its cost and tool support limit its use.',
          },
          marking: ['Definition of MDE', 'MDA diagram', 'CIM, PIM, PSM explained', 'Advantages', 'Disadvantages'],
        },
      ],
    },
  ],
};

export default unit2;
