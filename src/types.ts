export interface MemoryItem {
  id: string;
  yearTag: string;
  title: string; // e.g. "[MEMORY 1: The Midnight Chai & Laughter]"
  caption: string; // e.g. "[CAPTION: That night when we stayed up till 3 AM discussing life...]"
  imageUrl?: string;
  fallbackGradient: string;
  location?: string; // e.g. "[LOCATION: Our Favorite Corner Cafe]"
}

export interface LoveNote {
  id: string;
  author: string; // e.g. "[MESSAGE FROM ANANYA]"
  relationship: string; // e.g. "[BEST FRIEND]"
  message: string; // e.g. "[MESSAGE: Kamakshi, your infectious laughter can turn any rainy day into bright sunshine...]"
  bgColor: string; // Tailored note color palette
  rotationClass: string;
}

export interface QuizQuestion {
  id: number;
  question: string; // e.g. "[QUIZ Q1: What is Kamakshi's official comfort activity?]"
  options: string[]; // e.g. ["Binging series with cold coffee", "Spontaneous late night boba runs", ...]
  correctIndex: number;
  playfulFeedback: string; // e.g. "Spot on! Kamakshi is the undisputed queen of cozy comfort vibes. ✨"
}

export interface AppConfig {
  herName: string; // "Kamakshi"
  subtitleNameTag: string; // "[OUR SHINING STAR]"
  welcomeLine: string; // "Every year, the world gets a little brighter because you're in it."
  whyYouMatterHeadline: string; // "Why You Matter To The Entire Universe"
  whyYouMatterStatement: string; // "[STATEMENT: Kamakshi, you are the warmth in every room, the anchor in every storm, and the spark in every laughter...]"
  finalClosingMessage: string; // "[CLOSING MESSAGE: May your coming year be overflowing with magical moments, boundless success, and joy as radiant as you!]"
  signatureLine: string; // "[WITH ALL OUR LOVE, YOUR FAVORITE PEOPLE ❤️]"
  heroPhotoUrl?: string;
}
