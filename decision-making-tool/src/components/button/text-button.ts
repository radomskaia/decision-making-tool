import { Button } from "@/components/button/button";
import styles from "@/components/button/button.module.css";
import type { Callback } from "@/type";

export default class TextButton extends Button {
  constructor(text: string, callback?: Callback) {
    super(callback);
    this.element.textContent = text;
    this.addClassList(this.element, [styles.actionButton]);
  }
}
