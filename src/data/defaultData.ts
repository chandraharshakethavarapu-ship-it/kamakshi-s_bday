import { MemoryItem, LoveNote, QuizQuestion, AppConfig } from '../types';

export const initialAppConfig: AppConfig = {
  herName: "Kamakshi",
  subtitleNameTag: "[OUR SHINING STAR & MAIN CHARACTER]",
  welcomeLine: "Every year, the world gets a little brighter because you're in it.",
  whyYouMatterHeadline: "World Premiere • Starring You",
  whyYouMatterStatement: "You are the brightest star, and all of us know it.",
  finalClosingMessage: "May your coming year be as extraordinarily beautiful, adventurous, and magical as you are! Keep shining, keep dreaming, and never forget how deeply loved and appreciated you are.",
  signatureLine: "WITH ALL OUR DEEPEST AFFECTION & CHEERS, YOUR FAVORITE CREW ❤️",
  heroPhotoUrl: ""
};

export const initialMemories: MemoryItem[] = [
  {
    id: "mem-1",
    yearTag: "Memory 1",
    title: "The Classical Music Touch",
    caption: "Mastering the violin with classical Carnatic grace at Muzeola, pouring her heart and soul into every melody and master performance.",
    location: "Muzeola Academy & Stage",
    fallbackGradient: "from-amber-600 via-rose-600 to-purple-800"
  },
  {
    id: "mem-2",
    yearTag: "Memory 2",
    title: "Day 1 at Tiger Analytics",
    caption: "The exciting Day 1 at Tiger Analytics — a big career jump from LatentView, ready to take on the banking world with brilliance and sharp intellect!",
    location: "Tiger Analytics • Banking Division",
    fallbackGradient: "from-emerald-600 via-teal-700 to-indigo-900"
  },
  {
    id: "mem-3",
    yearTag: "Memory 3",
    title: "The Telugu Gang Trip",
    caption: "The epic trip celebration with the Telugu gang — Abhi, Tushar, and Aishwarya! Endless laughter, fun road trips, and core memories together.",
    location: "With Abhi, Tushar & Aishwarya",
    fallbackGradient: "from-amber-500 via-orange-600 to-rose-700"
  },
  {
    id: "mem-4",
    yearTag: "Memory 4",
    title: "Divine Mode",
    caption: "Pure devotion and artistic serenity — Ammavaru near Lord Krishna. Peaceful, sacred moments where grace and spiritual devotion shine bright.",
    location: "Divine Mode & Devotion",
    fallbackGradient: "from-violet-600 via-purple-700 to-amber-600"
  },
  {
    id: "mem-5",
    yearTag: "Memory 5",
    title: "Calm & Composed",
    caption: "Always calm, composed, and carrying an unwavering kindness that comforts everyone around her. A gentle force of warmth, poise, and grace.",
    location: "Her True Essence",
    fallbackGradient: "from-sky-500 via-indigo-600 to-rose-600"
  }
];

export const initialLoveNotes: LoveNote[] = [];

export const initialQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "[QUIZ Q1: What is Kamakshi's official superpower in any room?]",
    options: [
      "[OPTION A: Lighting up the atmosphere with her warm smile]",
      "[OPTION B: Knowing the perfect joke or comeback at the right time]",
      "[OPTION C: Being remarkably perceptive & caring]",
      "[OPTION D: All of the above — she's a complete powerhouse!]"
    ],
    correctIndex: 3,
    playfulFeedback: "100% Correct! Of course — Kamakshi is a rare multi-talented force of nature! 👑"
  },
  {
    id: 2,
    question: "[QUIZ Q2: What is Kamakshi's ultimate comfort mood?]",
    options: [
      "[OPTION A: Cozy vibes with favorite music & hot drinks]",
      "[OPTION B: Spontaneous shopping & cafe hopping]",
      "[OPTION C: Deep late-night chats about the universe]",
      "[OPTION D: Laughing endlessly with her favorite people]"
    ],
    correctIndex: 0,
    playfulFeedback: "Iconic answer! Kamakshi knows how to romanticize life and enjoy pure comfort vibes. ✨"
  },
  {
    id: 3,
    question: "[QUIZ Q3: If Kamakshi wrote a bestselling book, what would it be named?]",
    options: [
      "[OPTION A: How to Be Iconic & Effortless]",
      "[OPTION B: The Art of Unstoppable Kindness]",
      "[OPTION C: Main Character Energy: The Kamakshi Way]",
      "[OPTION D: Midnight Coffee & Big Dreams]"
    ],
    correctIndex: 2,
    playfulFeedback: "A total bestseller! Everyone would be standing in line to read her wisdom! 📚✨"
  }
];
