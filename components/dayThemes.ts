export interface DayTheme {
  day: number;
  date: Date;
  name: string;
  emoji: string;
  description: string;
  quote: string;
}

export const dayThemes: DayTheme[] = [

  { 
    day: 1, 
    date: new Date(2026, 1, 7), 
    name: "Rose Day", 
    emoji: "🌸", 
    description: "A day to express love and emotions by gifting roses. Red 🌹 = Love & Romance | Pink 🌸 = Admiration | Yellow 🌼 = Friendship",
    quote: "A rose for you, my love, as beautiful as you are. 🌹"
  },
  { 
    day: 2, 
    date: new Date(2026, 1, 8), 
    name: "Propose Day", 
    emoji: "💍", 
    description: "The perfect day to confess your feelings or propose to your special someone.",
    quote: "Will you make every day feel like a celebration with me? 💍"
  },
  { 
    day: 3, 
    date: new Date(2026, 1, 9), 
    name: "Chocolate Day", 
    emoji: "🍫", 
    description: "Celebrate sweetness in your relationship by gifting chocolates and sharing happy moments.",
    quote: "You're sweeter than chocolate, and I'm addicted to you. 🍫"
  },
  { 
    day: 4, 
    date: new Date(2026, 1, 10), 
    name: "Teddy Day", 
    emoji: "🧸", 
    description: "Gift a teddy bear as a symbol of warmth, comfort, and emotional connection.",
    quote: "Like a teddy bear, you bring me comfort and warmth. 🧸"
  },
  { 
    day: 5, 
    date: new Date(2026, 1, 11), 
    name: "Promise Day", 
    emoji: "🤝", 
    description: "A day to make meaningful promises and strengthen trust in your relationship.",
    quote: "I promise to love you today, tomorrow, and forever. 🤝"
  },
  { 
    day: 6, 
    date: new Date(2026, 1, 12), 
    name: "Hug Day", 
    emoji: "🤗", 
    description: "Hugs express care, love, and emotional support without words.",
    quote: "A hug from you is all I need to feel complete. 🤗"
  },
  { 
    day: 7, 
    date: new Date(2026, 1, 13), 
    name: "Kiss Day", 
    emoji: "💋", 
    description: "Celebrate intimacy and affection with a kiss that shows love and commitment.",
    quote: "Your kisses are like magic, making everything better. 💋"
  },
  { 
    day: 8, 
    date: new Date(2026, 1, 14), 
    name: "Valentine's Day", 
    emoji: "❤️", 
    description: "The grand celebration of love, romance, and togetherness.",
    quote: "Happy Valentine's Day, my love! You are my everything. ❤️"
  },
];

export function getDayTheme(day: number): DayTheme | undefined {
  return dayThemes.find(theme => theme.day === day);
}

export function getNextOpenableDay(currentDate: Date): number | null {
  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  
  for (const theme of dayThemes) {
    const themeDate = new Date(theme.date);
    themeDate.setHours(0, 0, 0, 0);
    if (themeDate > today) {
      return theme.day;
    }
  }
  return null;
}
