import BaseComponent from "@/components/base-component";

export default class IdElement extends BaseComponent<"div"> {
  protected static id = 0;

  protected static incrementId(): void {
    IdElement.id++;
  }

  public static resetId(): void {
    IdElement.id = 0;
  }

  public static getId(): number {
    return IdElement.id;
  }

  public static setId(id: number): void {
    IdElement.id = id;
  }

  private readonly _id: string;

  constructor(value?: string) {
    super();
    this._id = value || `#${IdElement.getId()}`;
    this.element.textContent = this._id;
  }

  protected createView(): HTMLDivElement {
    IdElement.incrementId();
    return this.createDOMElement({
      tagName: "div",
      attributes: { title: "ID" },
    });
  }

  public get id(): string {
    return this._id;
  }
}
