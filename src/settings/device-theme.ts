export const themeKey = "repoacademy:device-preferences:v1";
export type Theme = "system" | "light" | "dark";

export function readTheme(): Theme {
  try {
    const theme: unknown = JSON.parse(
      localStorage.getItem(themeKey) ?? "null",
    )?.theme;
    return theme === "dark" || theme === "light" ? theme : "system";
  } catch {
    return "system";
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
