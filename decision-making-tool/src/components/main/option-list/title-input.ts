import BaseInput from "@/components/main/option-list/base-input";
import { PLACEHOLDER } from "@/constants";

export default class TitleInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = PLACEHOLDER.TITLE;
    this.element.type = "text";
  }
}
