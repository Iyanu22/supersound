export type ThemeColor = "green" | "red" | "blue" | "gold" | "purple";

export const themes = {
  green: {
    accent:      "#0F900F",
    accentLight: "#f4FFf4",
    accentDark:  "#A0B0A",
    cardBg:      "#008900",
    cardGradient: "linear-gradient(135deg, #41423F 0%, #0B0F0B 100%)",
    headphone:   "/headphones/green_headset.png",
  },
  red: {
    accent:      "#9B166A",
    accentLight: "#FFF2FF",
    accentDark:  "#0A0B0A",
    cardBg:      "#81007D",
    cardGradient: "linear-gradient(135deg, #473B45 0%, #1C0F1B 100%)",
    headphone:   "/headphones/darkred_headset.png",
  },
  blue: {
    accent:      "#002297",
    accentLight: "#F6F8FF",
    accentDark:  "#0A0B0A",
    cardBg:      "#002297",
    cardGradient: "linear-gradient(135deg, #303030 0%, #0D111E 100%)",
    headphone:   "/headphones/blue_headset.png",
    
  },
  gold: {
    accent:      "#aA5700",
    accentLight: "#fff8EA",
    accentDark:  "#0A0B0A",
    cardBg:      "#C08300",
    cardGradient: "linear-gradient(135deg, #453e3d 0%, #18150d 100%)",
    headphone:   "/headphones/gold_headset.png",
  },
  purple: {
    accent:      "#9b166a",
    accentLight: "#fff1fa",
    accentDark:  "#0a0b0a",
    cardBg:      "#8D1361",
    cardGradient: "linear-gradient(135deg, #696367 0%, #1F0D19 100%)",
    headphone:   "/headphones/purple_headset.png",
  },
} as const;