import { LitElement, css, html } from "lit";
import { customElement } from "lit/decorators.js";

/**
 * An example element.
 *
 * @slot - This element has a slot
 * @csspart button - The button
 */
@customElement("my-element")
export class MyElement extends LitElement {
  render() {
    return html`
      <button>
        <slot></slot>
      </button>
    `;
  }

  static styles = css`
    button {
      appearance: none;
      background-color: var(--interactive-background, rebeccapurple);
      color: var(--interactive-foreground, white);
      padding: 8px 16px;
      font-size: inherit;
      border: 0;
      border-radius: 4px;

      &:focus {
        outline: 2px solid var(--interactive-background, rebeccapurple);
        outline-offset: 2px;
      }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "my-element": MyElement;
  }
}
