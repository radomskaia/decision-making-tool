import ButtonSettings from "@/components/buttons/settings/button-settings";
import { BUTTON_TITLE } from "@/constants/constants";

export default class ThemeButton extends ButtonSettings {
  protected readonly pathOn: string;

  protected readonly pathOff = "#theme-dark";

  protected readonly title: string;

  constructor() {
    const path = "#theme-light";
    const title = BUTTON_TITLE.THEME;
    super({
      path,
      title,
    });
    this.title = title;
    this.pathOn = path;
  }
}
