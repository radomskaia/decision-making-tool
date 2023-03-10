import BaseInput from "@/components/options/input/base-input";
import { PLACEHOLDER } from "@/constants/constants";

export default class TitleInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.TITLE;
    this.element.type = "text";
  }
}
