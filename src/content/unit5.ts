/* UNIT 5 — Project management and quality (Sommerville 10th ed., chapters 22, 23 and 24).
   Written in our own simple words. */
import type { Diagram, Unit } from './types.ts';
import { arr, box, txt } from './dsl.ts';

/* ---------- shared diagrams ---------- */
const mgmtActivities: Diagram = {
  title: 'Management activities',
  w: 340,
  h: 225,
  items: [
    box(1, 110, 95, 120, 40, 'Project\nmanager', 'accent'),
    box(2, 5, 10, 100, 40, 'Project\nplanning'),
    box(2, 120, 10, 100, 40, 'Risk\nmanagement'),
    arr(2, [140, 95], [55, 50]),
    arr(2, [170, 95], [170, 50]),
    box(3, 235, 10, 100, 40, 'People\nmanagement'),
    arr(3, [200, 95], [285, 50]),
    box(4, 40, 180, 120, 40, 'Reporting'),
    box(4, 180, 180, 120, 40, 'Proposal\nwriting'),
    arr(4, [150, 135], [100, 180]),
    arr(4, [190, 135], [240, 180]),
  ],
  steps: [
    'Draw a box "Project manager" in the middle.',
    'Above it draw "Project planning" and "Risk management", with arrows from the manager.',
    'Add "People management" at the top right.',
    'Below draw "Reporting" and "Proposal writing", with arrows from the manager.',
  ],
};

const riskProcess: Diagram = {
  title: 'The risk management process',
  w: 340,
  h: 200,
  items: [
    box(1, 10, 20, 150, 40, 'Risk identification', 'accent'),
    txt(1, 85, 76, 'list of possible risks', { size: 11 }),
    box(2, 180, 20, 150, 40, 'Risk analysis'),
    arr(2, [160, 40], [180, 40]),
    txt(2, 250, 76, 'prioritised risk list', { size: 11 }),
    box(3, 180, 110, 150, 40, 'Risk planning'),
    arr(3, [322, 60], [322, 110]),
    txt(3, 255, 166, 'avoid / minimise /', { size: 11 }),
    txt(3, 255, 180, 'contingency plans', { size: 11 }),
    box(4, 10, 110, 150, 40, 'Risk monitoring'),
    arr(4, [180, 130], [160, 130]),
    txt(4, 85, 166, 'risk assessment', { size: 11 }),
    arr(5, [18, 110], [18, 60], { dash: true }),
    txt(5, 85, 196, 'repeat through the project', { size: 11 }),
  ],
  steps: [
    'Box 1: Risk identification. Under it write its output: list of possible risks.',
    'Arrow right to Risk analysis. Output: prioritised risk list (probability and effect).',
    'Arrow down to Risk planning. Output: avoidance, minimisation and contingency plans.',
    'Arrow left to Risk monitoring. Output: risk assessment.',
    'Dashed arrow back up to identification: the process repeats all through the project.',
  ],
};

const planningStages: Diagram = {
  title: 'When planning happens',
  w: 340,
  h: 150,
  items: [
    box(1, 5, 30, 100, 46, 'Proposal\nstage', 'accent'),
    txt(1, 55, 94, 'bid for contract', { size: 11 }),
    box(2, 120, 30, 100, 46, 'Project\nstartup'),
    arr(2, [105, 53], [120, 53]),
    txt(2, 170, 94, 'who does what', { size: 11 }),
    box(3, 235, 30, 100, 46, 'During the\nproject'),
    arr(3, [220, 53], [235, 53]),
    txt(3, 285, 94, 'update the plan', { size: 11 }),
    txt(4, 170, 134, 'The plan grows as knowledge grows', { bold: true, size: 12 }),
  ],
  steps: [
    'Box 1: Proposal stage. Plan just enough to bid for the contract and set a price.',
    'Box 2: Project startup. Decide who works on what, split the work, set milestones.',
    'Box 3: During the project. Change the plan as you learn more.',
    'Write under it: the plan grows as knowledge grows.',
  ],
};

const pricing: Diagram = {
  title: 'From cost to price',
  w: 340,
  h: 210,
  items: [
    box(1, 10, 130, 100, 46, 'Cost\nestimate', 'accent'),
    txt(1, 60, 194, 'effort, hw/sw, travel', { size: 11 }),
    box(2, 230, 130, 100, 46, 'Price', 'soft'),
    arr(2, [110, 153], [230, 153]),
    box(3, 100, 4, 140, 82, 'Market opportunity\nCost uncertainty\nContract terms\nReq. volatility\nFinancial health'),
    arr(3, [170, 86], [170, 150], { dash: true }),
    txt(4, 280, 194, 'pricing to win?', { size: 11 }),
  ],
  steps: [
    'Box on the left: Cost estimate. Write under it what it includes: effort, hardware/software, travel and training.',
    'Box on the right: Price. Arrow from cost to price.',
    'Above, a box with the five factors. Dashed arrow down: they push the price up or down.',
    'Under Price write "pricing to win?": price set by what the customer will pay.',
  ],
};

const planningProcess: Diagram = {
  title: 'The project planning process',
  w: 340,
  h: 240,
  items: [
    box(1, 20, 6, 180, 36, 'Identify constraints\nand risks', 'accent'),
    arr(2, [110, 42], [110, 54]),
    box(2, 20, 54, 180, 36, 'Define milestones\nand deliverables'),
    arr(3, [110, 90], [110, 102]),
    box(3, 20, 102, 180, 36, 'Define project schedule'),
    arr(4, [110, 138], [110, 150]),
    box(4, 20, 150, 180, 36, 'Do the work'),
    arr(4, [110, 186], [110, 198]),
    box(4, 20, 198, 180, 36, 'Monitor progress\nagainst the plan'),
    arr(5, [200, 216], [200, 120], { dash: true, via: [[250, 216], [250, 120]] }),
    txt(5, 258, 160, 'problems?', { anchor: 'start', size: 11 }),
    txt(5, 258, 174, 'replan', { anchor: 'start', size: 11 }),
  ],
  steps: [
    'Top box: identify the constraints (deadline, staff, budget) and the risks.',
    'Define milestones and deliverables.',
    'Define the project schedule.',
    'Do the work, then monitor progress against the plan.',
    'Dashed arrow back to the schedule: if problems arise, take action and replan.',
  ],
};

const scheduling: Diagram = {
  title: 'Activity network and bar chart',
  w: 340,
  h: 250,
  items: [
    box(1, 10, 40, 60, 36, 'T1 5d', 'accent'),
    box(1, 110, 6, 70, 36, 'T2 10d', 'accent'),
    box(1, 110, 66, 70, 36, 'T3 4d'),
    box(1, 220, 40, 60, 36, 'T4 3d', 'accent'),
    arr(2, [70, 58], [110, 24]),
    arr(2, [70, 58], [110, 84]),
    arr(2, [180, 24], [220, 58]),
    arr(2, [180, 84], [220, 58]),
    txt(3, 170, 122, 'Critical path T1-T2-T4 = 18 days', { bold: true, size: 12 }),
    arr(4, [50, 232], [330, 232], { head: 'none' }),
    txt(4, 50, 246, '0', { size: 11 }),
    txt(4, 125, 246, '5', { size: 11 }),
    txt(4, 275, 246, '15', { size: 11 }),
    txt(4, 320, 246, '18', { size: 11 }),
    txt(5, 30, 152, 'T1', { size: 11 }),
    box(5, 50, 142, 75, 14, '', 'accent'),
    txt(5, 30, 174, 'T2', { size: 11 }),
    box(5, 125, 164, 150, 14, '', 'accent'),
    txt(5, 30, 196, 'T3', { size: 11 }),
    box(5, 125, 186, 60, 14, '', 'soft'),
    txt(5, 30, 218, 'T4', { size: 11 }),
    box(5, 275, 208, 45, 14, '', 'accent'),
  ],
  steps: [
    'Draw four task boxes with durations: T1 5 days, T2 10 days, T3 4 days, T4 3 days.',
    'Draw dependency arrows: T2 and T3 need T1; T4 needs both T2 and T3.',
    'Find the longest path: T1-T2-T4 = 18 days. This is the critical path. Shade it.',
    'For the bar chart, draw a time line from day 0 to day 18.',
    'Draw one bar per task from its start day to its end day. T3 ends on day 9 but T4 starts on day 15, so T3 has 6 days of slack.',
  ],
};

const estimation: Diagram = {
  title: 'Estimation techniques and COCOMO II',
  w: 340,
  h: 245,
  items: [
    box(1, 95, 4, 150, 30, 'Estimation techniques', 'accent'),
    box(2, 5, 60, 150, 40, 'Experience-based\n(expert judgement)'),
    box(2, 185, 60, 150, 40, 'Algorithmic cost\nmodeling'),
    arr(2, [170, 34], [80, 60]),
    arr(2, [170, 34], [260, 60]),
    txt(3, 80, 120, 'compare with past projects', { size: 11 }),
    txt(3, 260, 120, 'Effort = A × Size^B × M', { bold: true, size: 12 }),
    txt(4, 170, 148, 'COCOMO II submodels', { bold: true, size: 12 }),
    box(4, 7, 156, 78, 36, 'Application\ncomposition', 'soft'),
    box(4, 90, 156, 78, 36, 'Early\ndesign', 'soft'),
    box(4, 173, 156, 78, 36, 'Reuse', 'soft'),
    box(4, 256, 156, 78, 36, 'Post-\narchitecture', 'soft'),
    txt(5, 170, 214, 'Early design: A = 2.94, B = 1.1 to 1.24', { size: 11 }),
    txt(5, 170, 232, 'M = product of cost drivers', { size: 11 }),
  ],
  steps: [
    'Top box: Estimation techniques.',
    'Two branches: Experience-based (expert judgement) and Algorithmic cost modeling.',
    'Under them write: compare with past projects, and the formula Effort = A × Size^B × M.',
    'Write "COCOMO II submodels" and draw four boxes: Application composition, Early design, Reuse, Post-architecture.',
    'At the bottom write the early design values: A = 2.94, B between 1.1 and 1.24, M = product of cost drivers.',
  ],
};

