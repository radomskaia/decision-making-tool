import BaseInput from "@/components/main/option-list/base-input";
import { PLACEHOLDER } from "@/constants";

export default class WeightInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.WEIGHT;
    this.element.type = "number";
    this.element.min = "0";
  }
}
