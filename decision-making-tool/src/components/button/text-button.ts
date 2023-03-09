import { Button } from "@/components/button/button";

export default class TextButton extends Button {
  constructor(text: string) {
    super();
    this.element.textContent = text;
  }
}
