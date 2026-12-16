export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type Verdict = 'Correct' | 'Partially Correct' | 'Incorrect';

export const VERDICT_CLASSES: Record<Verdict, string> = {
  Correct:
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  'Partially Correct':
    'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  Incorrect: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
};

export type Page = 'practice' | 'history' | 'question-bank' | 'tips' | 'settings';

export interface EvaluateRequest {
  topic: string;
  difficulty: Difficulty;
  question: string;
  answer: string;
  referenceAnswer?: string;
}

export interface InterviewFeedback {
  score: number;
  verdict: Verdict;
  strengths: string[];
  missingConcepts: string[];
  improvedAnswer: string;
  followUpQuestion: string;
}

export interface HistoryItem {
  id: string;
  date: string;
  topic: string;
  difficulty: Difficulty;
  question: string;
  answer: string;
  feedback: InterviewFeedback;
}

export const TOPICS: string[] = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'DSA',
  'System Design',
];

export const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

export interface BankQuestion {
  topic: string;
  difficulty: Difficulty;
  question: string;
}

export const QUESTION_BANK: BankQuestion[] = [
  { topic: 'JavaScript', difficulty: 'Beginner', question: 'What is a closure in JavaScript?' },
  { topic: 'JavaScript', difficulty: 'Intermediate', question: 'Explain the event loop and the microtask queue in Node.js.' },
  { topic: 'JavaScript', difficulty: 'Advanced', question: 'How does prototypal inheritance work under the hood?' },
  { topic: 'TypeScript', difficulty: 'Beginner', question: 'What is the difference between an interface and a type?' },
  { topic: 'React', difficulty: 'Beginner', question: 'What is the difference between state and props?' },
  { topic: 'React', difficulty: 'Intermediate', question: 'When should you use useEffect, and what are its common pitfalls?' },
  { topic: 'React', difficulty: 'Advanced', question: 'How would you prevent unnecessary re-renders in a large React tree?' },
  { topic: 'Node.js', difficulty: 'Intermediate', question: 'How does Node.js handle blocking I/O without blocking the event loop?' },
  { topic: 'Python', difficulty: 'Beginner', question: 'What is the difference between a list and a tuple?' },
  { topic: 'DSA', difficulty: 'Intermediate', question: 'How do you find two numbers in an array that add up to a target value?' },
  { topic: 'DSA', difficulty: 'Advanced', question: 'Explain how you would design an LRU cache.' },
  { topic: 'System Design', difficulty: 'Advanced', question: 'Design a URL shortener like bit.ly.' },
];

export interface Tip {
  title: string;
  text: string;
}

export const TIPS: Tip[] = [
  {
    title: 'Structure every answer',
    text: 'Start with a one-line definition, add a small example, then explain why it matters. Interviewers score answers they can follow.',
  },
  {
    title: 'Think out loud',
    text: 'Narrate your reasoning as you answer. Even a partial answer with clear thinking beats silence followed by a perfect one-liner.',
  },
  {
    title: 'Use concrete examples',
    text: 'Tie every concept to a real snippet or a project you built. Abstract definitions without examples rarely score above partial.',
  },
  {
    title: 'Name the trade-offs',
    text: 'Senior answers mention when a technique should not be used. Ending with one trade-off shows depth at every level.',
  },
  {
    title: 'Admit gaps honestly',
    text: 'If you do not know, say what you do know and how you would find out. Never invent facts — interviewers can tell.',
  },
  {
    title: 'Practice under time',
    text: 'Aim for 2-3 minutes per answer. Record yourself once a week and compare against your previous attempts.',
  },
];
