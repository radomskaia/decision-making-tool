import BaseInput from "@/components/input/base-input";
import { INPUT_TYPES, PLACEHOLDER } from "@/constants/input-constants";

export default class TitleInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.TITLE;
    this.element.type = INPUT_TYPES.TEXT;
  }
}
