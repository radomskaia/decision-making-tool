import BaseInput from "@/components/main/option-list/base-input";

export default class WeightInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = "Weight";
    this.element.type = "number";
    this.element.min = "0";
  }
}
