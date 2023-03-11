import type { Callback } from "src/types";
import BaseComponent from "@/components/base-component";

export default class BaseInput extends BaseComponent<"input"> {
  constructor(value?: string) {
    super();
    if (value) {
      this.element.value = value;
    }
  }

  public get value(): string {
    return this.element.value;
  }

  public addListener(callback: Callback): void {
    this.element.addEventListener("change", callback);
  }

  protected createView(): HTMLInputElement {
    return this.createDOMElement({
      tagName: "input",
    });
  }
}
