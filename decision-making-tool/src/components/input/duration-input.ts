import BaseInput from "@/components/input/base-input";
import { DEFAULT_DURATION } from "@/constants/canvas-constants";

export default class DurationInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.type = "number";
    this.element.min = DEFAULT_DURATION.toString();
    this.element.addEventListener("beforeinput", (event) => {
      if (event.data === "-") {
        event.preventDefault();
      }
    });
    this.element.id = "duration";
  }

  public disabledElement(isDisabled: boolean): void {
    this.element.disabled = isDisabled;
  }

  public addLabel(label: string): HTMLLabelElement {
    return this.createDOMElement({
      tagName: "label",
      textContent: label,
      attributes: {
        for: "duration",
      },
    });
  }
}
