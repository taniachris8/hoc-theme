import type { ThemeType } from "../types";
import { withTheme } from "../hoc/withTheme";

type ButtonProps = {
  theme: ThemeType;
};

export function Button({ theme }: ButtonProps) {
  return (
    <button
      className={theme === "light" ? "themed-btn light" : "themed-btn dark"}>
      Кнопка с темой
    </button>
  );
}

export const ThemedButton = withTheme(Button);