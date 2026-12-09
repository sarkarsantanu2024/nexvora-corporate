import type { BsDetail } from "@/lib/business-solutions";

const DETAILS: Record<string, BsDetail> = {
  "school-project": {
    summary: "Help preparing a school project that matches the class, subject and the teacher's instructions.",
    intro:
      "School projects need research, pictures and neat pages, and many families do not have a printer or time to search. We help put the material together for the child's class and topic. The child reads it, understands it and adds their own work.",
    points: [
      { title: "Made for the class", body: "Content matched to the class, board (CBSE, ICSE, WBBSE or other) and the topic the teacher gave." },
      { title: "Simple language", body: "Written in words a child of that class can read, in English, Bengali or Hindi." },
      { title: "Pictures and diagrams", body: "Suitable pictures, labelled diagrams and simple charts that fit the topic." },
      { title: "Follows the teacher's rules", body: "Page count, headings and format are set as per the instructions you send." },
      { title: "Child must understand it", body: "We add a short note of key points so the child can explain the project in their own words when the teacher asks." },
    ],
    goodFor: [
      "A Class 8 student with a science project",
      "A Class 5 child with an EVS or social science topic",
      "A village school student without internet at home",
      "Parents who work long hours and need some help",
    ],
    weNeed: [
      "The topic and the teacher's instructions",
      "Class, board and language",
      "Any pictures or notes the child has already made",
    ],
    time: "1 to 3 working days",
    extraCosts: "If you want it printed or bound, the print shop charges you directly.",
  },

  "college-project": {
    summary: "Guidance and material for a college project, set out in your university's format.",
    intro:
      "College projects are longer and have strict formats. We help with structure, background reading, tables and formatting so you can focus on your own study and findings. You must read every page, understand it, and follow your college's rules on how much help is allowed.",
    points: [
      { title: "Structure and outline", body: "Chapters set out the way your college asks: introduction, review, method, findings, conclusion." },
      { title: "Background material", body: "Notes and sources on your topic to read and build on, with references listed." },
      { title: "Your data, presented well", body: "Your survey or lab data put into clean tables and charts. We do not make up data." },
      { title: "College format", body: "Margins, fonts, cover page, index and certificate pages set as per your guidelines." },
      { title: "Explain it yourself", body: "We go through the main points with you so you can answer your guide's or examiner's questions in your own words." },
    ],
    goodFor: [
      "A B.Com student with a final-year project",
      "A BBA or MBA student writing a project report",
      "A diploma student who needs help with format",
      "A college student who is unsure how to start",
    ],
    weNeed: [
      "Your topic and the university or college guidelines",
      "Any data, survey results or notes you have",
      "Your guide's comments, if any",
    ],
    time: "4 to 7 working days, depending on length",
    extraCosts: "Printing and binding are paid to the print shop directly.",
  },

  "ai-assisted-project": {
    summary: "A project drafted faster with AI help, then checked by a person for facts and class level.",
    intro:
      "AI tools can write a first draft quickly, but they also make mistakes. We use AI to draft and arrange the material, then a person checks the facts, fixes errors and sets the level for the student's class. The student still needs to read it, understand it and follow their school's rules on AI use.",
    points: [
      { title: "AI draft", body: "We use AI tools to draft text, outlines and ideas for pictures on your topic." },
      { title: "Facts checked by a person", body: "Dates, names, figures and science facts are checked against textbooks or trusted sources." },
      { title: "Level set for the class", body: "Hard words and long sentences are changed to suit the student's class and language." },
      { title: "School rules on AI", body: "Some schools and colleges have rules on AI use. Please check them; we can note where AI was used if you need." },
      { title: "Student must understand it", body: "A short list of key points is included so the student can explain the project in their own words." },
    ],
    goodFor: [
      "A student who needs a starting draft on a new topic",
      "A parent short on time who wants checked material",
      "A college student who wants a quick outline to build on",
    ],
    weNeed: [
      "Topic, class or course, and board or university",
      "Teacher's instructions and page limit",
      "Language: English, Bengali or Hindi",
    ],
    time: "1 to 2 working days",
  },

  "project-report-pdf": {
    summary: "Your project content set into a neat, well-arranged PDF report with cover page and index.",
    intro:
      "Good content can lose its effect when the pages look untidy. We take the student's project material and arrange it into a clean PDF with headings, page numbers and pictures in place. The work stays the student's; we only help with layout and format.",
    points: [
      { title: "Cover and index", body: "Cover page with name, class, roll number and school, plus an index with page numbers." },
      { title: "Neat headings", body: "Same fonts and spacing throughout, so the report is easy to read." },
      { title: "Pictures in place", body: "Photos and diagrams placed beside the right text, with labels." },
      { title: "Format as asked", body: "Page size, margins and order of pages follow the teacher's or college's instructions." },
      { title: "Student knows the content", body: "Since the content comes from the student, they should read the final copy once and be ready to explain it." },
    ],
    goodFor: [
      "A Class 10 student with a handwritten project to turn into PDF",
      "A college student who must submit a soft copy",
      "A student in a small town with no computer at home",
    ],
    weNeed: [
      "The project text, typed or as clear photos",
      "Pictures and diagrams to include",
      "Format rules from the school or college",
    ],
    time: "1 to 2 working days",
  },

  "subject-notes": {
    summary: "Short, clear notes for one subject, matched to your syllabus and class.",
    intro:
      "Textbooks can be long and hard to revise from. Subject notes bring the main points of the subject into short, easy pages. They help the student revise, but reading the textbook and class notes is still needed.",
    points: [
      { title: "Matched to the syllabus", body: "Notes follow your board's syllabus (CBSE, ICSE, WBBSE or other) and the chapter order." },
      { title: "Short and clear", body: "Key points, definitions and formulas in short lines and bullet points." },
      { title: "Diagrams and tables", body: "Simple diagrams and tables where they make a topic easier." },
      { title: "Your language", body: "Written in English, Bengali or Hindi, as the student studies." },
      { title: "Made for understanding", body: "Each topic has a short explanation, not just facts to learn by heart, so the student can explain it." },
    ],
    goodFor: [
      "A Class 10 student revising before tests",
      "A Class 12 student who wants short notes for one subject",
      "A college student with a tough paper",
      "A tuition teacher who wants handouts for students",
    ],
    weNeed: [
      "Subject, class and board or university",
      "The syllabus or chapter list",
      "Language you want",
    ],
    time: "2 to 4 working days",
  },

  "chapter-notes": {
    summary: "Clear notes for a single chapter, made from your textbook and syllabus.",
    intro:
      "Sometimes only one or two chapters are hard. Chapter notes cover just that chapter, so you pay for what you need. They are made to help the student understand the chapter and revise it quickly.",
    points: [
      { title: "One chapter at a time", body: "Notes for each chapter you choose, following the textbook's order." },
      { title: "Key points and terms", body: "Main ideas, important words and their meanings, and formulas where needed." },
      { title: "Simple examples", body: "Everyday examples that make the idea easier to grasp." },
      { title: "Matched to class and board", body: "Level and language set for the student's class and board." },
      { title: "Read and explain", body: "Short \"say it in your own words\" points help the student check they have understood." },
    ],
    goodFor: [
      "A Class 9 student stuck on one maths or science chapter",
      "A student who missed classes and must catch up",
      "A Bengali-medium student who needs notes in Bengali",
    ],
    weNeed: [
      "Book name, class and chapter names",
      "Photos of the chapter pages, if the book is not common",
    ],
    time: "1 to 2 working days for a few chapters",
  },

  "question-answer-preparation": {
    summary: "Important questions from a chapter with clear model answers to learn from.",
    intro:
      "Students often know the chapter but are not sure how to write an answer. We prepare likely questions from each chapter with model answers in simple words. These show how to answer; the student should practise writing answers in their own words.",
    points: [
      { title: "Questions per chapter", body: "Short, long and objective questions picked from the chapter and past paper patterns." },
      { title: "Model answers", body: "Clear answers at the right length for the marks, written for the student's class." },
      { title: "Board pattern", body: "Question types follow your board's pattern, such as CBSE, ICSE or WBBSE." },
      { title: "Checked by a person", body: "Answers are checked against the textbook before you get them." },
      { title: "Practise, not copy", body: "The student should read each answer, understand it, and practise writing it in their own words." },
    ],
    goodFor: [
      "A Madhyamik or Class 10 student revising chapter by chapter",
      "A Class 6 child learning how to write answers",
      "A tuition teacher who wants question sets for a batch",
    ],
    weNeed: [
      "Class, board, subject and chapter names",
      "Language: English, Bengali or Hindi",
      "Any question pattern your school follows",
    ],
    time: "1 to 2 working days",
  },

  "worksheets": {
    summary: "Practice worksheets for a topic, made for the child's class and level.",
    intro:
      "Worksheets give children practice on what they learned in class. We make printable sheets with fill-ups, matching, short questions and sums. Parents and teachers can use them at home or in class.",
    points: [
      { title: "Topic and class based", body: "Questions set for the topic and the child's class, not too easy or too hard." },
      { title: "Different question types", body: "Fill in the blanks, match the following, true or false, short answers and sums." },
      { title: "Answer key", body: "A separate answer page for the parent or teacher to check." },
      { title: "Print-ready", body: "A4 pages in PDF, with space to write, plus a Word file to change." },
      { title: "Helps understanding", body: "Questions check that the child understands the idea, not just remembers words." },
    ],
    goodFor: [
      "A parent who wants extra practice for a Class 3 child",
      "A play school or primary teacher",
      "A tuition centre making weekly practice sheets",
      "A rural coaching centre without printed books",
    ],
    weNeed: [
      "Class, subject and topic",
      "Language and number of sheets",
      "A sample sheet, if you have one you like",
    ],
    time: "1 to 2 working days",
  },

  "practice-papers": {
    summary: "Practice question papers in your board's pattern, with an answer key.",
    intro:
      "Practice papers help a student get used to the exam pattern and timing. We prepare papers that follow the board's format and marks split. They are for practice only and do not predict real exam questions.",
    points: [
      { title: "Board pattern", body: "Sections, question types and marks set as per CBSE, ICSE, WBBSE or the board you name." },
      { title: "From your syllabus", body: "Questions only from the chapters in your syllabus or the chapters you choose." },
      { title: "Answer key", body: "Answers or marking points for checking after the student writes the paper." },
      { title: "Timed practice", body: "Time and full marks printed on top, so the student can sit it like a real test." },
      { title: "Learn from mistakes", body: "The student should go through wrong answers and understand why, which is where the real learning happens." },
    ],
    goodFor: [
      "A Class 10 or 12 student preparing for board exams",
      "A school teacher who needs test papers",
      "A coaching centre running weekly tests",
    ],
    weNeed: [
      "Class, board and subject",
      "Chapters to cover",
      "Full marks and time, if different from the board pattern",
    ],
    time: "1 to 3 working days",
  },

  "study-materials": {
    summary: "Organised study material for a subject or course: notes, examples and practice in one place.",
    intro:
      "Study material brings notes, worked examples and practice questions together in one file. It suits students who want one set to study from, and teachers who need material for a batch. It supports the textbook and class teaching, not replaces them.",
    points: [
      { title: "Planned by topic", body: "Material arranged topic by topic, in the syllabus order." },
      { title: "Notes and examples", body: "Short notes, solved examples and diagrams for each topic." },
      { title: "Practice questions", body: "Questions after each topic, with answers at the end." },
      { title: "Right level and language", body: "Set for the class or course, in English, Bengali or Hindi." },
      { title: "Built for understanding", body: "Each topic explains why, not only what, so the student can explain it back." },
      { title: "PDF and Word", body: "PDF to read or print, and Word to change or add to." },
    ],
    goodFor: [
      "A tuition teacher making material for a batch",
      "A student preparing for a competitive or entrance exam",
      "A small coaching centre in a district town",
      "A self-study learner with no coaching nearby",
    ],
    weNeed: [
      "Course or class, subject and syllabus",
      "Language and how detailed it should be",
      "Any existing notes you want included",
    ],
    time: "3 to 6 working days, depending on size",
  },

  "educational-presentation": {
    summary: "A clear slide presentation for a class topic, seminar or school event.",
    intro:
      "Students and teachers are often asked to present a topic with slides. We make simple, readable slides with pictures and short points. The person presenting must know the topic and speak in their own words.",
    points: [
      { title: "Short points per slide", body: "Few words on each slide, large enough to read from the back of the room." },
      { title: "Pictures and diagrams", body: "Images and diagrams that explain the topic, not just decorate." },
      { title: "Right level", body: "Words and depth set for the class, course or audience." },
      { title: "Speaker notes", body: "Notes under each slide on what to say, to help the presenter understand and explain." },
      { title: "PowerPoint and PDF", body: "Editable PowerPoint file, and a PDF copy for sharing." },
    ],
    goodFor: [
      "A Class 9 student with a class presentation",
      "A college student with a seminar",
      "A teacher preparing a lesson with slides",
    ],
    weNeed: [
      "Topic, class or audience, and time allowed",
      "Teacher's instructions or slide count",
      "Any pictures or notes you want used",
    ],
    time: "1 to 3 working days",
  },

  "training-materials": {
    summary: "Training notes, slides and handouts for staff, workshops or courses.",
    intro:
      "Businesses, NGOs and trainers need material that teaches a skill step by step. We prepare handouts, slides and simple checklists from your knowledge and process. People learn faster when the steps are written down clearly.",
    points: [
      { title: "Step-by-step content", body: "Each skill or process broken into short, numbered steps." },
      { title: "Slides and handouts", body: "Slides for the session and printed handouts people can keep." },
      { title: "Pictures and examples", body: "Photos, screenshots or diagrams from your work, with real examples." },
      { title: "Quick checks", body: "A few questions at the end so learners can check they understood." },
      { title: "Your language", body: "English, Bengali or Hindi, in words your staff or learners use." },
    ],
    goodFor: [
      "A shop owner training new sales staff",
      "An NGO running a village workshop",
      "A trainer teaching a computer or spoken English course",
      "A clinic training front desk staff",
    ],
    weNeed: [
      "What you want people to learn",
      "Your process, notes or recordings",
      "Who the learners are and their language",
    ],
    time: "3 to 6 working days",
  },

  "custom-learning-resources": {
    summary: "Learning material made to your own need: charts, flash cards, guides or activity sheets.",
    intro:
      "Sometimes the need does not fit a standard type: flash cards for a small child, a chart for a classroom wall, or a guide for a special topic. Tell us what you need and who it is for, and we make it to suit.",
    points: [
      { title: "Made to your need", body: "Flash cards, wall charts, activity sheets, short guides or anything similar." },
      { title: "Right age and level", body: "Content and look set for the learner's age, class or skill level." },
      { title: "Your language", body: "English, Bengali or Hindi, or two languages side by side." },
      { title: "Print-ready files", body: "PDF for printing and an editable file for changes." },
      { title: "Learning first", body: "Made to help the learner understand and explain the idea, not only memorise it." },
    ],
    goodFor: [
      "A parent who wants flash cards for a young child",
      "A primary teacher who needs wall charts",
      "A special educator with a particular need",
      "A tuition centre wanting its own activity book",
    ],
    weNeed: [
      "What you need and who will use it",
      "Age or class, and language",
      "A sample or photo of something similar, if you have one",
    ],
    time: "2 to 5 working days, depending on the work",
    extraCosts: "Printing or lamination is paid to the print shop directly.",
  },
};

export default DETAILS;