const qualityMgmt: Diagram = {
  title: 'Quality management and development',
  w: 340,
  h: 230,
  items: [
    box(1, 10, 10, 320, 30, 'Software development process', 'soft'),
    box(1, 25, 56, 50, 30, 'D1'),
    box(1, 105, 56, 50, 30, 'D2'),
    box(1, 185, 56, 50, 30, 'D3'),
    box(1, 265, 56, 50, 30, 'D4'),
    arr(2, [75, 71], [105, 71]),
    arr(2, [155, 71], [185, 71]),
    arr(2, [235, 71], [265, 71]),
    box(3, 10, 124, 320, 30, 'Quality management process', 'accent'),
    arr(3, [50, 86], [50, 124], { dash: true }),
    arr(3, [130, 86], [130, 124], { dash: true }),
    arr(3, [210, 86], [210, 124], { dash: true }),
    arr(3, [290, 86], [290, 124], { dash: true }),
    box(4, 5, 184, 100, 40, 'Standards and\nprocedures'),
    box(4, 120, 184, 100, 40, 'Quality plan'),
    box(4, 235, 184, 100, 40, 'Quality review\nreports'),
    arr(4, [55, 154], [55, 184]),
    arr(4, [170, 154], [170, 184]),
    arr(4, [285, 154], [285, 184]),
  ],
  steps: [
    'Top: a long box "Software development process" with deliverables D1 to D4 under it.',
    'Arrows between the deliverables: each stage produces one.',
    'Below: "Quality management process". Dashed arrows: every deliverable is checked by the quality team.',
    'Bottom: what the quality team uses and produces: standards and procedures, quality plan, quality review reports.',
  ],
};

const standards: Diagram = {
  title: 'Software standards',
  w: 340,
  h: 225,
  items: [
    box(1, 95, 6, 150, 30, 'Software standards', 'accent'),
    box(2, 5, 60, 150, 36, 'Product standards'),
    box(2, 185, 60, 150, 36, 'Process standards'),
    arr(2, [170, 36], [80, 60]),
    arr(2, [170, 36], [260, 60]),
    txt(3, 80, 116, 'Document structure', { size: 11 }),
    txt(3, 80, 132, 'Coding style', { size: 11 }),
    txt(3, 80, 148, 'Change request form', { size: 11 }),
    txt(3, 260, 116, 'How to run a design review', { size: 11 }),
    txt(3, 260, 132, 'Version release process', { size: 11 }),
    txt(3, 260, 148, 'Change control process', { size: 11 }),
    box(4, 70, 176, 200, 40, 'ISO 9001 quality\nmanagement framework', 'soft'),
    arr(4, [80, 156], [130, 176]),
    arr(4, [260, 156], [210, 176]),
  ],
  steps: [
    'Top box: Software standards.',
    'Two branches: Product standards (what you make) and Process standards (how you make it).',
    'Write two or three examples under each.',
    'At the bottom: ISO 9001, the general framework a company uses to build its own standards.',
  ],
};

const reviewProcess: Diagram = {
  title: 'The software review process',
  w: 340,
  h: 200,
  items: [
    box(1, 5, 20, 100, 46, 'Pre-review\nactivities', 'accent'),
    txt(1, 55, 84, 'plan, share docs', { size: 11 }),
    box(2, 120, 20, 100, 46, 'Review\nmeeting'),
    arr(2, [105, 43], [120, 43]),
    txt(2, 170, 84, 'walk through, note', { size: 11 }),
    txt(2, 170, 98, 'problems', { size: 11 }),
    box(3, 235, 20, 100, 46, 'Post-review\nactivities'),
    arr(3, [220, 43], [235, 43]),
    txt(3, 285, 84, 'fix, check fixes', { size: 11 }),
    box(4, 55, 128, 230, 54, 'Inspection checklist:\nData, control, I/O faults\nInterface, storage, exception', 'soft'),
  ],
  steps: [
    'Box 1: Pre-review activities: plan the review, pick the team, send documents to read before.',
    'Box 2: Review meeting: the author walks the team through the work; problems are recorded.',
    'Box 3: Post-review activities: fix the problems and check the fixes.',
    'Below: the inspection checklist of fault classes: data, control, input/output, interface, storage management, exception management.',
  ],
};

const metrics: Diagram = {
  title: 'Control and predictor metrics',
  w: 340,
  h: 225,
  items: [
    box(1, 10, 10, 140, 36, 'Software process', 'soft'),
    box(1, 190, 10, 140, 36, 'Software product', 'soft'),
    box(2, 10, 80, 140, 40, 'Control metrics\n(effort, time)'),
    arr(2, [80, 46], [80, 80]),
    box(3, 190, 80, 140, 40, 'Predictor metrics\n(fan-in, complexity)'),
    arr(3, [260, 46], [260, 80]),
    box(4, 85, 160, 170, 36, 'Management decisions', 'accent'),
    arr(4, [80, 120], [140, 160]),
    arr(4, [260, 120], [200, 160]),
    txt(5, 170, 216, 'CK suite: WMC, DIT, NOC, CBO, RFC, LCOM', { size: 11 }),
  ],
  steps: [
    'Top: two boxes, Software process and Software product.',
    'Under the process: Control metrics, e.g. effort and time to fix defects.',
    'Under the product: Predictor metrics, e.g. fan-in and cyclomatic complexity.',
    'Both feed "Management decisions".',
    'At the bottom note the CK object-oriented metrics: WMC, DIT, NOC, CBO, RFC, LCOM.',
  ],
};

