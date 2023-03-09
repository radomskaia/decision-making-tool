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

  private _id: number;

  constructor(value?: number) {
    super();
    this._id = value || IdElement.getId();
    this.element.textContent = `#${this._id.toString()}`;
  }

  protected createView(): HTMLDivElement {
    IdElement.incrementId();
    return this.createDOMElement({
      tagName: "div",
      attributes: { title: "ID" },
    });
  }

  public get id(): number {
    return this._id;
  }
}
