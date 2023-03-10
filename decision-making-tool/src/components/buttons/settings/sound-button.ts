import ButtonSettings from "@/components/buttons/settings/button-settings";
import { BUTTON_TITLE } from "@/constants/constants";

export default class SoundButton extends ButtonSettings {
  protected readonly pathOn: string;

  protected readonly pathOff = "#sound-off";

  protected readonly title: string;

  constructor() {
    const path = "#sound-on";
    const title = BUTTON_TITLE.VOLUME;
    super({
      path,
      title,
    });
    this.title = title;
    this.pathOn = path;
  }
}
