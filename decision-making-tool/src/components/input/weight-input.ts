import BaseInput from "@/components/input/base-input";
import { ZERO, PLACEHOLDER } from "@/constants/constants";

export default class WeightInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.WEIGHT;
    this.element.type = "number";
    this.element.min = ZERO.toString();
  }
}
