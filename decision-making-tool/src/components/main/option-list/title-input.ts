import BaseInput from "@/components/main/option-list/base-input";

export default class TitleInput extends BaseInput {
  constructor(value?: string) {
    super(value);
    this.element.placeholder = "Title";
    this.element.type = "text";
  }
}
