import BaseComponent from "@/components/base-component";
import IdElement from "@/components/main/option-list/id-element";
import TitleInput from "@/components/main/option-list/title-input";
import WeightInput from "@/components/main/option-list/weight-input";
import type { Callback, InputType, OptionItemValue } from "@/type";
import TextButton from "@/components/button/text-button";
import type { Button } from "@/components/button/button";

// import utilitiesStyles from "@/styles/utilities.module.css";

export default class OptionItem extends BaseComponent<"li", OptionItemValue> {
  private readonly id: number;

  private title: TitleInput;

  private weight: WeightInput;

  private button: Button;

  constructor(value?: OptionItemValue) {
    super();
    this.id = this.addID(value?.id);
    this.title = this.addTitleInput(value?.title);
    this.weight = this.addWeightInput(value?.weight);
    this.button = this.addDeleteButton();
  }

  public getValue(): OptionItemValue {
    return {
      id: this.id,
      title: this.title.value,
      weight: this.weight.value,
    };
  }

  public addListener(type: "button" | InputType, callback: Callback): void {
    this[type].addListener(callback);
  }

  protected createView(): HTMLElementTagNameMap["li"] {
    return this.createDOMElement({
      tagName: "li",
    });
  }

  private addID(value?: number): number {
    const id = new IdElement(value);
    this.appendElement(id.getElement());
    return id.id;
  }

  private addTitleInput(value?: string): TitleInput {
    const title = new TitleInput(value);
    this.appendElement(title.getElement());
    return title;
  }

  private addWeightInput(value?: string): WeightInput {
    const weight = new WeightInput(value);
    this.appendElement(weight.getElement());
    return weight;
  }

  private addDeleteButton(): Button {
    const button = new TextButton("Delete");
    this.appendElement(button.getElement());
    return button;
  }
}
