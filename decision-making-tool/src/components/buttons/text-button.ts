import type { Callback } from "src/types";
import BaseButton from "@/components/buttons/base/base-button";
import styles from "@/components/buttons/base/button.module.css";

export default class TextButton extends BaseButton {
  constructor(text: string, callback?: Callback) {
    super(callback);
    this.element.textContent = text;
    this.addClassList(this.element, [styles.actionButton]);
  }
}
