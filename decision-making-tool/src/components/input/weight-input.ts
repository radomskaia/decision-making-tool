import BaseInput from "@/components/input/base-input";
import { ZERO, PLACEHOLDER } from "@/constants/constants";

export default class WeightInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.WEIGHT;
    this.element.type = "number";
    this.element.step = "any";
    this.element.min = ZERO.toString();
    this.element.addEventListener("beforeinput", (event) => {
      if (event.data === "-") {
        event.preventDefault();
      }
    });
  }
}
