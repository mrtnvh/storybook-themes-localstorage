import type { Preview } from "@storybook/web-components-vite";

import { withThemeByClassName } from "@storybook/addon-themes";

import "../src/themes.css";

export const decorators = [
  withThemeByClassName({
    themes: {
      "brand-a": "theme-brand-a",
      "brand-b": "theme-brand-b",
      "brand-c": "theme-brand-c",
    },
    defaultTheme: "brand-a",
  }),
];

const preview: Preview = {
  initialGlobals: {
    theme: localStorage.getItem("theme") ?? undefined,
  },
  decorators,
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
