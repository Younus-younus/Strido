export const SUBJECTS_CLASS_10 = [
  { id: 'science', name: 'Science', progress: 30, currentChapter: 'Ch 3 — Atoms and Molecules', totalTopics: 10, completedTopics: 3, mastery: 64, unclearTopics: 4 },
  { id: 'mathematics', name: 'Mathematics', progress: 45, currentChapter: 'Ch 5 — Quadratic Equations', totalTopics: 12, completedTopics: 5, mastery: 78, unclearTopics: 2 },
  { id: 'social-science', name: 'Social Science', progress: 25, currentChapter: 'Ch 4 — Federalism', totalTopics: 8, completedTopics: 2, mastery: 55, unclearTopics: 6 },
  { id: 'english', name: 'English', progress: 65, currentChapter: 'Ch 2 — Nelson Mandela', totalTopics: 6, completedTopics: 4, mastery: 88, unclearTopics: 1 },
];

export const SUBJECTS_BY_STREAM = {
  Science: [
    { id: 'physics', name: 'Physics', progress: 35, currentChapter: 'Ch 5 — Laws of Motion', totalTopics: 12, completedTopics: 4, mastery: 72, unclearTopics: 3 },
    { id: 'chemistry', name: 'Chemistry', progress: 60, currentChapter: 'Ch 3 — Periodic Table', totalTopics: 10, completedTopics: 6, mastery: 85, unclearTopics: 1 },
    { id: 'mathematics', name: 'Mathematics', progress: 25, currentChapter: 'Ch 7 — Integrals', totalTopics: 15, completedTopics: 4, mastery: 58, unclearTopics: 5 },
    { id: 'biology', name: 'Biology', progress: 50, currentChapter: 'Ch 9 — Cell Biology', totalTopics: 8, completedTopics: 4, mastery: 76, unclearTopics: 2 },
    { id: 'english', name: 'English', progress: 75, currentChapter: 'Ch 2 — The Last Lesson', totalTopics: 6, completedTopics: 5, mastery: 90, unclearTopics: 0 },
  ],
  Commerce: [
    { id: 'accountancy', name: 'Accountancy', progress: 40, currentChapter: 'Ch 4 — Depreciation', totalTopics: 12, completedTopics: 5, mastery: 68, unclearTopics: 4 },
    { id: 'business-studies', name: 'Business Studies', progress: 55, currentChapter: 'Ch 6 — Marketing', totalTopics: 9, completedTopics: 5, mastery: 79, unclearTopics: 2 },
    { id: 'economics', name: 'Economics', progress: 30, currentChapter: 'Ch 3 — Consumer Behaviour', totalTopics: 11, completedTopics: 3, mastery: 62, unclearTopics: 5 },
    { id: 'mathematics', name: 'Mathematics', progress: 20, currentChapter: 'Ch 5 — Linear Programming', totalTopics: 14, completedTopics: 3, mastery: 55, unclearTopics: 6 },
    { id: 'english', name: 'English', progress: 65, currentChapter: 'Ch 1 — The Tiger King', totalTopics: 7, completedTopics: 5, mastery: 88, unclearTopics: 1 },
  ],
  Humanities: [
    { id: 'history', name: 'History', progress: 45, currentChapter: 'Ch 4 — Industrial Revolution', totalTopics: 10, completedTopics: 5, mastery: 70, unclearTopics: 3 },
    { id: 'political-science', name: 'Political Science', progress: 35, currentChapter: 'Ch 5 — Electoral Politics', totalTopics: 9, completedTopics: 3, mastery: 65, unclearTopics: 4 },
    { id: 'geography', name: 'Geography', progress: 60, currentChapter: 'Ch 3 — Resources and Development', totalTopics: 8, completedTopics: 5, mastery: 81, unclearTopics: 2 },
    { id: 'economics', name: 'Economics', progress: 25, currentChapter: 'Ch 2 — Sectors of Economy', totalTopics: 11, completedTopics: 3, mastery: 60, unclearTopics: 5 },
    { id: 'english', name: 'English', progress: 80, currentChapter: 'Ch 1 — The Third Level', totalTopics: 6, completedTopics: 5, mastery: 85, unclearTopics: 1 },
  ],
};

export const SUBJECTS_LIST_BY_STREAM = {
  Science: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'],
  Commerce: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
  Humanities: ['History', 'Political Science', 'Geography', 'Economics', 'English'],
};

export const SESSION_MOCK = {
  topic: 'Laws of Motion',
  chapter: 'Chapter 5 — Classical Mechanics',
  subject: 'Physics',
  learn: {
    blocks: [
      {
        type: 'explanation_segment',
        title: "Newton's First Law",
        content:
          "An object at rest stays at rest, and an object in motion stays in motion at the same velocity — unless a net external force acts on it. This fundamental property of matter is called inertia.",
      },
      {
        type: 'visual_moment',
        title: 'Visualize: Inertia in Action',
        description:
          "When a car brakes suddenly, passengers lurch forward. Their bodies resist the change in motion — that is inertia at work. The same principle explains why a tablecloth can be pulled from under dishes without moving them.",
        trigger: 'Tap to reveal',
      },
      {
        type: 'prediction_prompt',
        question: 'A book sits on a table. No external force is applied. What happens to it?',
        hint: "Apply Newton's First Law — what does the absence of net force imply?",
      },
      {
        type: 'exam_signal',
        title: 'Frequently asked in board exams',
        content:
          "Define inertia and state Newton's First Law with one real-world example. (3 marks)",
        signal: 'Board Exam',
      },
    ],
  },
  test: {
    mcqs: [
      {
        id: 1,
        question: 'A body is said to be in equilibrium when the net force acting on it is:',
        options: ['Maximum', 'Minimum', 'Zero', 'Infinite'],
        answer: 2,
      },
      {
        id: 2,
        question: "Newton's first law is also called the law of:",
        options: ['Acceleration', 'Inertia', 'Motion', 'Gravity'],
        answer: 1,
      },
      {
        id: 3,
        question: 'Which of the following has greater inertia?',
        options: ['A cricket ball', 'A tennis ball', 'A feather', 'A rubber eraser'],
        answer: 0,
      },
    ],
    descriptive: [
      {
        id: 1,
        question:
          "Define Newton's Second Law of Motion. Write its mathematical expression and explain each term.",
        marks: 3,
      },
      {
        id: 2,
        question:
          'A force of 10 N acts on a body of mass 2 kg. Calculate the acceleration produced.',
        marks: 2,
      },
    ],
  },
};
