import BaseInput from "@/components/input/base-input";
import { DEFAULT_DURATION } from "@/constants/canvas-constants";

export default class DurationInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.type = "number";
    this.element.min = DEFAULT_DURATION.toString();
  }
}
