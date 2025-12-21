import type { ThemeType } from "../types";
import { withTheme } from "../hoc/withTheme";

type ButtonProps = {
  theme: ThemeType;
};

export function Button({ theme }: ButtonProps) {
  return (
    <button
      className={`themed-btn ${theme}`}>
      Кнопка с темой
    </button>
  );
}

export const ThemedButton = withTheme(Button);