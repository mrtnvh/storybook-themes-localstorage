import type { Meta } from "@storybook/web-components-vite";
import { html } from "lit";

import "./my-element";

const meta: Meta = {
  title: "My Element",
  component: "my-element",
  render() {
    return html`<p>This is a test</p>
      <my-element>Test</my-element>`;
  },
};

export default meta;

export const Default = {};
