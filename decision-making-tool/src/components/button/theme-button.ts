import ButtonSettings from "@/components/button/button-settings";

export default class ThemeButton extends ButtonSettings {
  protected readonly pathOn: string;

  protected readonly pathOff = "#theme-dark";

  protected readonly title: string;

  constructor() {
    const path = "#theme-light";
    const title = "Change theme";
    super({
      path,
      title,
    });
    this.title = title;
    this.pathOn = path;
  }
}
