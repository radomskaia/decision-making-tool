import BaseComponent from "@/components/base-component";
import { ID_PREFIX, INITIATION_ID } from "@/constants/options-constants";
import { BUTTON_TITLE } from "@/constants/buttons-constants";

export default class IdElement extends BaseComponent<"div"> {
  protected static id = INITIATION_ID;

  private readonly idValue: string;

  constructor(value?: string) {
    super();
    if (!value) {
      IdElement.incrementId();
    }
    this.idValue = value || `${ID_PREFIX}${IdElement.getId()}`;
    this.element.textContent = this.idValue;
  }

  public get id(): string {
    return this.idValue;
  }

  public static resetId(): void {
    IdElement.id = INITIATION_ID;
  }

  public static getId(): number {
    return IdElement.id;
  }

  public static setId(id: number): void {
    IdElement.id = id;
  }

  protected static incrementId(): void {
    IdElement.id += 1;
  }

  protected createView(): HTMLDivElement {
    return this.createDOMElement({
      tagName: "div",
      attributes: { title: BUTTON_TITLE.ID },
    });
  }
}