/* ---------- the unit ---------- */
const unit5: Unit = {
  n: 5,
  title: 'Project management and quality',
  short: 'Management',
  topics: [
    /* ===== 1 ===== */
    {
      id: 'u5-mgmt',
      syllabus: 'Management activities',
      title: 'Management activities',
      idea: 'A project manager makes sure software is delivered on time, within budget, meeting expectations, with a happy team.',
      importance: 2,
      reel: {
        scene: 'diagram',
        recap: 'Five jobs: planning, risk management, people management, reporting, proposal writing.',
        lines: [
          { s: 'T', x: 'confused', t: 'Project manager? Is that the person who just shouts deadline every morning?' },
          { s: 'C', x: 'explaining', t: 'No. [1]A project manager keeps the project on time, on budget, and the team happy.' },
          { s: 'C', x: 'explaining', t: '[2]First, project planning and risk management. Plan the work, and spot trouble early.' },
          { s: 'C', x: 'explaining', t: '[3]Then people management. Pick the team and keep them motivated.' },
          { s: 'C', x: 'explaining', t: '[4]Finally, reporting to the client, and writing the proposal that wins the contract.' },
          { s: 'T', x: 'thinking', t: 'So for an IRCTC booking app, the manager plans, watches risks, and reports every week?' },
          { s: 'C', x: 'happy', t: 'Exactly. And software is invisible, so tracking progress is extra hard.' },
        ],
      },
      points: [
        { k: 'Project management', t: 'Making sure software is delivered on time and on budget, and meets the needs of the people who pay for it.' },
        { k: 'Success criteria', t: 'Deliver on time, keep costs within budget, deliver software that meets the customer\'s expectations, keep a well-working team.' },
        { k: 'Why software is harder', t: 'The product is intangible (you cannot see progress), large projects are often one-off, and processes vary between companies.' },
        { k: 'Project planning', t: 'Plan, estimate and schedule the work, give tasks to people and check progress against the plan.' },
        { k: 'Risk management', t: 'Find risks that may hurt the project and act early to avoid them or reduce their effect.' },
        { k: 'People management', t: 'Choose the team, motivate people and help them work well together.' },
        { k: 'Reporting', t: 'Tell customers and senior managers about progress, at the right level of detail for each.' },
        { k: 'Proposal writing', t: 'Write a proposal to win the contract: objectives, how the work will be done, cost and schedule.' },
      ],
      diagram: mgmtActivities,
      trick: 'Manager\'s five jobs = "PRPRP": Planning, Risk, People, Reporting, Proposal.',
      mistake: 'Listing only planning. Sommerville lists five activities; also say why software projects are harder (intangible, one-off, varied processes).',
      quiz: [
        {
          "q": "Which of these is NOT one of the management activities Sommerville lists?",
          "options": [
            "Proposal writing",
            "Reporting",
            "Writing all the source code",
            "Risk management"
          ],
          "a": 2,
          "why": "The five activities are project planning, risk management, people management, reporting and proposal writing. Coding is the developers' job."
        },
        {
          "q": "Why is software project management harder than managing a bridge project?",
          "options": [
            "Software is cheaper",
            "The product is intangible, so progress cannot be seen",
            "Software teams are smaller",
            "There are no deadlines"
          ],
          "a": 1,
          "why": "Software is intangible; managers rely on others' documents to judge progress."
        },
        {
          "q": "The manager of an IRCTC-style app sends a weekly progress summary to the client and to senior managers. Which activity is this?",
          "options": [
            "People management",
            "Proposal writing",
            "Reporting"
          ],
          "a": 2,
          "why": "Reporting means telling customers and managers about progress at the right level of detail."
        }
      ],
      cards: [
        {
          "front": "Five management activities?",
          "back": "Project planning, risk management, people management, reporting, proposal writing."
        },
        {
          "front": "Success criteria of a software project?",
          "back": "Deliver on time, within budget, meeting customer expectations, with a well-working team."
        },
        {
          "front": "Three reasons software management is different?",
          "back": "The product is intangible, large projects are often one-off, and processes vary between companies."
        }
      ],
      questions: [
        {
          id: 'u5-q-mgmt',
          q: 'What are the main activities of a software project manager? Why is software project management harder than other engineering management?',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Software project management makes sure the software is delivered on time, within budget and to the customer\'s expectations, with a team that works well together.',
            diagram: mgmtActivities,
            points: [
              { k: 'Project planning', t: 'Estimate, schedule and assign work, then track progress against the plan.' },
              { k: 'Risk management', t: 'Identify risks, judge them and prepare plans to avoid or reduce them.' },
              { k: 'People management', t: 'Pick team members, keep them motivated and build good teamwork.' },
              { k: 'Reporting', t: 'Report progress to the customer and to company managers.' },
              { k: 'Proposal writing', t: 'Write the bid: aims, approach, cost and schedule, to win the work.' },
              { k: 'Why harder', t: 'Software is intangible, big projects are often one-off, and each company\'s process is different, so past experience helps less.' },
            ],
            example: 'For an IRCTC-style booking app, the manager plans sprints, watches the risk of the payment gateway failing, keeps the team motivated, reports weekly to the client and first wrote the proposal that won the contract.',
            conclusion: 'A project manager plans, controls risks, leads people, reports and writes proposals, all for a product nobody can see until it runs.',
          },
          marking: ['Definition / success criteria', 'Names the five activities', 'Short explanation of each', 'Why software management is different', 'Example'],
        },
      ],
    },

    /* ===== 2 ===== */
    {
      id: 'u5-risk',
      syllabus: 'Risk management',
      title: 'Risk management',
      idea: 'Spot what can go wrong, judge how likely and how bad it is, plan for it, and keep watching.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Identify, analyse, plan, monitor, repeat. Strategies: avoid, minimise, contingency.',
        lines: [
          { s: 'T', x: 'shocked', t: 'Our food delivery app crashed on launch day. Could we have seen it coming?' },
          { s: 'C', x: 'explaining', t: 'Yes, with risk management. [1]First, risk identification. List everything that can go wrong.' },
          { s: 'C', x: 'explaining', t: '[2]Next, risk analysis. Judge each risk\'s probability, and how serious its effect is.' },
          { s: 'C', x: 'explaining', t: '[3]Then risk planning. Avoid it, minimise it, or keep a contingency plan ready.' },
          { s: 'C', x: 'explaining', t: '[4]And risk monitoring. Check every risk again at each progress meeting.' },
          { s: 'T', x: 'thinking', t: 'So if our best developer might leave, we pair her with others right now?' },
          { s: 'C', x: 'happy', t: 'Correct, that is minimisation. [5]And the whole cycle repeats until the project ends.' },
        ],
      },
      points: [
        { k: 'Risk', t: 'Something that may go wrong and hurt the schedule, the quality of the software or the business.' },
        { k: 'Project risks', t: 'Affect the schedule or resources. Example: an experienced developer leaves.' },
        { k: 'Product risks', t: 'Affect the quality or performance of the software. Example: a bought component does not work as expected.' },
        { k: 'Business risks', t: 'Affect the company. Example: a competitor releases a similar product first.' },
        { k: 'Risk identification', t: 'List possible risks by type: estimation, organizational, people, requirements, technology, tools. Use a checklist and brainstorming.' },
        { k: 'Risk analysis', t: 'Judge probability (very low <10%, low 10–25%, moderate 25–50%, high 50–75%, very high >75%) and effect (catastrophic, serious, tolerable, insignificant).' },
        { k: 'Risk planning', t: 'Avoidance strategies (lower the chance), minimisation strategies (lower the impact) and contingency plans (what to do if it happens).' },
        { k: 'Risk monitoring', t: 'Check risks regularly, look for warning signs, and update the plans. Discuss key risks at progress meetings.' },
      ],
      diagram: riskProcess,
      trick: 'Process = "I Am Planning Monitoring": Identify, Analyse, Plan, Monitor. Strategies = "A-M-C": Avoid, Minimise, Contingency.',
      mistake: 'Mixing up the three risk categories, or forgetting the outputs of each stage. Also, analysis needs BOTH probability and effect.',
      quiz: [
        {
          "q": "\"A competitor releases a similar food delivery app first.\" What kind of risk is this?",
          "options": [
            "Project risk",
            "Business risk",
            "Product risk"
          ],
          "a": 1,
          "why": "Business risks affect the organization developing or buying the software."
        },
        {
          "q": "What is the correct order of the risk management process?",
          "options": [
            "Analysis, identification, monitoring, planning",
            "Identification, planning, analysis, monitoring",
            "Identification, analysis, planning, monitoring",
            "Planning, identification, analysis, monitoring"
          ],
          "a": 2,
          "why": "Identify, analyse, plan, then monitor, and repeat."
        },
        {
          "q": "The team pairs every developer with another so the project survives if one leaves. Which strategy is this?",
          "options": [
            "Minimisation strategy",
            "Avoidance strategy",
            "Contingency plan",
            "Risk identification"
          ],
          "a": 0,
          "why": "It reduces the impact of the risk if it happens, so it is minimisation."
        }
      ],
      cards: [
        {
          "front": "Three categories of risk?",
          "back": "Project risks (schedule, resources), product risks (quality, performance), business risks (the organization)."
        },
        {
          "front": "Four stages of risk management?",
          "back": "Risk identification, risk analysis, risk planning, risk monitoring."
        },
        {
          "front": "Three kinds of risk strategy?",
          "back": "Avoidance (lower the chance), minimisation (lower the impact), contingency plans (what to do if it happens)."
        }
      ],
      questions: [
        {
          id: 'u5-q-risk-process',
          q: 'Explain the Risk management process with a neat diagram.',
          marks: 5,
          tag: 'cie',
          paper: 'CIE 2',
          answer: {
            definition: 'Risk management means finding risks that could affect the project schedule, the software quality or the business, and taking action early to avoid them or reduce their effect. It is an iterative process that runs through the whole project.',
            diagram: riskProcess,
            points: [
              { k: 'Risk identification', t: 'List possible project, product and business risks. Use the risk types: estimation, organizational, people, requirements, technology, tools. Output: a list of possible risks.' },
              { k: 'Risk analysis', t: 'For each risk judge the probability (very low to very high) and the effect (insignificant, tolerable, serious, catastrophic). Output: a prioritised list.' },
              { k: 'Risk planning', t: 'For key risks choose avoidance, minimisation or contingency strategies. Output: avoidance and contingency plans.' },
              { k: 'Risk monitoring', t: 'Regularly check whether each risk is becoming more or less likely and whether its effect has changed. Output: an updated risk assessment.' },
              { k: 'Iterative', t: 'New risks appear as the project goes on, so the four stages repeat; risks are reviewed at every progress meeting.' },
            ],
            example: 'For a food delivery app: risk "key Android developer leaves" (people, project risk, moderate, serious). Plan: pair developers so knowledge is shared (minimisation). Monitor: watch staff morale and job offers at weekly reviews.',
            conclusion: 'Risk management is a repeating cycle of identify, analyse, plan and monitor, so problems are handled before they become disasters.',
          },
          marking: ['Definition of risk / risk management', 'Diagram with four stages in order', 'Each stage explained with its output', 'Probability and effect scales or the three strategies', 'Example'],
        },
        {
          id: 'u5-q-library',
          q: 'Identify the possible risks in developing a library management system for a college. For each risk, state its type, probability and effect, and suggest a strategy to manage it.',
          marks: 5,
          tag: 'cie',
          paper: 'CIE 2',
          answer: {
            definition: 'A risk is an event that may hurt the schedule, the quality of the software or the organization. For the library management system (book issue/return, member records, fines, catalogue search, barcode scanning) we identify risks, analyse them and plan strategies.',
            table: {
              head: ['Risk', 'Type', 'Probability', 'Effect', 'Strategy'],
              rows: [
                ['Key developer leaves mid-project', 'People (project)', 'Moderate', 'Serious', 'Share knowledge by pairing; keep code and design documented'],
                ['Librarian keeps changing fine and issue rules', 'Requirements (project/product)', 'High', 'Tolerable', 'Trace requirements; keep rules configurable in a table'],
                ['Barcode/RFID scanner does not work with the software', 'Technology (product)', 'Low', 'Serious', 'Prototype the scanner link early; buy a tested device'],
                ['Database too slow for search over all books at peak time', 'Technology (product)', 'Moderate', 'Serious', 'Load test early; add indexes or a faster database'],
                ['Size and time underestimated', 'Estimation (project)', 'High', 'Tolerable', 'Add contingency time; reuse a ready catalogue module'],
                ['College cuts the budget', 'Organizational (business)', 'Low', 'Catastrophic', 'Show management the value (fewer lost books, less manual work)'],
              ],
            },
            points: [
              { k: 'Risk identification', t: 'Use the risk types (people, requirements, technology, estimation, organizational, tools) to list the library risks in the table.' },
              { k: 'Risk analysis', t: 'Give each risk a probability and an effect. High-probability or serious/catastrophic risks are handled first.' },
              { k: 'Risk planning', t: 'Avoidance (e.g. buy a tested scanner), minimisation (e.g. pair programming) and contingency plans (e.g. budget case for management).' },
              { k: 'Risk monitoring', t: 'Review the table at every progress meeting: is the librarian still changing rules? Are search times still fine?' },
            ],
            example: 'If the scanner fails in testing, the contingency plan is manual entry of the book accession number so the counter keeps working while the device is replaced.',
            conclusion: 'Listing library-specific risks with type, probability, effect and strategy lets the team act early, so the system is delivered on time and works at the issue counter.',
          },
          marking: ['At least four risks that fit the library system', 'Correct type for each risk', 'Probability and effect for each', 'Sensible strategy for each (avoid/minimise/contingency)', 'Mentions monitoring'],
        },
      ],
    },

    /* ===== 3 ===== */
    {
      id: 'u5-planning',
      syllabus: 'Project planning',
      title: 'Project planning',
      idea: 'Planning breaks the work into parts, gives them to people, predicts problems and is updated all through the project.',
      importance: 2,
      points: [
        { k: 'Project planning', t: 'Split the work into parts, assign them to team members, foresee problems and prepare solutions.' },
        { k: 'Proposal stage', t: 'Plan enough to bid for a contract: decide if there are enough resources and what price to quote.' },
        { k: 'Startup phase', t: 'Decide who works on the project, how work is split into increments and how resources are used.' },
        { k: 'Throughout the project', t: 'Change the plan regularly as you learn more about the software and its delivery.' },
        { k: 'Uses of the plan', t: 'Tells the team what to do, and lets the manager check progress and spot slippage.' },
        { k: 'Two styles', t: 'Plan-driven: detailed plan made at the start. Agile: plan in short increments, only the next part in detail.' },
      ],
      diagram: planningStages,
      trick: 'Plan three times: "Bid, Begin, Between" (proposal, startup, during the project).',
      mistake: 'Treating the plan as a one-time document. Sommerville stresses that the plan changes as the project goes on.',
      quiz: [
        {
          "q": "At which stage is a plan made mainly to decide the price for a contract bid?",
          "options": [
            "Project startup",
            "Proposal stage",
            "During the project"
          ],
          "a": 1,
          "why": "At the proposal stage you plan just enough to bid and set a price."
        },
        {
          "q": "A college ERP plan was made in June. In August the team learns new needs. What should happen?",
          "options": [
            "Keep the June plan unchanged",
            "Stop the project",
            "Update the plan as knowledge grows",
            "Write a brand new proposal"
          ],
          "a": 2,
          "why": "Planning goes on throughout the project; the plan is updated regularly."
        },
        {
          "q": "Which is a main use of a project plan?",
          "options": [
            "Replacing the requirements document",
            "Letting the manager check progress against it",
            "Testing the code",
            "Choosing the programming language"
          ],
          "a": 1,
          "why": "The plan tells people what to do and lets the manager spot slippage."
        }
      ],
      cards: [
        {
          "front": "Three stages when planning happens?",
          "back": "Proposal stage, project startup phase, and periodically throughout the project."
        },
        {
          "front": "What does project planning involve?",
          "back": "Breaking work into parts, assigning them to people, and predicting problems with possible solutions."
        },
        {
          "front": "Plan-driven vs agile planning?",
          "back": "Plan-driven plans the whole project in detail at the start; agile plans in increments, only the next part in detail."
        }
      ],
      questions: [],
    },

    /* ===== 4 ===== */
    {
      id: 'u5-pricing',
      syllabus: 'Software pricing',
      title: 'Software pricing',
      idea: 'Price = cost + profit, but the real price is also shaped by market, contract, risk and the company\'s money situation.',
      importance: 2,
      points: [
        { k: 'Cost parts', t: 'Effort costs (paying engineers, the biggest part), hardware and software costs including maintenance, and travel and training costs.' },
        { k: 'Overheads', t: 'Effort costs also include company overheads: building, heating, lighting, networks, shared staff.' },
        { k: 'Market opportunity', t: 'A low price may be quoted to enter a new market segment and win later work.' },
        { k: 'Cost estimate uncertainty', t: 'If the estimate is unsure, a contingency is added and the price goes up.' },
        { k: 'Contractual terms', t: 'If the developer keeps the source code to reuse elsewhere, a lower price may be given.' },
        { k: 'Requirements volatility', t: 'If requirements are likely to change, a low price may be given to win the contract and higher prices charged for the changes.' },
        { k: 'Financial health', t: 'A company short of business may accept a lower profit, or even a loss, to keep staff busy.' },
        { k: 'Pricing to win', t: 'The price is set by what the customer is willing to pay; the features are then adjusted to fit that price.' },
      ],
      diagram: pricing,
      trick: 'Five pricing factors = "My Cat Can Read Faster": Market, Cost uncertainty, Contract terms, Requirements volatility, Financial health.',
      mistake: 'Writing "price = cost + profit" and stopping. The exam wants the factors that move the price and the idea of pricing to win.',
      quiz: [
        {
          "q": "Which is usually the largest part of software development cost?",
          "options": [
            "Hardware",
            "Travel",
            "Effort costs (paying engineers)",
            "Training"
          ],
          "a": 2,
          "why": "Effort costs, including overheads, dominate."
        },
        {
          "q": "A company quotes a low price for a hospital booking system because it will keep the code and sell it to other hospitals. Which factor is this?",
          "options": [
            "Contractual terms",
            "Financial health",
            "Cost estimate uncertainty"
          ],
          "a": 0,
          "why": "Keeping ownership of the source code lets the developer lower the price."
        },
        {
          "q": "What is \"pricing to win\"?",
          "options": [
            "Always charging the highest price",
            "Setting the price by what the customer will pay, then fitting features to it",
            "Adding 50% profit",
            "Pricing only after delivery"
          ],
          "a": 1,
          "why": "The price comes from the customer's budget; the scope is then agreed to match."
        }
      ],
      cards: [
        {
          "front": "Three parts of software cost?",
          "back": "Effort costs (with overheads), hardware and software costs, travel and training costs."
        },
        {
          "front": "Five factors that affect pricing?",
          "back": "Market opportunity, cost estimate uncertainty, contractual terms, requirements volatility, financial health."
        },
        {
          "front": "Requirements volatility and price?",
          "back": "If requirements may change, bid low to win, then charge more for the changes."
        }
      ],
      questions: [
        {
          id: 'u5-q-pricing',
          q: 'What factors affect software pricing? Explain "pricing to win".',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'The price of software is the cost of developing it plus profit, adjusted by business, organizational and economic factors.',
            diagram: pricing,
            points: [
              { k: 'Market opportunity', t: 'Quote low to enter a new market and win future contracts.' },
              { k: 'Cost estimate uncertainty', t: 'If unsure about cost, add a contingency on top of normal profit.' },
              { k: 'Contractual terms', t: 'If the developer keeps ownership of the code and can reuse it, the price can be lower.' },
              { k: 'Requirements volatility', t: 'If requirements may change, bid low to win, then charge for each change.' },
              { k: 'Financial health', t: 'A company that needs work may accept a smaller profit to survive a slow period.' },
              { k: 'Pricing to win', t: 'Price fixed by the customer\'s budget; the team then agrees what features can be built for that price.' },
            ],
            example: 'A start-up bids low to build a hospital booking system for one hospital chain, keeping the code rights so it can sell the same product to other hospitals.',
            conclusion: 'Price is not just cost plus profit; market, contract, risk and the company\'s own situation all move it.',
          },
          marking: ['Cost parts / definition', 'At least four factors explained', 'Pricing to win explained', 'Example'],
        },
      ],
    },

    /* ===== 5 ===== */
    {
      id: 'u5-plandriven',
      syllabus: 'Plan-driven development',
      title: 'Plan-driven development and the project plan',
      idea: 'Plan the whole project in detail at the start, write it in a project plan, and track progress against it.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Constraints, milestones, schedule, work, monitor, replan. Know the seven plan sections.',
        lines: [
          { s: 'T', x: 'confused', t: 'Why plan everything before writing even one line of code?' },
          { s: 'C', x: 'explaining', t: 'Big projects need a map. [1]First identify constraints and risks, like deadline, budget and staff.' },
          { s: 'C', x: 'explaining', t: '[2]Then define milestones and deliverables. [3]Then build the project schedule.' },
          { s: 'C', x: 'explaining', t: '[4]Now do the work, and monitor progress against the plan.' },
          { s: 'T', x: 'thinking', t: 'And when things go wrong? Because they always do.' },
          { s: 'C', x: 'explaining', t: '[5]Then you replan. The plan has sections: introduction, organization, risks, resources, work breakdown, schedule, and monitoring.' },
          { s: 'T', x: 'happy', t: 'So our college ERP plan is a living map, not a dead file!' },
        ],
      },
      points: [
        { k: 'Plan-driven development', t: 'The development process is planned in detail at the start; the plan is used to manage the project.' },
        { k: 'For and against', t: 'For: good for large projects, organizational issues and staff planning are handled early. Against: many early decisions are changed later, causing rework.' },
        { k: 'Plan sections', t: 'Introduction, project organization, risk analysis, hardware and software resource requirements, work breakdown, project schedule, monitoring and reporting mechanisms.' },
        { k: 'Work breakdown', t: 'Split the project into activities and name the milestones and deliverables of each.' },
        { k: 'Supplementary plans', t: 'Configuration management plan, deployment plan, maintenance plan, quality plan, validation plan.' },
        { k: 'Planning process', t: 'Identify constraints and risks, define milestones and deliverables, make the schedule, do the work, monitor progress, replan when problems arise.' },
        { k: 'Realistic planning', t: 'Plan with realistic, not optimistic, assumptions; problems always appear, so leave contingency in the plan.' },
      ],
      diagram: planningProcess,
      trick: 'Plan sections: "I Organise Risky Hardware, Work, Schedule, Monitoring" = Introduction, Organization, Risk, Hardware/software, Work breakdown, Schedule, Monitoring.',
      mistake: 'Writing a generic plan without sections. Name all seven sections of the project plan in order.',
      quiz: [
        {
          "q": "Which of these is a section of a project plan?",
          "options": [
            "Work breakdown",
            "Source code listing",
            "User manual",
            "Test results"
          ],
          "a": 0,
          "why": "Plan sections: introduction, organization, risk analysis, resource requirements, work breakdown, schedule, monitoring and reporting."
        },
        {
          "q": "Which is a supplementary plan, not a main plan section?",
          "options": [
            "Risk analysis",
            "Configuration management plan",
            "Project schedule",
            "Project organization"
          ],
          "a": 1,
          "why": "Supplementary plans: configuration management, deployment, maintenance, quality and validation plans."
        },
        {
          "q": "A main argument AGAINST plan-driven development is:",
          "options": [
            "It ignores risks",
            "Many early decisions change later, so work is redone",
            "It has no milestones",
            "It cannot be used for big projects"
          ],
          "a": 1,
          "why": "Early decisions often must be revised when the environment changes."
        }
      ],
      cards: [
        {
          "front": "Seven sections of a project plan?",
          "back": "Introduction, project organization, risk analysis, hardware and software resource requirements, work breakdown, project schedule, monitoring and reporting mechanisms."
        },
        {
          "front": "Steps of the planning process?",
          "back": "Identify constraints and risks, define milestones and deliverables, define schedule, do the work, monitor progress, replan when problems arise."
        },
        {
          "front": "Five supplementary plans?",
          "back": "Configuration management, deployment, maintenance, quality, validation plans."
        }
      ],
      questions: [
        {
          id: 'u5-q-project-plan',
          q: 'What is plan-driven development? Explain the sections of a project plan.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'In plan-driven development the whole development process is planned in detail at the start. The project plan records the work, the people, the schedule and the risks, and progress is measured against it.',
            points: [
              { k: 'Introduction and organization', t: 'Objectives of the project and its constraints (budget, time); then the team structure and the roles of the people.' },
              { k: 'Risk analysis', t: 'The possible risks, their probability and the strategies to reduce them.' },
              { k: 'Resource requirements', t: 'Hardware and software needed, with estimated costs and when they must be bought.' },
              { k: 'Work breakdown', t: 'The project split into activities, with milestones and deliverables for each.' },
              { k: 'Project schedule', t: 'Dependencies between activities, time to reach each milestone and staff allocation.' },
              { k: 'Monitoring and reporting', t: 'Which reports are produced, when, and how progress is checked.' },
            ],
            example: 'A college ERP project plan lists objectives (online fees, attendance, marks), team (4 developers, 1 tester), risks (staff leave), servers needed, work packages per module, a Gantt chart and monthly progress reports to the principal.',
            conclusion: 'The project plan is the manager\'s map for a plan-driven project; it is also updated as the project goes on.',
          },
          marking: ['Definition of plan-driven development', 'Names the plan sections', 'Explains each section briefly', 'Example'],
        },
      ],
    },

    /* ===== 6 ===== */
    {
      id: 'u5-schedule',
      syllabus: 'Project scheduling',
      title: 'Project scheduling',
      idea: 'Split the project into tasks, estimate their time, find their order and show it as an activity network and a bar chart.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Activity network gives order and the critical path, the longest path. Bar chart gives time.',
        lines: [
          { s: 'T', x: 'confused', t: 'Four tasks, eighteen days. How do I know which task can never be late?' },
          { s: 'C', x: 'explaining', t: '[1]Write each task with its days: five, ten, four and three.' },
          { s: 'C', x: 'explaining', t: '[2]Draw arrows for dependencies. Design and test plan both wait for requirements.' },
          { s: 'C', x: 'explaining', t: '[3]The longest path is the critical path. Here, eighteen days. Delay it, and the whole project is late.' },
          { s: 'C', x: 'explaining', t: '[4]For a bar chart, draw a time line. [5]Then one bar per task. The test plan has six days of slack.' },
          { s: 'T', x: 'thinking', t: 'So for our exam portal, I watch critical tasks closely?' },
          { s: 'C', x: 'happy', t: 'Yes. The network shows order, the bar chart shows time.' },
        ],
      },
      points: [
        { k: 'Project scheduling', t: 'Deciding how the work is split into separate tasks and when and how each task is done.' },
        { k: 'Task details', t: 'Each task has a duration (calendar days), an effort estimate (person-days), a deadline and a defined endpoint.' },
        { k: 'Milestones', t: 'Points in the schedule where progress is checked, e.g. design handed over for review.' },
        { k: 'Deliverables', t: 'Work products given to the customer, e.g. requirements document or a working release.' },
        { k: 'Dependencies', t: 'Some tasks must wait for others to finish; some can run in parallel.' },
        { k: 'Activity network', t: 'A graph of tasks and their dependencies; used to find the critical path.' },
        { k: 'Critical path', t: 'The longest chain of dependent tasks. It gives the shortest possible project time; any delay on it delays the whole project. Other tasks have slack.' },
        { k: 'Bar chart (Gantt chart)', t: 'Time runs left to right; each task is a bar from its start date to its end date. Staff allocation charts show who works on what and when.' },
        { k: 'Realism', t: 'Estimate as if nothing goes wrong, then add contingency for expected and unexpected problems. Adding people late does not speed up a late project.' },
      ],
      diagram: scheduling,
      trick: 'Network shows ORDER, bar chart shows TIME. Critical path = the longest road; walk it slower and you arrive late.',
      mistake: 'Calling the critical path the shortest path. It is the LONGEST path through the network, and it gives the minimum project duration.',
      quiz: [
        {
          "q": "What is the critical path in an activity network?",
          "options": [
            "The shortest path",
            "The longest path of dependent tasks",
            "The path with most people",
            "The first task"
          ],
          "a": 1,
          "why": "The longest path sets the minimum project time; delays on it delay the project."
        },
        {
          "q": "Tasks: A 5 days, then B 10 days and C 4 days in parallel, then D 3 days. Total project time?",
          "options": [
            "22 days",
            "12 days",
            "18 days",
            "14 days"
          ],
          "a": 2,
          "why": "Longest path A-B-D = 5 + 10 + 3 = 18 days."
        },
        {
          "q": "In the same project, how much slack does C have?",
          "options": [
            "6 days",
            "0 days",
            "4 days"
          ],
          "a": 0,
          "why": "C ends on day 9, D starts on day 15, so C can slip 6 days."
        }
      ],
      cards: [
        {
          "front": "Milestone vs deliverable?",
          "back": "A milestone is a checkpoint to assess progress; a deliverable is a work product given to the customer."
        },
        {
          "front": "Activity network vs bar chart?",
          "back": "Activity network shows tasks and their dependencies (and critical path); bar (Gantt) chart shows each task against a timeline."
        },
        {
          "front": "Four details of each scheduled task?",
          "back": "Duration in calendar days, effort in person-days, a deadline, and a defined endpoint."
        }
      ],
      questions: [
        {
          id: 'u5-q-schedule',
          q: 'Explain project scheduling. With an example, show how an activity network and a bar chart are used, and explain the critical path.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'Project scheduling is deciding how the project work is split into tasks, how long each takes, in which order they run and who does them. Schedules are shown as activity networks and bar (Gantt) charts.',
            diagram: scheduling,
            table: {
              head: ['Task', 'Duration', 'Depends on'],
              rows: [
                ['T1 Requirements', '5 days', '-'],
                ['T2 Design and code', '10 days', 'T1'],
                ['T3 Write test plan', '4 days', 'T1'],
                ['T4 System testing', '3 days', 'T2, T3'],
              ],
            },
            points: [
              { k: 'Identify tasks', t: 'Break the work into tasks, each with a duration, effort, deadline and endpoint.' },
              { k: 'Milestones and deliverables', t: 'Milestones are checkpoints of progress; deliverables are outputs given to the customer.' },
              { k: 'Dependencies', t: 'Find which tasks must wait for others; tasks without dependency run in parallel (T2 and T3).' },
              { k: 'Activity network', t: 'Draw tasks as nodes and dependencies as arrows; this shows the order of work.' },
              { k: 'Critical path', t: 'The longest path: T1-T2-T4 = 5 + 10 + 3 = 18 days. Any delay on it delays the project.' },
              { k: 'Slack', t: 'T3 ends on day 9 but T4 starts on day 15, so T3 can slip 6 days without delaying the project.' },
              { k: 'Bar chart', t: 'A Gantt chart draws each task as a bar against a time line, so managers see at a glance what runs when.' },
            ],
            example: 'For an exam portal release: requirements (5 d), design and code (10 d), test plan (4 d) in parallel, then system testing (3 d). The manager watches the critical tasks most closely.',
            conclusion: 'An activity network gives the order and the critical path; a bar chart gives the timeline; together they help the manager deliver on time.',
          },
          marking: ['Definition of scheduling', 'Milestones and deliverables', 'Activity network drawn correctly', 'Critical path found and explained', 'Bar chart drawn', 'Slack or dependency explained', 'Example'],
        },
      ],
    },

    /* ===== 7 ===== */
    {
      id: 'u5-estimation',
      syllabus: 'Estimation techniques',
      title: 'Estimation techniques and COCOMO II',
      idea: 'Estimate effort from experience or from a formula: Effort = A × Size^B × M. COCOMO II is the best-known formula model.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Effort = A × Size^B × M. COCOMO II: application composition, early design, reuse, post-architecture.',
        lines: [
          { s: 'T', x: 'confused', t: 'How do we guess the cost of software before it exists?' },
          { s: 'C', x: 'explaining', t: '[1]Two techniques. [2]Expert judgement, or algorithmic cost modeling with a formula.' },
          { s: 'C', x: 'explaining', t: '[3]The formula. Effort equals A, times size to the power B, times M.' },
          { s: 'T', x: 'thinking', t: 'Why a power? Double the code, double the effort, no?' },
          { s: 'C', x: 'explaining', t: 'No. Big projects need extra coordination, so B is above one. M adds team and product factors.' },
          { s: 'C', x: 'explaining', t: '[4]COCOMO two has four submodels: application composition, early design, reuse, and post-architecture.' },
          { s: 'C', x: 'happy', t: '[5]In early design, A is two point nine four, and B is one point one to one point two four.' },
        ],
      },
      points: [
        { k: 'Two techniques', t: 'Experience-based estimation (expert judgement from past projects) and algorithmic cost modeling (a formula using project attributes).' },
        { k: 'Estimation uncertainty', t: 'Early estimates are very rough: at the start they may be about 4 times too high or 4 times too low; accuracy improves as the project goes on.' },
        { k: 'Formula', t: 'Effort = A × Size^B × M. A = constant for the organization and type of software; Size = code size or functionality; B = exponent (about 1 to 1.5) showing effort grows faster than size; M = multiplier from process, product and team attributes.' },
        { k: 'Size measures', t: 'Lines of source code, function points or application points.' },
        { k: 'COCOMO II submodels', t: 'Application composition (prototyping, uses application points), early design (after requirements), reuse (effort to integrate reused or generated code), post-architecture (after architecture is designed, most detailed).' },
        { k: 'Early design model', t: 'Effort = A × Size^B × M, A = 2.94, Size in KSLOC, B from 1.1 to 1.24, M = product of seven multipliers (PERS, PREX, RCPX, RUSE, PDIF, SCED, FCIL).' },
        { k: 'Scale factors for B', t: 'Precedentedness, development flexibility, architecture/risk resolution, team cohesion, process maturity.' },
        { k: 'Duration', t: 'TDEV = 3 × PM^(0.33 + 0.2 × (B − 1.01)) months. More people do not shorten time in proportion.' },
        { k: 'Problems', t: 'Hard to estimate Size early; values of B and M are subjective; the model must be calibrated with the company\'s own past data.' },
      ],
      diagram: estimation,
      trick: '"A Size Before Multiplying": Effort = A × Size^B × M. COCOMO II submodels in time order = "ACE RePost": Application composition, Early design, Reuse, Post-architecture.',
      mistake: 'Writing Effort = A × Size × B (no exponent). B is a POWER on Size because big projects need more than proportional effort.',
      quiz: [
        {
          "q": "In Effort = A × Size^B × M, what does B show?",
          "options": [
            "Team size",
            "That effort grows faster than size for big projects",
            "The hourly cost",
            "Number of modules"
          ],
          "a": 1,
          "why": "B is an exponent (above 1 in COCOMO II) because large projects need extra coordination."
        },
        {
          "q": "Which COCOMO II submodel is used for prototyping with application points?",
          "options": [
            "Post-architecture",
            "Reuse",
            "Early design",
            "Application composition"
          ],
          "a": 3,
          "why": "Application composition counts screens, reports and modules as application points."
        },
        {
          "q": "A team estimates an exam portal by comparing it with three similar past projects. Which technique is this?",
          "options": [
            "Experience-based estimation",
            "Algorithmic cost modeling",
            "Post-architecture model"
          ],
          "a": 0,
          "why": "Using expert judgement and past projects is experience-based."
        }
      ],
      cards: [
        {
          "front": "General algorithmic cost formula?",
          "back": "Effort = A × Size^B × M. A constant, Size of code or functionality, B exponent, M multiplier from project attributes."
        },
        {
          "front": "Four COCOMO II submodels?",
          "back": "Application composition, early design, reuse, post-architecture."
        },
        {
          "front": "Early design model values?",
          "back": "A = 2.94, B = 1.1 to 1.24, M = product of seven cost drivers."
        }
      ],
      questions: [
        {
          id: 'u5-q-cost',
          q: 'Explain Algorithmic cost modeling. Give the general formula and explain the COCOMO II model.',
          marks: 5,
          tag: 'cie',
          paper: 'CIE 2',
          answer: {
            definition: 'Algorithmic cost modeling estimates project effort with a mathematical formula built from past project data. It uses attributes of the product (size), the process and the team.',
            diagram: estimation,
            points: [
              { k: 'General formula', t: 'Effort = A × Size^B × M (effort in person-months).' },
              { k: 'Terms', t: 'A = organization-dependent constant; Size = code size (KSLOC) or function/application points; B = exponent, usually 1 to 1.5, because effort grows faster than size; M = multiplier from process, product and development attributes.' },
              { k: 'COCOMO II', t: 'Constructive Cost Model II by Boehm: an open, well-documented algorithmic model with four submodels.' },
              { k: 'Four submodels', t: 'Application composition (prototypes, application points), early design (after requirements, function points), reuse (integrating reused code), post-architecture (after architecture design, 17 cost drivers).' },
              { k: 'Early design values', t: 'A = 2.94, B = 1.1 to 1.24 (set by five scale factors), M = product of seven cost drivers such as personnel capability and required reliability.' },
              { k: 'Limits', t: 'Size is hard to know early, B and M are judgement calls, so the model must be calibrated with local data.' },
            ],
            example: 'A college ERP of about 20 KSLOC, with B = 1.1 and M = 1: Effort = 2.94 × 20^1.1 ≈ 2.94 × 27 ≈ 79 person-months. If the team is new to the domain, M rises (say 1.2) and effort becomes about 95 person-months.',
            conclusion: 'Algorithmic cost modeling turns size and project attributes into an effort figure; COCOMO II gives a submodel for each stage, from prototype to post-architecture.',
          },
          marking: ['Definition', 'Formula Effort = A × Size^B × M', 'Meaning of A, Size, B, M', 'COCOMO II submodels', 'Worked example or limitations'],
        },
        {
          id: 'u5-q-cocomo',
          q: 'Compare experience-based estimation and the COCOMO II approach. Describe the four COCOMO II submodels and how project duration is estimated.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'Estimation predicts the effort, time and cost of a project. Experience-based estimation uses expert judgement; COCOMO II is an algorithmic model that computes effort from size and project attributes.',
            table: {
              head: ['COCOMO II submodel', 'When used', 'Size measure / formula'],
              rows: [
                ['Application composition', 'Prototyping, systems built from reusable parts', 'Application points; PM = (NAP × (1 − %reuse/100)) / PROD'],
                ['Early design', 'After requirements are agreed', 'Function points → KSLOC; PM = A × Size^B × M (7 multipliers)'],
                ['Reuse', 'Integrating reused or generated code', 'Equivalent new lines of code'],
                ['Post-architecture', 'After the architecture is designed', 'KSLOC; same form with 17 cost drivers'],
              ],
            },
            points: [
              { k: 'Experience-based', t: 'Experts compare the new project with similar past ones. Quick, but weak when the project is new or uses new technology.' },
              { k: 'Algorithmic (COCOMO II)', t: 'Uses Effort = A × Size^B × M; repeatable and can be checked, but needs size estimates and calibration.' },
              { k: 'Application composition', t: 'For prototypes; counts screens, reports and modules as application points and divides by team productivity.' },
              { k: 'Early design', t: 'Used once requirements are known; A = 2.94, B = 1.1–1.24, seven multipliers.' },
              { k: 'Reuse', t: 'Estimates the effort to understand and integrate reused or generated code.' },
              { k: 'Post-architecture', t: 'Most detailed; B from five scale factors (precedentedness, flexibility, risk resolution, team cohesion, process maturity) and 17 cost drivers.' },
              { k: 'Duration', t: 'TDEV = 3 × PM^(0.33 + 0.2 × (B − 1.01)) months. Doubling staff does not halve time because of communication overhead.' },
            ],
            example: 'For 79 person-months and B = 1.1: TDEV = 3 × 79^0.348 ≈ 3 × 4.6 ≈ 14 months, so on average about 6 people are needed.',
            conclusion: 'Use expert judgement for quick early guesses and COCOMO II for systematic, stage-wise estimates; use both and compare.',
          },
          marking: ['Experience-based vs algorithmic compared', 'All four submodels named and explained', 'Formula with A, B, M', 'Duration formula or staffing point', 'Example calculation', 'Table or diagram'],
        },
      ],
    },

    /* ===== 8 ===== */
    {
      id: 'u5-quality',
      syllabus: 'Software quality',
      title: 'Software quality and quality management',
      idea: 'Quality means fitness for purpose. A quality team sets standards, makes a quality plan and checks every deliverable.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Quality = fitness for purpose. Independent team, standards, quality plan, review reports.',
        lines: [
          { s: 'T', x: 'happy', t: 'Our UPI app has no bugs. So it is quality software, right?' },
          { s: 'C', x: 'thinking', t: 'Not enough. Quality means fit for purpose. [1]The development process makes deliverables, one after another.' },
          { s: 'C', x: 'explaining', t: '[2]Each stage produces something: requirements, design, code, tests.' },
          { s: 'C', x: 'explaining', t: '[3]A separate quality management team checks every deliverable, free from schedule pressure.' },
          { s: 'C', x: 'explaining', t: '[4]It uses standards and procedures, writes a quality plan, and gives quality review reports.' },
          { s: 'T', x: 'thinking', t: 'So for UPI, the quality plan puts security and reliability first?' },
          { s: 'C', x: 'happy', t: 'Yes. Quality attributes conflict, so the plan picks the most important ones.' },
        ],
      },
      points: [
        { k: 'Quality management', t: 'Makes sure the required level of quality is reached in the software product.' },
        { k: 'Organization level', t: 'Set up a framework of processes and standards for building high-quality software.' },
        { k: 'Project level', t: 'Apply those processes on the project and write a quality plan with the quality goals.' },
        { k: 'Independent team', t: 'The quality team should be separate from the development team so it can judge freely and is not under schedule pressure.' },
        { k: 'Fitness for purpose', t: 'Software quality is not only "meets the spec". Ask: is it usable, reliable, maintainable and fit for what users need?' },
        { k: 'Quality attributes', t: 'Safety, security, reliability, resilience, robustness, understandability, testability, adaptability, modularity, complexity, portability, usability, reusability, efficiency, learnability.' },
        { k: 'Trade-offs', t: 'Attributes conflict (e.g. security vs usability), so the quality plan must name the most important ones.' },
        { k: 'Process and product quality', t: 'A good process usually gives a good product, but for creative software work the link is weaker than in manufacturing.' },
        { k: 'Quality plan', t: 'Product introduction, product plans, process descriptions, quality goals, risks and risk management.' },
      ],
      diagram: qualityMgmt,
      trick: 'Quality works at two levels: the Company sets the rules, the Project follows them ("C sets, P gets").',
      mistake: 'Defining quality only as "no bugs" or "meets the specification". Sommerville stresses fitness for purpose and non-functional attributes.',
      quiz: [
        {
          "q": "Why should the quality team be independent of developers?",
          "options": [
            "To write the code faster",
            "So it judges freely, without schedule pressure",
            "To reduce documentation",
            "Because testers cannot code"
          ],
          "a": 1,
          "why": "An independent team can report quality problems honestly."
        },
        {
          "q": "For a UPI app, security makes login slower and less easy to use. What does this show?",
          "options": [
            "Quality attributes can conflict",
            "Security is not a quality attribute",
            "Usability is always first",
            "Quality cannot be planned"
          ],
          "a": 0,
          "why": "Attributes conflict, so the quality plan must choose priorities."
        },
        {
          "q": "Which is part of a quality plan?",
          "options": [
            "Salary details",
            "Quality goals",
            "Source code",
            "Marketing slogans"
          ],
          "a": 1,
          "why": "A quality plan has product introduction, product plans, process descriptions, quality goals, risks and risk management."
        }
      ],
      cards: [
        {
          "front": "Two levels of quality management?",
          "back": "Organization level: framework of processes and standards. Project level: apply them and write a quality plan."
        },
        {
          "front": "Five parts of a quality plan?",
          "back": "Product introduction, product plans, process descriptions, quality goals, risks and risk management."
        },
        {
          "front": "What does software quality mean?",
          "back": "Fitness for purpose: not only meeting the spec, but being usable, reliable, maintainable and right for users."
        }
      ],
      questions: [
        {
          id: 'u5-q-quality',
          q: 'What is software quality management? Explain its activities, the quality plan and important quality attributes.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Software quality management makes sure that the software reaches the required level of quality. It works at the organization level (standards and processes) and at the project level (applying them and writing a quality plan).',
            diagram: qualityMgmt,
            points: [
              { k: 'Quality assurance', t: 'Define the processes and standards that lead to high-quality software.' },
              { k: 'Quality planning and control', t: 'Choose the right standards for this project, write the quality plan, and check that the team follows it.' },
              { k: 'Independent checking', t: 'The quality team checks every deliverable, separate from developers, and reports to management.' },
              { k: 'Quality plan contents', t: 'Product introduction, product plans, process descriptions, quality goals, and risks with their management.' },
              { k: 'Quality attributes', t: 'Safety, security, reliability, usability, maintainability-related ones (modularity, testability, adaptability), efficiency, portability. Choose the most important since they conflict.' },
            ],
            example: 'For a UPI app, the quality plan says security and reliability come first; every release must pass a security review and a 99.9% success rate in load testing before launch.',
            conclusion: 'Quality management builds quality in through standards, plans and independent checks, aiming at fitness for purpose, not just bug-free code.',
          },
          marking: ['Definition', 'Organization and project level', 'Quality plan contents', 'Quality attributes', 'Example'],
        },
      ],
    },

    /* ===== 9 ===== */
    {
      id: 'u5-standards',
      syllabus: 'Software standards',
      title: 'Software standards',
      idea: 'Product standards say what the work must look like; process standards say how the work must be done. ISO 9001 is the general framework.',
      importance: 2,
      points: [
        { k: 'Why standards', t: 'They capture past wisdom (best practice), define what quality means for the company, and help new staff continue work smoothly.' },
        { k: 'Product standards', t: 'Apply to the product: document structure, coding style, header comment format, change request form.' },
        { k: 'Process standards', t: 'Apply to the way work is done: how to run a design review, how to submit code for building, version release process, change control, test recording.' },
        { k: 'Sources', t: 'National and international bodies (ISO, IEEE) and the company itself; companies adapt general standards to their needs.' },
        { k: 'ISO 9001', t: 'An international framework for quality management systems. A company defines its own processes and must document and follow them.' },
        { k: 'Certification', t: 'An outside body checks that the company follows its quality manual; customers may require ISO 9001 certification.' },
        { k: 'Limits', t: 'ISO 9001 checks that a process is defined and followed, not that the software is good. Too many or outdated standards make engineers resent them.' },
        { k: 'Making standards work', t: 'Involve engineers in writing them, review and update them regularly, and support them with tools.' },
      ],
      diagram: standards,
      trick: 'PRODUCT = the "what" (documents, code look). PROCESS = the "how" (reviews, releases, changes).',
      mistake: 'Saying ISO 9001 guarantees good software. It only certifies that a defined quality process exists and is followed.',
      quiz: [
        {
          "q": "A rule for the format of the change request form is a…",
          "options": [
            "Process standard",
            "Product standard",
            "ISO certificate"
          ],
          "a": 1,
          "why": "It is about the form of an output, so it is a product standard."
        },
        {
          "q": "A rule on how to conduct a design review is a…",
          "options": [
            "Product standard",
            "Coding style",
            "Process standard",
            "Metric"
          ],
          "a": 2,
          "why": "It describes how an activity is done."
        },
        {
          "q": "A company is ISO 9001 certified. What does this guarantee?",
          "options": [
            "Its software has no bugs",
            "It has a defined quality process and follows it",
            "Its prices are lowest",
            "It uses agile methods"
          ],
          "a": 1,
          "why": "ISO 9001 certifies the process is defined and followed, not product quality."
        }
      ],
      cards: [
        {
          "front": "Product vs process standards?",
          "back": "Product standards apply to the outputs (documents, code style, forms); process standards apply to how work is done (reviews, releases, change control)."
        },
        {
          "front": "Three reasons standards are important?",
          "back": "They capture best practice, define what quality means for the company, and give continuity when staff change."
        },
        {
          "front": "What is ISO 9001?",
          "back": "An international framework for quality management systems; the company defines and documents its own processes and can be certified."
        }
      ],
      questions: [
        {
          id: 'u5-q-standards',
          q: 'Why are software standards important? Differentiate product standards and process standards, and explain the ISO 9001 framework.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'Software standards are agreed rules for the software product and the process of building it. They are the base of quality management.',
            table: {
              head: ['Product standards', 'Process standards'],
              rows: [
                ['Requirements document structure', 'How to conduct a design review'],
                ['Method/header comment format', 'Submitting new code for system building'],
                ['Programming style (e.g. Java style)', 'Version release process'],
                ['Change request form', 'Change control process'],
              ],
            },
            points: [
              { k: 'Importance', t: 'Capture best practice from past mistakes, define what "quality" means, and give continuity when people change.' },
              { k: 'Product standards', t: 'Rules for the outputs: documents, code layout, forms.' },
              { k: 'Process standards', t: 'Rules for the activities: reviews, releases, change control, testing records.' },
              { k: 'ISO 9001', t: 'A general framework for a quality management system; the company writes its own quality manual and processes inside it and can be certified by an external auditor.' },
              { k: 'Limitation', t: 'Certification shows the process is followed, not that the product is high quality.' },
            ],
            example: 'An IT company building exam portals follows a coding style guide (product standard) and a rule that every release is approved at a review meeting (process standard), and is ISO 9001 certified.',
            conclusion: 'Product standards fix what we make, process standards fix how we make it, and ISO 9001 gives the framework to manage both.',
          },
          marking: ['Importance of standards', 'Product vs process with examples', 'ISO 9001 explained', 'Limitation or example'],
        },
      ],
    },

    /* ===== 10 ===== */
    {
      id: 'u5-reviews',
      syllabus: 'Reviews and inspections',
      title: 'Reviews and inspections',
      idea: 'A group of people reads the work (documents or code) to find problems before testing. Inspections use a checklist of common faults.',
      importance: 3,
      reel: {
        scene: 'diagram',
        recap: 'Pre-review, review meeting, post-review. Inspection checklist: data, control, I/O, interface, storage, exception.',
        lines: [
          { s: 'T', x: 'confused', t: 'Can we really find bugs without even running the code?' },
          { s: 'C', x: 'explaining', t: 'Yes, with reviews. [1]Before the meeting, plan the review and send the documents to read.' },
          { s: 'C', x: 'explaining', t: '[2]In the review meeting, the author walks the team through it, and problems are noted.' },
          { s: 'C', x: 'explaining', t: '[3]After the review, fix the problems and check the fixes.' },
          { s: 'T', x: 'thinking', t: 'And what are inspections?' },
          { s: 'C', x: 'explaining', t: '[4]Inspections read code line by line with a checklist: data, control, input output, interface, storage, and exception faults.' },
          { s: 'C', x: 'happy', t: 'In a hospital booking module, one catches a loop that never ends. No test needed!' },
        ],
      },
      points: [
        { k: 'Reviews', t: 'Quality assurance activity: people check documents, designs, code and test plans to find problems and check progress.' },
        { k: 'Pre-review activities', t: 'Plan the review, choose the team, set the date and send documents for individual reading.' },
        { k: 'Review meeting', t: 'The author walks the team through the document or code; problems and comments are recorded. Short, about two hours.' },
        { k: 'Post-review activities', t: 'Fix the problems found; the chair checks that every issue has been handled.' },
        { k: 'Program inspections', t: 'Peer reviews where team members read the source code line by line to find defects. No need to run the program.' },
        { k: 'Inspection checklist', t: 'Data faults, control faults, input/output faults, interface faults, storage management faults, exception management faults.' },
        { k: 'Benefits', t: 'Find many defects before testing; one inspection can find many errors at once; also check standards, portability and maintainability.' },
        { k: 'Agile', t: 'Agile teams use informal reviews and pair programming (continuous review) instead of formal inspections.' },
      ],
      diagram: reviewProcess,
      trick: 'Review = "Before, During, After". Checklist faults = "Do Children In India Swim Everyday": Data, Control, I/O, Interface, Storage, Exception.',
      mistake: 'Saying inspections replace testing. They find different faults; they cannot check performance or real behaviour, so both are needed.',
      quiz: [
        {
          "q": "In a program inspection, the code is…",
          "options": [
            "Run with test data",
            "Read and checked line by line, without running it",
            "Deployed to users",
            "Rewritten from scratch"
          ],
          "a": 1,
          "why": "Inspections are static: people read the code to find defects."
        },
        {
          "q": "An inspector checks that every loop in a hospital booking module will end. Which fault class is this?",
          "options": [
            "Data faults",
            "Interface faults",
            "Storage management faults",
            "Control faults"
          ],
          "a": 3,
          "why": "Loop termination and correct conditions are control faults."
        },
        {
          "q": "How do XP teams usually get the benefit of code review?",
          "options": [
            "Pair programming",
            "Formal Fagan inspections only",
            "No review at all"
          ],
          "a": 0,
          "why": "Pair programming gives continuous informal review."
        }
      ],
      cards: [
        {
          "front": "Three stages of the review process?",
          "back": "Pre-review activities, review meeting, post-review activities."
        },
        {
          "front": "Six fault classes in an inspection checklist?",
          "back": "Data, control, input/output, interface, storage management, exception management faults."
        },
        {
          "front": "Why are inspections still not enough alone?",
          "back": "They cannot check performance, usability or real run-time behaviour, so testing is still needed."
        }
      ],
      questions: [
        {
          id: 'u5-q-inspections',
          q: 'Explain the software review process. What are program inspections? Give an inspection checklist with examples.',
          marks: 8,
          tag: 'likely',
          answer: {
            definition: 'A review is a quality assurance activity where a group checks software documents or code to find problems. A program inspection is a peer review of source code to find defects, done without running the program.',
            diagram: reviewProcess,
            table: {
              head: ['Fault class', 'Example check'],
              rows: [
                ['Data faults', 'Are all variables initialised before use? Any array bound off by one?'],
                ['Control faults', 'Is every loop sure to end? Is each condition correct?'],
                ['Input/output faults', 'Are all inputs used? Can unexpected input crash the program?'],
                ['Interface faults', 'Right number, type and order of parameters in each call?'],
                ['Storage management faults', 'Is memory freed when no longer needed? Links updated correctly?'],
                ['Exception management faults', 'Are all possible error conditions handled?'],
              ],
            },
            points: [
              { k: 'Pre-review', t: 'Plan the review, pick reviewers and send the material to be read in advance.' },
              { k: 'Review meeting', t: 'The author presents; reviewers raise problems; a recorder writes them down.' },
              { k: 'Post-review', t: 'The author fixes the issues and the chair confirms all are handled.' },
              { k: 'Program inspection', t: 'Reviewers read the code line by line using a checklist of common faults.' },
              { k: 'Why inspect', t: 'Many errors can be found in one session, incomplete code can be checked, and standards and maintainability are checked too.' },
              { k: 'Limits', t: 'Inspections cannot check performance or usability, so testing is still needed.' },
              { k: 'Agile view', t: 'Pair programming and informal team reviews give continuous checking in agile teams.' },
            ],
            example: 'In a hospital booking module, an inspection finds that the slot loop never ends when the doctor has no free slots (control fault) and that a null patient ID is not handled (exception fault), before any test is run.',
            conclusion: 'Reviews and inspections catch defects early and cheaply; used with testing, they raise software quality.',
          },
          marking: ['Definition of review and inspection', 'Three review stages', 'Diagram of the process', 'Checklist fault classes with examples', 'Benefits and limits', 'Example'],
        },
      ],
    },

    /* ===== 11 ===== */
    {
      id: 'u5-metrics',
      syllabus: 'Software measurement and metrics',
      title: 'Software measurement and metrics',
      idea: 'Measure the process (control metrics) and the product (predictor metrics) to make better management decisions.',
      importance: 2,
      points: [
        { k: 'Software metric', t: 'A characteristic of a system, its documents or its process that can be measured objectively, e.g. lines of code, number of defects.' },
        { k: 'Control metrics', t: 'Process metrics used to manage the process, e.g. average effort and time to repair reported defects.' },
        { k: 'Predictor metrics', t: 'Product metrics used to predict quality, e.g. cyclomatic complexity, average identifier length, number of attributes per class.' },
        { k: 'Internal vs external attributes', t: 'We measure internal attributes (size, complexity) to predict external ones (maintainability, reliability) that cannot be measured directly.' },
        { k: 'Dynamic and static metrics', t: 'Dynamic metrics are taken while the program runs (response time, failures). Static metrics come from the code and documents.' },
        { k: 'Static metrics', t: 'Fan-in/fan-out, length of code, cyclomatic complexity, length of identifiers, depth of conditional nesting, fog index.' },
        { k: 'CK metrics (OO)', t: 'Weighted methods per class, depth of inheritance tree, number of children, coupling between object classes, response for a class, lack of cohesion in methods.' },
        { k: 'Component analysis and ambiguity', t: 'Measure each component and compare to find unusual ones; but metric values must be interpreted with care, as they can mean different things.' },
        { k: 'Software analytics', t: 'Automated analysis of large amounts of data (code, bug reports, usage) to find patterns that help decisions.' },
      ],
      diagram: metrics,
      trick: 'Control the Process, Predict from the Product: "C-P, P-P".',
      mistake: 'Mixing control and predictor metrics. Control = about the process; predictor = about the product.',
      quiz: [
        {
          "q": "Average time to repair reported defects is a…",
          "options": [
            "Predictor metric",
            "Control metric",
            "CK metric",
            "Fog index"
          ],
          "a": 1,
          "why": "It measures the process, so it is a control metric."
        },
        {
          "q": "Cyclomatic complexity of a college ERP module is used to guess how hard it is to maintain. This is a…",
          "options": [
            "Predictor metric",
            "Control metric",
            "Dynamic metric"
          ],
          "a": 0,
          "why": "Product measures used to predict quality are predictor metrics."
        },
        {
          "q": "Which is NOT a static product metric?",
          "options": [
            "Fan-in/fan-out",
            "Depth of conditional nesting",
            "Response time while running",
            "Length of identifiers"
          ],
          "a": 2,
          "why": "Response time is measured while the program runs, so it is dynamic."
        }
      ],
      cards: [
        {
          "front": "Control vs predictor metrics?",
          "back": "Control metrics measure the process to manage it; predictor metrics measure the product to predict its quality."
        },
        {
          "front": "Six static product metrics?",
          "back": "Fan-in/fan-out, length of code, cyclomatic complexity, length of identifiers, depth of conditional nesting, fog index."
        },
        {
          "front": "Six CK object-oriented metrics?",
          "back": "Weighted methods per class, depth of inheritance tree, number of children, coupling between object classes, response for a class, lack of cohesion in methods."
        }
      ],
      questions: [
        {
          id: 'u5-q-metrics',
          q: 'What is a software metric? Differentiate control metrics and predictor metrics, and list some static product metrics.',
          marks: 5,
          tag: 'likely',
          answer: {
            definition: 'A software metric is any feature of a software system, its documents or its development process that can be measured objectively.',
            diagram: metrics,
            points: [
              { k: 'Control metrics', t: 'Measure the process to help manage it, e.g. effort spent, time to fix defects, number of defects found per review.' },
              { k: 'Predictor metrics', t: 'Measure the product to predict its quality, e.g. complexity of a module predicts how hard it is to maintain.' },
              { k: 'Internal predicts external', t: 'Size and complexity (internal) are used to estimate maintainability and reliability (external).' },
              { k: 'Static metrics', t: 'Fan-in/fan-out, length of code, cyclomatic complexity, identifier length, depth of nesting, fog index.' },
              { k: 'OO metrics', t: 'CK suite: WMC, DIT, NOC, CBO, RFC, LCOM. High values suggest a class is hard to understand or change.' },
            ],
            example: 'In a college ERP, the fees module has cyclomatic complexity far above the others and the most bug reports, so the manager plans to refactor it first.',
            conclusion: 'Control metrics guide the process and predictor metrics flag risky parts of the product; both support better management decisions.',
          },
          marking: ['Definition of metric', 'Control vs predictor with examples', 'Static product metrics listed', 'Example'],
        },
      ],
    },
  ],
};

export default unit5;
